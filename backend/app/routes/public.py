"""公開唯讀 API（只回傳 published 資料）。"""

from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from fastapi import APIRouter, HTTPException, Query

from .. import db
from ..scoring import DIMENSIONS, WEIGHTS

router = APIRouter(prefix="/api", tags=["public"])

APP_VERSION = "0.1.0"
SCHEMA_VERSION = "1.0"
REPO_ROOT = Path(__file__).resolve().parents[3]

_PERIOD_ORDER = (
    "CASE period WHEN 'FY' THEN 5 WHEN 'Q4' THEN 4 WHEN 'Q3' THEN 3 "
    "WHEN 'Q2' THEN 2 WHEN 'Q1' THEN 1 ELSE 0 END"
)


def _error(status: int, code: str, message: str, details: dict[str, Any] | None = None) -> HTTPException:
    return HTTPException(
        status_code=status,
        detail={"code": code, "message": message, "details": details or {}},
    )


def _rows(rows: Any) -> list[dict[str, Any]]:
    return [dict(row) for row in rows]


def _parse_company(company: dict[str, Any]) -> dict[str, Any]:
    raw = company.pop("references_json", None)
    company["references"] = json.loads(raw) if raw else []
    return company


def _company_or_404(conn: Any, ticker: str) -> dict[str, Any]:
    row = conn.execute("SELECT * FROM companies WHERE ticker = ?", (ticker,)).fetchone()
    if row is None:
        raise _error(
            404,
            "company_not_found",
            f"找不到企業 {ticker}",
            {"ticker": ticker},
        )
    return _parse_company(dict(row))


def _latest_score(conn: Any, company_id: str) -> dict[str, Any] | None:
    row = conn.execute(
        f"""
        SELECT * FROM scores
        WHERE company_id = ? AND published = 1
        ORDER BY fiscal_year DESC, {_PERIOD_ORDER} DESC
        LIMIT 1
        """,
        (company_id,),
    ).fetchone()
    return dict(row) if row else None


def _companies_with_latest(conn: Any) -> list[dict[str, Any]]:
    companies = _rows(
        conn.execute("SELECT * FROM companies WHERE status = 'active' ORDER BY ticker").fetchall()
    )
    items: list[dict[str, Any]] = []
    for company in companies:
        company = _parse_company(company)
        company["latest_score"] = _latest_score(conn, company["id"])
        items.append(company)
    items.sort(
        key=lambda item: (
            item["latest_score"] is not None,
            item["latest_score"]["total_score"] if item["latest_score"] else 0.0,
            item["ticker"],
        ),
        reverse=True,
    )
    return items


@router.get("/health")
def health() -> dict[str, Any]:
    return {
        "status": "ok",
        "service": "value-lens",
        "version": APP_VERSION,
        "schema_version": SCHEMA_VERSION,
        "time": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
    }


@router.get("/companies")
def list_companies() -> dict[str, Any]:
    with db.connect() as conn:
        items = _companies_with_latest(conn)
    return {"items": items, "total": len(items)}


