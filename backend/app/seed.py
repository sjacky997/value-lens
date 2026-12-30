"""把 data/seed.json 的範例資料匯入 SQLite。

用法（在 backend/ 目錄下）：
    python -m app.seed            # upsert
    python -m app.seed --reset    # 先清空再匯入
    python -m app.seed --db /tmp/test.db --reset
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from . import db
from .scoring import DIMENSIONS, DIMENSION_LABELS, compute_total_score

REPO_ROOT = Path(__file__).resolve().parents[2]
SEED_DIR = REPO_ROOT / "data"
SEED_PATH = SEED_DIR / "seed.json"


def _slug(value: str) -> str:
    return re.sub(r"[^a-z0-9]+", "_", value.lower()).strip("_")


def _now(now: str | None = None) -> str:
    if now:
        return now
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _upsert(conn: Any, table: str, values: dict[str, Any], conflict: str) -> None:
    columns = ", ".join(values)
    placeholders = ", ".join(["?"] * len(values))
    updates = ", ".join(
        f"{column} = excluded.{column}" for column in values if column not in conflict.split(",")
    )
    sql = (
        f"INSERT INTO {table} ({columns}) VALUES ({placeholders}) "
        f"ON CONFLICT({conflict}) DO UPDATE SET {updates}"
    )
    conn.execute(sql, tuple(values.values()))


def _fmt_num(value: Any) -> str:
    number = float(value)
    if number.is_integer():
        return f"{int(number):,}"
    return f"{number:,.2f}".rstrip("0").rstrip(".")


def _build_md(item: dict[str, Any], score: dict[str, Any], source_hash: str) -> str:
    currency = item["valuation_range"]["currency"]
    lines = [
        f"# {item['ticker']} {item['fiscal_year']} {item['period']} 分析摘要",
        "",
        item["summary"],
        "",
        "## 優勢",
        "",
        *[f"- {point}" for point in item["strengths"]],
        "",
        "## 風險",
        "",
        *[f"- {point}" for point in item["risks"]],
        "",
        "## 估值區間",
        "",
        f"- 低：{_fmt_num(item['valuation_range']['low'])} {currency}",
        f"- 中：{_fmt_num(item['valuation_range']['mid'])} {currency}",
        f"- 高：{_fmt_num(item['valuation_range']['high'])} {currency}",
        "",
        "## 關鍵指標",
        "",
        f"- 營業收入：{_fmt_num(item['key_metrics']['revenue'])}",
        f"- 淨利：{_fmt_num(item['key_metrics']['net_income'])}",
        f"- 自由現金流：{_fmt_num(item['key_metrics']['free_cash_flow'])}",
        f"- ROE：{_fmt_num(item['key_metrics']['roe'])}%",
        f"- 負債權益比：{_fmt_num(item['key_metrics']['debt_to_equity'])}x",
        "",
        "## 評分",
        "",
        *[f"- {DIMENSION_LABELS[d]}：{_fmt_num(score[d])}" for d in DIMENSIONS],
        f"- 總分：{_fmt_num(score['total_score'])}",
        f"- 資料完整度：{_fmt_num(score['data_completeness'])}",
        "",
        "## 依據",
        "",
        f"- 財報文字盒 SHA-256：`{source_hash}`",
        f"- Schema 版本：{item.get('schema_version', '1.0')}",
        "",
        "---",
        "",
        "> 本內容由 AI 生成，僅供參考，不構成投資建議。",
    ]
    return "\n".join(lines)


DIMENSION_LABELS_EN = {
    "profitability": "Profitability",
    "growth": "Growth Quality",
    "cashflow": "Cash Flow",
    "balance_sheet": "Balance Sheet",
    "moat": "Moat",
    "management": "Management",
    "valuation": "Valuation",
    "transparency": "Disclosure Transparency",
    "risk": "Risk Resilience",
}


def _build_md_en(item: dict[str, Any], score: dict[str, Any], source_hash: str) -> str:
    currency = item["valuation_range"]["currency"]
    lines = [
        f"# {item['ticker']} {item['fiscal_year']} {item['period']} Analysis Summary",
        "",
        item["summary_en"],
        "",
        "## Strengths",
        "",
        *[f"- {point}" for point in item["strengths_en"]],
        "",
        "## Risks",
        "",
        *[f"- {point}" for point in item["risks_en"]],
        "",
        "## Valuation Range",
        "",
        f"- Low: {_fmt_num(item['valuation_range']['low'])} {currency}",
        f"- Mid: {_fmt_num(item['valuation_range']['mid'])} {currency}",
        f"- High: {_fmt_num(item['valuation_range']['high'])} {currency}",
        "",
        "## Key Metrics",
        "",
        f"- Revenue: {_fmt_num(item['key_metrics']['revenue'])}",
        f"- Net Income: {_fmt_num(item['key_metrics']['net_income'])}",
        f"- Free Cash Flow: {_fmt_num(item['key_metrics']['free_cash_flow'])}",
        f"- ROE: {_fmt_num(item['key_metrics']['roe'])}%",
        f"- Debt / Equity: {_fmt_num(item['key_metrics']['debt_to_equity'])}x",
        "",
        "## Scores",
        "",
        *[f"- {DIMENSION_LABELS_EN[d]}: {_fmt_num(score[d])}" for d in DIMENSIONS],
        f"- Total Score: {_fmt_num(score['total_score'])}",
        f"- Data Completeness: {_fmt_num(score['data_completeness'])}",
        "",
        "## Basis",
        "",
        f"- Financial report SHA-256: `{source_hash}`",
        f"- Schema version: {item.get('schema_version', '1.0')}",
        "",
        "---",
        "",
        "> This content was generated by AI and is for reference only; it does not constitute investment advice.",
    ]
    return "\n".join(lines)


def _read_seed_file(path: str | Path) -> dict[str, Any]:
    with open(path, encoding="utf-8") as handle:
        return json.load(handle)


def load_seed_data(path: str | Path | None = None) -> dict[str, list[dict[str, Any]]]:
    """載入 seed.json，並合併 data/seed-*.json 的增量資料。"""
    if path is not None:
        return _read_seed_file(path)

    merged: dict[str, list[dict[str, Any]]] = {
        "companies": [],
        "scores": [],
        "financial_reports": [],
        "analyses": [],
        "macro": [],
        "market": [],
    }
    for seed_path in [SEED_PATH, *sorted(SEED_DIR.glob("seed-*.json"))]:
        if not seed_path.exists():
            continue
        data = _read_seed_file(seed_path)
        for key in merged:
            merged[key].extend(data.get(key, []))
    return merged


def seed(db_path: str | Path | None = None, reset: bool = False, now: str | None = None) -> dict[str, int]:
    data = load_seed_data()
    db.init_db(db_path, reset=reset)
    timestamp = _now(now)
    counts = {
        "companies": 0,
        "financial_reports": 0,
        "scores": 0,
        "analysis_published": 0,
        "macro_data": 0,
        "market_data": 0,
    }

    with db.connect(db_path) as conn:
        ticker_to_id: dict[str, str] = {}
        for company in data["companies"]:
            ticker_to_id[company["ticker"]] = company["id"]
            _upsert(
                conn,
                "companies",
                {
                    "id": company["id"],
                    "ticker": company["ticker"],
                    "name": company["name"],
                    "market": company["market"],
                    "sector": company["sector"],
                    "currency": company["currency"],
                    "status": company.get("status", "active"),
                    "references_json": json.dumps(company["references"], ensure_ascii=False) if company.get("references") else None,
                    "created_at": timestamp,
                    "updated_at": timestamp,
                },
                "id",
            )
            counts["companies"] += 1

        report_hash: dict[tuple[str, int, str], str] = {}
        for report in data["financial_reports"]:
            ticker = report["ticker"]
            company_id = ticker_to_id[ticker]
            content = report["content_txt"]
            content_hash = hashlib.sha256(content.encode("utf-8")).hexdigest()
            report_hash[(ticker, report["fiscal_year"], report["period"])] = content_hash
            report_id = (
                f"fr_{_slug(ticker)}_{report['fiscal_year']}_{report['period']}_"
                f"{_slug(report['source'])}"
            )
            _upsert(
                conn,
                "financial_reports",
                {
                    "id": report_id,
                    "company_id": company_id,
                    "fiscal_year": report["fiscal_year"],
                    "period": report["period"],
                    "source": report["source"],
                    "content_txt": content,
                    "content_hash": content_hash,
                    "file_path": report.get("file_path"),
                    "published": 1 if report.get("published", True) else 0,
                    "created_at": timestamp,
                    "updated_at": timestamp,
                },
                "id",
            )
            counts["financial_reports"] += 1

        scores_by_key: dict[tuple[str, int, str], dict[str, Any]] = {}
        for score in data["scores"]:
            ticker = score["ticker"]
            company_id = ticker_to_id[ticker]
            total = compute_total_score(score)
            row = {
                "id": f"sc_{_slug(ticker)}_{score['fiscal_year']}_{score['period']}",
                "company_id": company_id,
                "fiscal_year": score["fiscal_year"],
                "period": score["period"],
                **{dimension: score[dimension] for dimension in DIMENSIONS},
                "total_score": total,
                "data_completeness": score["data_completeness"],
                "data_completeness_note": score.get("data_completeness_note"),
                "data_completeness_note_en": score.get("data_completeness_note_en"),
                "conclusion": score["conclusion"],
                "published": 1 if score.get("published", True) else 0,
                "updated_at": timestamp,
            }
            _upsert(conn, "scores", row, "company_id,fiscal_year,period")
            scores_by_key[(ticker, score["fiscal_year"], score["period"])] = {
                **{dimension: score[dimension] for dimension in DIMENSIONS},
                "total_score": total,
                "data_completeness": score["data_completeness"],
            }
            counts["scores"] += 1

        for item in data["analyses"]:
            ticker = item["ticker"]
            company_id = ticker_to_id[ticker]
            key = (ticker, item["fiscal_year"], item["period"])
            score = scores_by_key.get(key)
            if score is None:
                raise ValueError(f"分析缺少對應評分: {key}")
            source_hash = report_hash.get(key)
            if source_hash is None:
                raise ValueError(f"分析缺少對應財報文字盒: {key}")

            structured = {
                "schema_version": item.get("schema_version", "1.0"),
                "ticker": ticker,
                "fiscal_year": item["fiscal_year"],
                "period": item["period"],
                "summary": item["summary"],
                "scores": score,
                "conclusion": next(
                    s["conclusion"]
                    for s in data["scores"]
                    if s["ticker"] == ticker
                    and s["fiscal_year"] == item["fiscal_year"]
                    and s["period"] == item["period"]
                ),
                "key_metrics": item["key_metrics"],
                "risks": item["risks"],
                "strengths": item["strengths"],
                "valuation_range": item["valuation_range"],
                "llm_confidence": item["llm_confidence"],
                "source_hash": source_hash,
            }
            structured_json = json.dumps(structured, ensure_ascii=False)
            md_content = _build_md(item, score, source_hash)
            md_content_en = (
                _build_md_en(item, score, source_hash)
                if item.get("summary_en")
                else None
            )
            content_hash = hashlib.sha256(structured_json.encode("utf-8")).hexdigest()

            _upsert(
                conn,
                "analysis_published",
                {
                    "id": f"an_{_slug(ticker)}_{item['fiscal_year']}_{item['period']}",
                    "company_id": company_id,
                    "fiscal_year": item["fiscal_year"],
                    "period": item["period"],
                    "md_content": md_content,
                    "md_content_en": md_content_en,
                    "structured_json": structured_json,
                    "schema_version": structured["schema_version"],
                    "content_hash": content_hash,
                    "published_at": timestamp,
                },
                "company_id,fiscal_year,period",
            )
            counts["analysis_published"] += 1

        for macro in data["macro"]:
            _upsert(
                conn,
                "macro_data",
                {
                    "id": (
                        f"macro_{_slug(macro['indicator'])}_{_slug(macro['region'])}_"
                        f"{_slug(macro['as_of_date'])}"
                    ),
                    "indicator": macro["indicator"],
                    "region": macro["region"],
                    "category": macro.get("category"),
                    "value": macro["value"],
                    "unit": macro["unit"],
                    "as_of_date": macro["as_of_date"],
                    "source": macro.get("source"),
                    "updated_at": timestamp,
                },
                "indicator,region,as_of_date",
            )
            counts["macro_data"] += 1

        market_sorted = sorted(data["market"], key=lambda row: (row["symbol"], row["as_of_date"]))
        previous: dict[str, float] = {}
        for market in market_sorted:
            symbol = market["symbol"]
            value = float(market["value"])
            prior = previous.get(symbol)
            change_pct = 0.0 if not prior else round((value - prior) / prior * 100, 2)
            previous[symbol] = value
            _upsert(
                conn,
                "market_data",
                {
                    "id": f"mkt_{_slug(symbol)}_{_slug(market['as_of_date'])}",
                    "symbol": symbol,
                    "name": market["name"],
                    "value": value,
                    "change_pct": change_pct,
                    "as_of_date": market["as_of_date"],
                    "source": market.get("source"),
                    "updated_at": timestamp,
                },
                "symbol,as_of_date",
            )
            counts["market_data"] += 1

    actual = db.table_counts(db_path)
    return {key: actual[key] for key in counts}


def main() -> None:
    parser = argparse.ArgumentParser(description="匯入 ValueLens 範例資料")
    parser.add_argument("--reset", action="store_true", help="先清空所有資料表再匯入")
    parser.add_argument("--db", help="SQLite 檔案路徑（預設使用 VALUE_LENS_DB 或 data/value_lens.db）")
    args = parser.parse_args()
    counts = seed(args.db, reset=args.reset)
    print(json.dumps(counts, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
