import pytest
from fastapi.testclient import TestClient

from app.main import app


@pytest.fixture()
def client(tmp_path, monkeypatch):
    monkeypatch.setenv("VALUE_LENS_DB", str(tmp_path / "api.db"))
    monkeypatch.setenv("VALUE_LENS_AUTO_SEED", "1")
    with TestClient(app) as test_client:
        yield test_client


def test_health(client):
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_companies_include_latest_scores(client):
    response = client.get("/api/companies")
    assert response.status_code == 200
    payload = response.json()
    assert payload["total"] == 166
    tickers = {item["ticker"] for item in payload["items"]}
    assert {"AAPL", "MSFT", "KO", "JNJ", "0700.HK", "2628.HK", "1211.HK", "0005.HK", "LLY", "ASML", "AMZN", "SPCX", "NVDA", "TSM", "PBR.A", "NDK", "GOOGL", "BABA", "9988.HK", "0388.HK", "8058.T", "D05.SI", "3419.HK", "2854.T", "0178.HK", "0823.HK", "8306.T"} <= tickers
    assert all(item["latest_score"] for item in payload["items"] if item["sector"] != "ETF")
    assert sum(1 for item in payload["items"] if item["sector"] == "ETF") == 2
    totals = [item["latest_score"]["total_score"] for item in payload["items"] if item["latest_score"]]
    assert totals == sorted(totals, reverse=True)


def test_dashboard_summary(client):
    response = client.get("/api/dashboard/summary")
    assert response.status_code == 200
    payload = response.json()
    assert payload["total_companies"] == 166
    assert payload["published_scores"] == 1352
    assert len(payload["top"]) == 3
    assert len(payload["bottom"]) == 3
    assert payload["published_analyses"] == 11
    top_tickers = {item["ticker"] for item in payload["top"]}
    bottom_tickers = {item["ticker"] for item in payload["bottom"]}
    assert top_tickers.isdisjoint(bottom_tickers)
    # 騰訊 2025 年資料完整度已提升，不應再出現在低完整度警告
    assert not any(item["ticker"] == "0700.HK" for item in payload["completeness_warnings"])


def test_nongfu_annual_reports_and_references(client):
    payload = client.get("/api/companies/9633.HK").json()
    assert payload["company"]["references"][0]["url"] == "https://www.nongfuspring.com/hk/financialinfo.html"
    assert len(payload["financial_reports"]) == 11
    assert "2021–2025 年報" in payload["latest_score"]["data_completeness_note"]

    report = client.get(
        "/api/companies/9633.HK/financials/2025/FY",
        params={"source": "農夫山泉 2025 年報（PDF）"},
    ).json()
    assert "52,552,910" in report["content_txt"]
    assert "15,868,274" in report["content_txt"]

    interim = client.get(
        "/api/companies/9633.HK/financials/2020/Q2",
        params={"source": "農夫山泉 2020 年中期報告（PDF）"},
    ).json()
    assert "11,544,593" in interim["content_txt"]
    assert "未經審核" in interim["content_txt"]


def test_new_hk_jp_companies_loaded(client):
    hk = client.get("/api/companies/0178.HK").json()
    assert hk["company"]["name"] == "莎莎國際"
    assert len(hk["scores"]) == 10
    assert hk["latest_score"]["fiscal_year"] == 2025
    assert "年度覆蓋（2016–2025）：已齊全" in hk["latest_score"]["data_completeness_note"]
    assert hk["analyses"] == []

    link = client.get("/api/companies/0823.HK").json()
    assert link["company"]["name"] == "領展房產基金"
    assert len(link["scores"]) == 4
    assert "缺 2016, 2017, 2018, 2019, 2020, 2021 年" in link["latest_score"]["data_completeness_note"]

    jp = client.get("/api/companies/8306.T").json()
    assert jp["company"]["name"] == "Mitsubishi UFJ Financial Group, Inc."
    assert len(jp["scores"]) == 4
    assert jp["latest_score"]["fiscal_year"] == 2025
    assert "缺 2016, 2017, 2018, 2019, 2020, 2021 年" in jp["latest_score"]["data_completeness_note"]
    assert "Japan data uses Yahoo Finance" in jp["latest_score"]["data_completeness_note_en"]