@router.get("/dashboard/summary")
def dashboard_summary() -> dict[str, Any]:
    with db.connect() as conn:
        companies = _companies_with_latest(conn)
        published_scores = conn.execute(
            "SELECT COUNT(*) AS n FROM scores WHERE published = 1"
        ).fetchone()["n"]
        published_analyses = conn.execute(
            "SELECT COUNT(*) AS n FROM analysis_published"
        ).fetchone()["n"]

        timestamps = [
            row["ts"]
            for row in conn.execute(
                """
                SELECT updated_at AS ts FROM scores WHERE published = 1
                UNION ALL SELECT published_at AS ts FROM analysis_published
                UNION ALL SELECT updated_at AS ts FROM financial_reports WHERE published = 1
                UNION ALL SELECT updated_at AS ts FROM macro_data
                UNION ALL SELECT updated_at AS ts FROM market_data
                """
            ).fetchall()
            if row["ts"]
        ]

    scored = [item for item in companies if item["latest_score"]]
    totals = [item["latest_score"]["total_score"] for item in scored]
    ranked = sorted(scored, key=lambda item: item["latest_score"]["total_score"], reverse=True)
    top = ranked[:3]
    # Bottom 榜排除已列在 Top 榜的企業，避免企業數較少時重複出現。
    rest = ranked[3:]
    bottom = list(reversed(rest[-3:]))

    def brief(item: dict[str, Any]) -> dict[str, Any]:
        return {
            "ticker": item["ticker"],
            "name": item["name"],
            "market": item["market"],
            "sector": item["sector"],
            "latest_score": item["latest_score"],
        }

    return {
        "total_companies": len(companies),
        "published_scores": published_scores,
        "published_analyses": published_analyses,
        "average_total_score": round(sum(totals) / len(totals), 1) if totals else None,
        "last_updated": max(timestamps) if timestamps else None,
        "top": [brief(item) for item in top],
        "bottom": [brief(item) for item in bottom],
        "completeness_warnings": [
            brief(item)
            for item in scored
            if item["latest_score"]["data_completeness"] < 70
        ],
        "scoring": {
            "weights": WEIGHTS,
            "dimensions": list(DIMENSIONS),
            "note": "risk 代表風險韌性，分數越高代表風險越低。",
        },
    }


@router.get("/companies/{ticker}")
def company_detail(ticker: str) -> dict[str, Any]:
    with db.connect() as conn:
        company = _company_or_404(conn, ticker)
        latest_score = _latest_score(conn, company["id"])
        scores = _rows(
            conn.execute(
                f"""
                SELECT * FROM scores
                WHERE company_id = ? AND published = 1
                ORDER BY fiscal_year DESC, {_PERIOD_ORDER} DESC
                """,
                (company["id"],),
            ).fetchall()
        )
        analyses = _rows(
            conn.execute(
                f"""
                SELECT * FROM analysis_published
                WHERE company_id = ?
                ORDER BY fiscal_year DESC, {_PERIOD_ORDER} DESC
                """,
                (company["id"],),
            ).fetchall()
        )
        for analysis in analyses:
            analysis["structured"] = json.loads(analysis.pop("structured_json"))
        reports = _rows(
            conn.execute(
                """
                SELECT id, fiscal_year, period, source, content_hash, file_path, published, updated_at
                FROM financial_reports
                WHERE company_id = ? AND published = 1
                ORDER BY fiscal_year DESC, period DESC, source
                """,
                (company["id"],),
            ).fetchall()
        )

    return {
        "company": company,
        "latest_score": latest_score,
        "scores": scores,
        "analyses": analyses,
        "latest_analysis": analyses[0] if analyses else None,
        "financial_reports": reports,
    }


@router.get("/companies/{ticker}/scores")
def company_scores(ticker: str) -> dict[str, Any]:
    with db.connect() as conn:
        company = _company_or_404(conn, ticker)
        items = _rows(
            conn.execute(
                f"""
                SELECT * FROM scores
                WHERE company_id = ? AND published = 1
                ORDER BY fiscal_year DESC, {_PERIOD_ORDER} DESC
                """,
                (company["id"],),
            ).fetchall()
        )
    return {"ticker": ticker, "items": items, "total": len(items)}


@router.get("/companies/{ticker}/analyses")
def company_analyses(ticker: str) -> dict[str, Any]:
    with db.connect() as conn:
        company = _company_or_404(conn, ticker)
        items = _rows(
            conn.execute(
                f"""
                SELECT * FROM analysis_published
                WHERE company_id = ?
                ORDER BY fiscal_year DESC, {_PERIOD_ORDER} DESC
                """,
                (company["id"],),
            ).fetchall()
        )
        for item in items:
            item["structured"] = json.loads(item.pop("structured_json"))
    return {"ticker": ticker, "items": items, "total": len(items)}


@router.get("/companies/{ticker}/financials")
def company_financials(ticker: str) -> dict[str, Any]:
    with db.connect() as conn:
        company = _company_or_404(conn, ticker)
        items = _rows(
            conn.execute(
                """
                SELECT id, fiscal_year, period, source, content_hash, file_path, published, updated_at
                FROM financial_reports
                WHERE company_id = ? AND published = 1
                ORDER BY fiscal_year DESC, period DESC, source
                """,
                (company["id"],),
            ).fetchall()
        )
    return {"ticker": ticker, "items": items, "total": len(items)}


