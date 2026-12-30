-- ValueLens SQLite schema (v1.0)
-- 對應 docs/plan.md 第 3 章的資料模型。
-- 注意：公開 API 只會回傳 published = 1 的資料。

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS companies (
    id          TEXT PRIMARY KEY,
    ticker      TEXT NOT NULL UNIQUE,
    name        TEXT NOT NULL,
    market      TEXT NOT NULL,
    sector      TEXT NOT NULL,
    currency    TEXT NOT NULL,
    status      TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'archived')),
    references_json TEXT,
    created_at  TEXT NOT NULL,
    updated_at  TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS financial_reports (
    id            TEXT PRIMARY KEY,
    company_id    TEXT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    fiscal_year   INTEGER NOT NULL,
    period        TEXT NOT NULL CHECK (period IN ('FY', 'Q1', 'Q2', 'Q3', 'Q4')),
    source        TEXT NOT NULL,
    content_txt   TEXT NOT NULL,
    content_hash  TEXT NOT NULL,
    file_path     TEXT,
    published     INTEGER NOT NULL DEFAULT 0 CHECK (published IN (0, 1)),
    created_at    TEXT NOT NULL,
    updated_at    TEXT NOT NULL,
    UNIQUE (company_id, fiscal_year, period, source, content_hash)
);

CREATE INDEX IF NOT EXISTS idx_financial_reports_company
    ON financial_reports (company_id, fiscal_year, period);

CREATE TABLE IF NOT EXISTS analysis_drafts (
    id              TEXT PRIMARY KEY,
    company_id      TEXT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    fiscal_year     INTEGER NOT NULL,
    period          TEXT NOT NULL CHECK (period IN ('FY', 'Q1', 'Q2', 'Q3', 'Q4')),
    md_content      TEXT NOT NULL,
    md_content_en   TEXT,
    structured_json TEXT NOT NULL,
    schema_version  TEXT NOT NULL,
    content_hash    TEXT NOT NULL,
    status          TEXT NOT NULL DEFAULT 'draft'
                    CHECK (status IN ('draft', 'pending_review', 'approved', 'rejected')),
    created_by      TEXT NOT NULL,
    created_at      TEXT NOT NULL,
    reviewed_at     TEXT,
    reviewed_by     TEXT,
    UNIQUE (company_id, fiscal_year, period, schema_version, content_hash)
);

CREATE TABLE IF NOT EXISTS analysis_published (
    id              TEXT PRIMARY KEY,
    company_id      TEXT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    fiscal_year     INTEGER NOT NULL,
    period          TEXT NOT NULL CHECK (period IN ('FY', 'Q1', 'Q2', 'Q3', 'Q4')),
    md_content      TEXT NOT NULL,
    md_content_en   TEXT,
    structured_json TEXT NOT NULL,
    schema_version  TEXT NOT NULL,
    content_hash    TEXT NOT NULL,
    published_at    TEXT NOT NULL,
    UNIQUE (company_id, fiscal_year, period)
);

CREATE TABLE IF NOT EXISTS scores (
    id                 TEXT PRIMARY KEY,
    company_id         TEXT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    fiscal_year        INTEGER NOT NULL,
    period             TEXT NOT NULL CHECK (period IN ('FY', 'Q1', 'Q2', 'Q3', 'Q4')),
    profitability      REAL NOT NULL CHECK (profitability BETWEEN 0 AND 100),
    growth             REAL NOT NULL CHECK (growth BETWEEN 0 AND 100),
    cashflow           REAL NOT NULL CHECK (cashflow BETWEEN 0 AND 100),
    balance_sheet      REAL NOT NULL CHECK (balance_sheet BETWEEN 0 AND 100),
    moat               REAL NOT NULL CHECK (moat BETWEEN 0 AND 100),
    management         REAL NOT NULL CHECK (management BETWEEN 0 AND 100),
    valuation          REAL NOT NULL CHECK (valuation BETWEEN 0 AND 100),
    transparency       REAL NOT NULL CHECK (transparency BETWEEN 0 AND 100),
    risk               REAL NOT NULL CHECK (risk BETWEEN 0 AND 100),
    total_score        REAL NOT NULL CHECK (total_score BETWEEN 0 AND 100),
    data_completeness  REAL NOT NULL CHECK (data_completeness BETWEEN 0 AND 100),
    data_completeness_note TEXT,
    data_completeness_note_en TEXT,
    conclusion         TEXT NOT NULL CHECK (conclusion IN ('strong_buy', 'buy', 'hold', 'avoid')),
    published          INTEGER NOT NULL DEFAULT 0 CHECK (published IN (0, 1)),
    updated_at         TEXT NOT NULL,
    UNIQUE (company_id, fiscal_year, period)
);

CREATE INDEX IF NOT EXISTS idx_scores_company
    ON scores (company_id, fiscal_year, period);

CREATE TABLE IF NOT EXISTS macro_data (
    id           TEXT PRIMARY KEY,
    indicator    TEXT NOT NULL,
    region       TEXT NOT NULL,
    category     TEXT,
    value        REAL NOT NULL,
    unit         TEXT NOT NULL,
    as_of_date   TEXT NOT NULL,
    source       TEXT,
    updated_at   TEXT NOT NULL,
    UNIQUE (indicator, region, as_of_date)
);

CREATE INDEX IF NOT EXISTS idx_macro_indicator
    ON macro_data (indicator, region, as_of_date);

CREATE TABLE IF NOT EXISTS market_data (
    id           TEXT PRIMARY KEY,
    symbol       TEXT NOT NULL,
    name         TEXT NOT NULL,
    value        REAL NOT NULL,
    change_pct   REAL,
    as_of_date   TEXT NOT NULL,
    source       TEXT,
    updated_at   TEXT NOT NULL,
    UNIQUE (symbol, as_of_date)
);

CREATE INDEX IF NOT EXISTS idx_market_symbol
    ON market_data (symbol, as_of_date);

CREATE TABLE IF NOT EXISTS audit_logs (
    id           TEXT PRIMARY KEY,
    entity_type  TEXT NOT NULL CHECK (entity_type IN ('company', 'report', 'score', 'macro', 'market', 'draft')),
    entity_id    TEXT NOT NULL,
    action       TEXT NOT NULL CHECK (action IN ('create', 'update', 'delete', 'publish', 'clear')),
    actor        TEXT NOT NULL,
    before_json  TEXT,
    after_json   TEXT,
    created_at   TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS import_jobs (
    id          TEXT PRIMARY KEY,
    source      TEXT NOT NULL,
    status      TEXT NOT NULL CHECK (status IN ('pending', 'success', 'failed')),
    total_rows  INTEGER NOT NULL DEFAULT 0,
    inserted    INTEGER NOT NULL DEFAULT 0,
    updated     INTEGER NOT NULL DEFAULT 0,
    skipped     INTEGER NOT NULL DEFAULT 0,
    error_log   TEXT,
    created_at  TEXT NOT NULL
);