def test_company_detail(client):
    response = client.get("/api/companies/AAPL")
    assert response.status_code == 200
    payload = response.json()
    assert payload["company"]["name"] == "Apple Inc."
    assert len(payload["scores"]) == 10
    assert len(payload["analyses"]) == 2
    assert payload["latest_analysis"]["structured"]["ticker"] == "AAPL"
    assert payload["latest_analysis"]["md_content_en"].startswith("# AAPL 2024 FY Analysis Summary")
    assert "Hardware growth is slowing" in payload["latest_analysis"]["md_content_en"]
    assert len(payload["financial_reports"]) == 10


def test_financial_report_and_hash(client):
    response = client.get("/api/companies/AAPL/financials/2024/FY")
    assert response.status_code == 200
    payload = response.json()
    assert "APPLE INC." in payload["content_txt"]
    assert len(payload["content_hash"]) == 64
    assert payload["char_count"] == len(payload["content_txt"])


def test_not_found_uses_error_contract(client):
    response = client.get("/api/companies/NOPE")
    assert response.status_code == 404
    assert response.json()["error"]["code"] == "company_not_found"


def test_macro_and_market(client):
    macro = client.get("/api/macro").json()
    assert macro["total"] == 10140
    assert any(item["category"] is not None for item in macro["items"])
    assert any(item["indicator"] == "US Real GDP YoY" for item in macro["items"])
    market = client.get("/api/market").json()
    assert market["total"] == 1015
    assert any(item["symbol"] == "SPX" for item in market["items"])
    spx = [item for item in market["items"] if item["symbol"] == "SPX"]
    assert len(spx) > 150
    assert spx[0]["as_of_date"].startswith("2010")


def test_macro_history_filter(client):
    us_cpi = client.get("/api/macro", params={"region": "US", "indicator": "US CPI YoY"}).json()
    assert us_cpi["total"] > 150
    dates = [item["as_of_date"] for item in us_cpi["items"]]
    assert dates == sorted(dates)
    assert dates[0].startswith("2010")
    china_pe = client.get("/api/macro", params={"region": "CN", "indicator": "China CSI 300 PE (TTM)"}).json()
    assert china_pe["total"] > 150
    assert any(item["category"] == "valuation" for item in china_pe["items"])


def test_export_snapshot_contains_only_public_tables(client):
    payload = client.get("/api/export").json()
    assert payload["export_version"] == "1.0"
    assert payload["companies"]
    assert payload["scores"]
    assert payload["analysis_published"]
    # 範例資料沒有草稿，不應洩漏內部資料表
    assert "analysis_drafts" not in payload
    assert "audit_logs" not in payload


def test_agent_schema_endpoint(client):
    payload = client.get("/api/agent/schema").json()
    assert payload["$schema"].startswith("https://json-schema.org/")
    assert "scores" in payload["properties"]

def test_new_company_data_loaded(client):
    response = client.get("/api/companies/1211.HK")
    assert response.status_code == 200
    payload = response.json()
    assert payload["company"]["name"] == "比亞迪股份"
    assert len(payload["scores"]) == 10
    assert payload["latest_score"]["fiscal_year"] == 2025
    report = client.get("/api/companies/1211.HK/financials/2025/FY")
    assert report.status_code == 200
    assert "803,964,958" in report.json()["content_txt"]
    assert report.json()["file_path"].endswith("1211.HK_2025_FY_source.txt")


def test_financial_company_report_loaded(client):
    response = client.get("/api/companies/0005.HK")
    assert response.status_code == 200
    payload = response.json()
    assert payload["latest_score"]["fiscal_year"] == 2025
    assert len(payload["scores"]) == 10
    report = client.get("/api/companies/0005.HK/financials/2025/FY")
    assert report.status_code == 200
    assert "3,233,034" in report.json()["content_txt"]

def test_us_company_data_loaded(client):
    response = client.get("/api/companies/ASML")
    assert response.status_code == 200
    payload = response.json()
    assert payload["company"]["name"] == "ASML Holding N.V."
    assert len(payload["scores"]) == 10
    assert payload["latest_score"]["fiscal_year"] == 2025
    report = client.get("/api/companies/ASML/financials/2025/FY")
    assert report.status_code == 200
    assert "32,667" in report.json()["content_txt"]
    assert report.json()["file_path"].endswith("us-2026-12-30-source.json")


def test_ko_latest_year_added(client):
    response = client.get("/api/companies/KO")
    assert response.status_code == 200
    payload = response.json()
    assert len(payload["scores"]) == 10
    assert payload["latest_score"]["fiscal_year"] == 2025