@router.get("/companies/{ticker}/financials/{fiscal_year}/{period}")
def company_financial_report(
    ticker: str,
    fiscal_year: int,
    period: str,
    source: str | None = Query(default=None),
) -> dict[str, Any]:
    with db.connect() as conn:
        company = _company_or_404(conn, ticker)
        params: list[Any] = [company["id"], fiscal_year, period.upper()]
        sql = """
            SELECT * FROM financial_reports
            WHERE company_id = ? AND fiscal_year = ? AND period = ? AND published = 1
        """
        if source:
            sql += " AND source = ?"
            params.append(source)
        sql += " ORDER BY updated_at DESC LIMIT 1"
        row = conn.execute(sql, tuple(params)).fetchone()
    if row is None:
        raise _error(
            404,
            "financial_report_not_found",
            f"找不到 {ticker} {fiscal_year} {period} 的財報文字盒",
            {"ticker": ticker, "fiscal_year": fiscal_year, "period": period},
        )
    report = dict(row)
    report["char_count"] = len(report["content_txt"])
    return report


@router.get("/macro")
def macro_data(
    region: str | None = Query(default=None),
    indicator: str | None = Query(default=None),
) -> dict[str, Any]:
    sql = "SELECT * FROM macro_data WHERE 1 = 1"
    params: list[Any] = []
    if region:
        sql += " AND region = ?"
        params.append(region)
    if indicator:
        sql += " AND indicator = ?"
        params.append(indicator)
    sql += " ORDER BY region, indicator, as_of_date"
    with db.connect() as conn:
        items = _rows(conn.execute(sql, tuple(params)).fetchall())
    return {"items": items, "total": len(items)}


@router.get("/market")
def market_data() -> dict[str, Any]:
    with db.connect() as conn:
        items = _rows(
            conn.execute(
                "SELECT * FROM market_data ORDER BY symbol, as_of_date"
            ).fetchall()
        )
    return {"items": items, "total": len(items)}


@router.get("/export")
def export_snapshot() -> dict[str, Any]:
    """公開資料全量匯出（只含 published 資料），供設定頁下載備份。"""
    with db.connect() as conn:
        companies = _rows(conn.execute("SELECT * FROM companies ORDER BY ticker").fetchall())
        reports = _rows(
            conn.execute(
                "SELECT * FROM financial_reports WHERE published = 1 ORDER BY company_id, fiscal_year, period"
            ).fetchall()
        )
        scores = _rows(
            conn.execute(
                "SELECT * FROM scores WHERE published = 1 ORDER BY company_id, fiscal_year, period"
            ).fetchall()
        )
        analyses = _rows(
            conn.execute(
                "SELECT * FROM analysis_published ORDER BY company_id, fiscal_year, period"
            ).fetchall()
        )
        for analysis in analyses:
            analysis["structured"] = json.loads(analysis.pop("structured_json"))
        macro = _rows(
            conn.execute("SELECT * FROM macro_data ORDER BY region, indicator, as_of_date").fetchall()
        )
        market = _rows(
            conn.execute("SELECT * FROM market_data ORDER BY symbol, as_of_date").fetchall()
        )

    return {
        "export_version": SCHEMA_VERSION,
        "exported_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "schema_version": SCHEMA_VERSION,
        "companies": companies,
        "financial_reports": reports,
        "scores": scores,
        "analysis_published": analyses,
        "macro_data": macro,
        "market_data": market,
    }


@router.get("/agent/schema")
def analysis_schema() -> dict[str, Any]:
    schema_path = REPO_ROOT / "schemas" / "analysis.schema.json"
    try:
        return json.loads(schema_path.read_text(encoding="utf-8"))
    except FileNotFoundError as exc:  # pragma: no cover - 只在部署缺檔時發生
        raise _error(500, "schema_missing", "找不到 analysis.schema.json") from exc
