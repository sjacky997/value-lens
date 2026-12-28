import json
from pathlib import Path

import jsonschema

from app import db
from app.seed import seed

SCHEMA_PATH = Path(__file__).resolve().parents[2] / "schemas" / "analysis.schema.json"


def test_seeded_analyses_match_json_schema(tmp_path):
    schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
    db_path = tmp_path / "schema.db"
    seed(db_path, reset=True, now="2026-01-01T00:00:00Z")

    with db.connect(db_path) as conn:
        rows = conn.execute("SELECT structured_json FROM analysis_published").fetchall()

    assert rows, "種子資料應包含已發布分析"
    for row in rows:
        instance = json.loads(row["structured_json"])
        jsonschema.validate(instance=instance, schema=schema)


def test_schema_rejects_invalid_score(tmp_path):
    schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
    db_path = tmp_path / "invalid.db"
    seed(db_path, reset=True, now="2026-01-01T00:00:00Z")

    with db.connect(db_path) as conn:
        instance = json.loads(
            conn.execute("SELECT structured_json FROM analysis_published LIMIT 1").fetchone()[
                "structured_json"
            ]
        )

    instance["scores"]["moat"] = 101
    try:
        jsonschema.validate(instance=instance, schema=schema)
    except jsonschema.ValidationError:
        pass
    else:  # pragma: no cover
        raise AssertionError("超出 0–100 的分數應被 Schema 拒絕")