def test_second_us_batch_loaded(client):
    response = client.get("/api/companies/NVDA")
    assert response.status_code == 200
    payload = response.json()
    assert payload["company"]["name"] == "NVIDIA Corporation"
    assert payload["latest_score"]["fiscal_year"] == 2026
    report = client.get("/api/companies/NVDA/financials/2026/FY")
    assert report.status_code == 200
    assert "215,938" in report.json()["content_txt"]


def test_adr_and_ndk_loaded(client):
    pbr = client.get("/api/companies/PBR.A")
    assert pbr.status_code == 200
    assert pbr.json()["company"]["currency"] == "USD"
    ndk = client.get("/api/companies/NDK")
    assert ndk.status_code == 200
    assert ndk.json()["company"]["currency"] == "JPY"
    assert ndk.json()["latest_score"]["fiscal_year"] == 2026

def test_asia_companies_loaded(client):
    hkex = client.get("/api/companies/0388.HK")
    assert hkex.status_code == 200
    payload = hkex.json()
    assert payload["company"]["name"] == "香港交易所"
    assert payload["latest_score"]["fiscal_year"] == 2025
    assert len(payload["scores"]) == 10
    report = client.get("/api/companies/0388.HK/financials/2025/FY")
    assert report.status_code == 200
    assert "23,745" in report.json()["content_txt"]

    japan = client.get("/api/companies/8058.T")
    assert japan.status_code == 200
    assert japan.json()["company"]["currency"] == "JPY"
    assert japan.json()["latest_score"]["fiscal_year"] == 2026

    singapore = client.get("/api/companies/D05.SI")
    assert singapore.status_code == 200
    assert singapore.json()["company"]["currency"] == "SGD"


def test_tencent_financial_history_loaded(client):
    payload = client.get("/api/companies/0700.HK").json()
    reports = payload["financial_reports"]
    new_reports = [r for r in reports if "2016–2025" in r["source"]]
    assert {r["fiscal_year"] for r in new_reports} == {2016, 2021, 2022, 2023, 2024, 2025}
    assert {2017, 2018, 2019, 2020} <= {r["fiscal_year"] for r in reports}
    assert len(reports) == 10
    assert reports[0]["fiscal_year"] == 2025
    assert "2016–2025" in reports[0]["source"]
    sources_2024 = [r["source"] for r in reports if r["fiscal_year"] == 2024]
    assert "2016–2025" in sources_2024[0]
    assert "年報（範例）" not in sources_2024
    report = client.get(
        "/api/companies/0700.HK/financials/2025/FY",
        params={"source": "2016–2025 年核心財務與關鍵運營數據報告（關鍵數據整理）"},
    ).json()
    assert "224,842" in report["content_txt"]
    assert "微信及 WeChat 合併 MAU: 1,418 百萬" in report["content_txt"]
    assert "2017–2020" in report["content_txt"]
    scores = payload["scores"]
    assert {s["fiscal_year"] for s in scores} == {2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025}
    assert payload["latest_score"]["fiscal_year"] == 2025
    assert payload["latest_score"]["data_completeness"] == 95
    assert "尚缺 5%" in payload["latest_score"]["data_completeness_note"]
    assert "Data completeness 95%" in payload["latest_score"]["data_completeness_note_en"]
    assert "核數師報告" in payload["latest_score"]["data_completeness_note"]
    assert payload["latest_score"]["total_score"] == 85.2
    assert payload["latest_score"]["conclusion"] == "buy"
    assert payload["latest_analysis"]["fiscal_year"] == 2025
    assert payload["latest_analysis"]["structured"]["key_metrics"]["free_cash_flow"] == 223854
    assert payload["latest_analysis"]["md_content_en"].startswith("# 0700.HK 2025 FY Analysis Summary")
    assert "2025 revenue was RMB 751,766 million" in payload["latest_analysis"]["md_content_en"]


def test_etf_reference_entries(client):
    for ticker in ("3419.HK", "2854.T"):
        response = client.get(f"/api/companies/{ticker}")
        assert response.status_code == 200
        payload = response.json()
        assert payload["company"]["sector"] == "ETF"
        assert payload["latest_score"] is None
        assert payload["scores"] == []
        assert len(payload["financial_reports"]) == 1
