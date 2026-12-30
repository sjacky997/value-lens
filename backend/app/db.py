"""SQLite 連線與初始化工具。

資料庫路徑可用環境變數 VALUE_LENS_DB 覆寫（相對路徑以 repo 根目錄為基準）。
預設位置：<repo>/data/value_lens.db
"""

from __future__ import annotations

import os
import sqlite3
from contextlib import contextmanager
from pathlib import Path
from typing import Iterator

REPO_ROOT = Path(__file__).resolve().parents[2]
SCHEMA_PATH = Path(__file__).with_name("schema.sql")

# 依外鍵相依順序排列，reset 時先刪子表。
_TABLES = [
    "analysis_published",
    "analysis_drafts",
    "scores",
    "financial_reports",
    "macro_data",
    "market_data",
    "audit_logs",
    "import_jobs",
    "companies",
]


def get_db_path() -> Path:
    raw = os.environ.get("VALUE_LENS_DB")
    if raw:
        path = Path(raw).expanduser()
        if not path.is_absolute():
            path = REPO_ROOT / path
        return path
    return REPO_ROOT / "data" / "value_lens.db"


@contextmanager
def connect(db_path: str | Path | None = None) -> Iterator[sqlite3.Connection]:
    path = Path(db_path) if db_path is not None else get_db_path()
    path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(path)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def init_db(db_path: str | Path | None = None, reset: bool = False) -> None:
    """建立資料表；reset=True 時先刪除所有資料表（測試或重建用）。"""
    with connect(db_path) as conn:
        if reset:
            for table in _TABLES:
                conn.execute(f"DROP TABLE IF EXISTS {table}")
        conn.executescript(SCHEMA_PATH.read_text(encoding="utf-8"))
        # 舊資料庫遷移：macro_data 新增 category 欄位。
        columns = {row[1] for row in conn.execute("PRAGMA table_info(macro_data)")}
        if columns and "category" not in columns:
            conn.execute("ALTER TABLE macro_data ADD COLUMN category TEXT")
        company_columns = {row[1] for row in conn.execute("PRAGMA table_info(companies)")}
        if company_columns and "references_json" not in company_columns:
            conn.execute("ALTER TABLE companies ADD COLUMN references_json TEXT")
        score_columns = {row[1] for row in conn.execute("PRAGMA table_info(scores)")}
        if score_columns and "data_completeness_note" not in score_columns:
            conn.execute("ALTER TABLE scores ADD COLUMN data_completeness_note TEXT")
        if score_columns and "data_completeness_note_en" not in score_columns:
            conn.execute("ALTER TABLE scores ADD COLUMN data_completeness_note_en TEXT")
        analysis_columns = {row[1] for row in conn.execute("PRAGMA table_info(analysis_published)")}
        if analysis_columns and "md_content_en" not in analysis_columns:
            conn.execute("ALTER TABLE analysis_published ADD COLUMN md_content_en TEXT")


def table_counts(db_path: str | Path | None = None) -> dict[str, int]:
    counts: dict[str, int] = {}
    with connect(db_path) as conn:
        for table in _TABLES:
            row = conn.execute(f"SELECT COUNT(*) AS n FROM {table}").fetchone()
            counts[table] = int(row["n"])
    return counts
