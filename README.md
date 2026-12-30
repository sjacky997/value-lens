# ValueLens

以「長期價值投資」為核心的企業財務評估網站：九大維度評分、財報文字盒、市場與宏觀數據，以及 AI 分析流水線的資料契約。

> ⚠️ 初始 5 家企業為 `data/seed.json` 的**範例資料**；2026-12-30 新增 8 家港股／中資企業（中國人壽、比亞迪、北大荒、魚躍醫療、新鴻基地產、匯豐控股、浙江滬杭甬、港鐵公司），整理於 `data/seed-2026-12-30.json`；同日新增美股第一批 24 家與第二批 44 家（含 ADR；CL 已於首批收錄；KO 補 FY2025），分別整理於 `data/seed-us-2026-12-30.json` 與 `data/seed-us-batch2-2026-12-30.json`；同日再新增港股、日股與新加坡股共 42 檔（含 2 檔 ETF），整理於 `data/seed-asia-2026-12-30.json`。全部僅供研究參考，不構成投資建議。
>
> 其中騰訊控股（0700.HK）已補入 2016–2025 年財報文字盒、初步評分與 2025 年初步分析摘要；損益表與 Non-IFRS 數據來自使用者提供的完整十年 DOCX 報告，2017–2020 年資產負債表與現金流量表另以東方財富港股財務報表補齊。2025 年資料完整度 95% 的缺口已列於公司頁與 docs/tencent-scoring.md。2025 年估值區間為 2024 年區間與 2025 EPS 成長的機械式延伸，非完整 DCF。
>
> 網站其他 163 家企業已補入 2016–2025 年歷史財務數據與初步評分；美股／港股／A 股主要涵蓋 2016–2025，日股／新加坡股多為 2021–2025。歷史年度已依上市日期截斷，只保留上市年度起資料；部分公司因上市較晚或來源限制而較短。SPCX 於 2026-06-12 上市，2016–2025 無上市後資料。每家公司頁的「資料完整度明細」會列出覆蓋年度與資料缺口。
>
> 宏觀與市場歷史資料（2010–2026）以 FRED、AkShare、Shiller、Yahoo Finance 整理；部分序列期間較短，來源與限制見 [docs/macro-data-sources.md](docs/macro-data-sources.md)。

**目前進度：Stage 0–2 MVP + 宏觀／市場歷史與雙語介面** — 公開唯讀網站已可跑。Admin 後台、寫入 API 與 Python + LLM pipeline 排在下一階段。

![首頁 Dashboard](docs/screenshots/dashboard-light.png)

![企業 Dashboard](docs/screenshots/company-dark.png)

## 已完成功能

- **已收錄標的**：166 個（164 家企業 + 2 檔 ETF；初始 5 家 + 8 家港股／中資 + 68 家新增美股 + 42 檔港股／日股／新加坡股 + 本次 28 檔港股／15 檔日股）
  - 初始 5 家：AAPL、MSFT、KO、JNJ、0700.HK
  - 2026-12-30 港股／中資 8 家：2628.HK、1211.HK、600598.SS、002223.SZ、0016.HK、0005.HK、0576.HK、0066.HK
  - 港股（亞洲批次 17 檔，含 ETF）：9988.HK、1810.HK、0956.HK、3668.HK、0981.HK、3419.HK、6823.HK、0388.HK、1038.HK、0006.HK、2899.HK、1919.HK、0941.HK、0002.HK、0883.HK、1088.HK、0316.HK
  - 日股（亞洲批次 14 檔，含 ETF）：8058.T、4452.T、8053.T、9983.T、6324.T、6981.T、9101.T、8750.T、2854.T、4689.T、6301.T、8001.T、8002.T、8031.T
  - 新加坡股（亞洲批次 11 檔）：558.SI、O39.SI、S68.SI、D05.SI、S63.SI、U96.SI、K6S.SI、S19.SI、U11.SI、Z74.SI、D01.SI
  - 美股第一批（24 家）：LLY、MRNA、SNDK、CSCO、TXN、INTC、AMGN、CVX、CSX、SBUX、ASML、V、COST、PG、CL、DIS、MA、AMZN、AVGO、RTX、TSLA、SPCX、WMT、WM（KO 補 FY2025）
  - 美股第二批（44 家）：SHOP、DG、UNH、META、ADC、TM、CAT、SIEGY、DELL、PANW、AMD、WDC、ARM、PBR.A、ESLT、GILD、ABBV、LMT、NDK、ADP、IBKR、AWR、CME、BAESY、RHHBY、GE、NYT、TSM、CINF、IBM、MCD、QCOM、LOW、BAC、NVDA、NFLX、ORCL、BABA、FUTU、ADBE、UBER、AXP、NTDOY、GOOGL
- **資料總量**：166 個標的、1,311 筆評分、1,313 份財報文字盒、13 份已發布分析、11,838 筆宏觀歷史資料（91 個指標組）、1,015 筆市場指數月線
- **騰訊控股 2016–2025 資料**：補入 2016–2025 年財報文字盒（10 份）、初步評分（10 筆）與 2025 年初步分析摘要；年度趨勢涵蓋 10 個年度，2025 年資料完整度 95%，公司頁與 docs/tencent-scoring.md 會列出缺少的 5% 明細。2017–2020 年損益表與 Non-IFRS 數據來自使用者提供的完整十年總覽，資產負債表／現金流量表另以東方財富港股財務報表補齊。
- **2016–2025 歷史財務數據**：新增 163 家企業的歷史評分與財報文字盒（含本次新增 28 檔港股與 15 檔日股）；美股以東方財富主要指標、港股以三大報表、A 股以新浪財務摘要、日股／新加坡股以 Yahoo Finance 補齊。歷史年度已依上市日期截斷，只保留上市年度起資料；每家公司最新評分附有年度覆蓋與缺口說明，詳見 docs/history-data-coverage.md。
- **首頁 Dashboard**：摘要卡、Top / Bottom 企業、資料完整度警告、總分分佈圖、可排序 / 搜尋 / 行業與地區篩選的評分表
- **企業 Dashboard**：總分與結論、九大維度雷達圖、年度趨勢（可切換指標）、最新分析稿、估值區間、關鍵指標
- **財報文字盒**：每家公司財報頁提供 TXT / MD 分頁、來源、SHA-256、References 連結（只顯示該公司自身的財務資訊、投資者關係或官網）
- **財報數據頁**：TXT 偽代碼盒（深色、等寬、複製按鈕、字元數與 SHA-256）、MD 分析稿切換
- **市場與宏觀頁**：市場指數卡、91 個宏觀指標組（地區 / 類別 / 搜尋篩選）、10 年以上時間序列圖、最新值與資料來源
- **設定頁**：全量匯出 JSON（只含已發布資料）、深色 / 淺色主題、繁體中文 / English 語言切換、版本資訊
- **雙語介面**：頁首 `EN` / `中` 切換與設定頁語言選項；導覽、表格、圖表、按鈕、空狀態與錯誤訊息皆支援繁體中文 / English；香港與中國企業提供英文名稱；13 份分析摘要與各公司資料完整度明細提供英文版本；財報文字盒保留原文。
- **後端**：FastAPI + SQLite、公開唯讀 API、統一錯誤格式、JSON Schema 契約、宏觀資料 `category` 欄位與舊資料庫遷移
- **測試**：28 個後端測試（API、Schema、評分計算、宏觀與市場歷史、騰訊歷史財報與評分、新港股／日股載入、農夫山泉年報與 References）

## 護城河評分

護城河（moat）是九大維度之一，權重 15%。評估因素包括：品牌與定價能力、市場份額、分銷渠道、轉換成本、成本優勢、網絡效應、產品差異化、監管／牌照與規模經濟。

歷史自動評分中的質性維度（護城河、管理層、估值、透明度、風險韌性、資產負債）原先沿用最新年度，因此部分公司的歷史圖表會呈現水平線。現在所有 163 家有自動歷史的公司都已改用財務代理模型：以 2025 年最新分數為錨點，2016–2024 年依 ROE、毛利率、現金流轉換、負債比、盈利增長與營收規模等指標變動；2025/2026 最新分數保持不變。歷史估值為盈利增長／ROE 的機械化代理，不是完整歷史 P/E。驗證結果：163 家公司、6 個維度全部有年度變化。

## 上市日期與歷史年度

所有公司的歷史評分與財報文字盒都已依上市日期截斷，只保留上市年度起的資料。例如：

- 農夫山泉（9633.HK）2020-09-08 上市，只保留 2020–2025；2016–2019 已移除。
- 9988.HK 2019、1810.HK 2018、0300.HK 2024、2359.HK 2018、9987.HK 2020、3668.HK 2018 只保留上市年度起資料。
- ARM 2023、SNDK 2025、FUTU 2019、UBER 2019、MRNA 2018 只保留上市年度起資料。
- SPCX 2026-06-12 上市，2016–2025 無上市後資料，因此目前沒有評分與財報文字盒。

## 更新紀錄

- **2026-12-30**：補上日本與新加坡的歷史宏觀與市場資料：日本 CPI、核心 CPI、失業率、BOJ 政策利率、領先指標、EWJ／日經 225 價格、EWJ／日經 225 股息率、日經 225 P/E；新加坡 GDP、CPI、失業率、STI 價格與股息率。宏觀資料 10,140 → 11,838 筆、指標組 80 → 91；MSCI Japan PE/PB 與 STI PE 仍保留最新快照並在 docs 標明。
- **2026-12-30**：為所有 163 家有自動歷史的公司建立歷史質性分數代理模型（護城河、管理層、估值、透明度、風險韌性、資產負債），以 2025 年最新分數為錨點；2016–2024 年分數隨財務指標變動，2024 與 2025 亦已區分。最新 2025/2026 分數不變。驗證 163 家公司共 6 個維度，全部有年度變化；歷史估值為盈利增長／ROE 代理，非完整歷史 P/E。
- **2026-12-30**：整合香港交易所 2016–2025 年報及年度賬目，10 份年報取代原自動歷史／Yahoo Finance 報告；新增 0388.HK 2025 年 AI 分析摘要（估值區間 360/420/480 HKD）；2025 年資料完整度由 90% 提升至 95%，明細列出剩餘 5% 缺口。分析 12 → 13；財報總數不變。
- **2026-12-30**：農夫山泉 2025 年資料完整度由 85% 提升至 95%；資料完整度明細改為列出剩餘 5% 缺口（完整年報附註／核數師報告 2%、分部經營利潤與費用分攤 1.5%、完整資產負債表與現金流量表逐項 1%、季度數據 0.5%），不再顯示上市前年度說明。
- **2026-12-30**：依上市日期截斷所有公司歷史年度：農夫山泉只保留 2020–2025；0300.HK、2359.HK、9987.HK、3668.HK、9988.HK、1810.HK、ARM、SNDK、FUTU、UBER、MRNA 等只保留上市年度起資料；SPCX 2026-06-12 上市，2016–2025 無上市後資料。評分 1,352 → 1,311、財報 1,350 → 1,313。農夫山泉護城河由 2020 年 76 遞增至 2025 年 81，圖表不再水平；新增護城河因素與上市日期說明。
- **2026-12-30**：移除農夫山泉 2016–2020 年「自動整理」財報文字盒（只保留 2020 Q2 中期與 2021–2025 年報），財報 1,355 → 1,350；新增農夫山泉 2025 年 AI 分析摘要（估值區間 40/48/56 HKD），分析 11 → 12；所有分析稿底部加註 AI 生成、僅供參考不構成投資建議。References 改為只顯示該公司自身的財務資訊／投資者關係／官網連結，不再混入交易所通用連結。
- **2026-12-30**：整合農夫山泉 2021–2025 年報與 2020 年中期報告 PDF；2021–2025 年報取代自動歷史報告，新增 2020 Q2 中期報告，財報 1,354 → 1,355。新增每家公司財報頁的 References 區塊，包含公司財務資訊、交易所公告與歷史資料來源連結；農夫山泉與香港交易所使用使用者指定的連結。測試增至 27。
- **2026-12-30**：新增 28 檔港股與 15 檔日股，公司 123 → 166、評分 1,023 → 1,352、財報 1,025 → 1,354。港股以東方財富三大報表補齊 2016–2025（領展 0823.HK 以 Yahoo Finance 補 2022–2025）；日股以 Yahoo Finance 補 2022–2025（部分公司 2023–2025）。新加入股票的最新評分為初步機械化評分，尚未有 LLM 分析稿；缺口已顯示在公司頁。
- **2026-12-30**：英文介面現在會顯示英文分析摘要（11 份分析）與英文資料完整度明細；新增 `analysis_published.md_content_en`、`scores.data_completeness_note_en` 欄位。首頁評分表新增地區篩選（美國／香港／中國／日本／新加坡），可與行業、搜尋合併使用；財報文字盒仍保留原文。
- **2026-12-30**：補齊網站所有股票的 2016–2025 年歷史財務數據：新增 120 家企業的歷史評分與財報文字盒，評分 255 → 1,023、財報 137 → 1,025。美股／港股／A 股主要涵蓋 2016–2025；日股／新加坡股多為 2021–2025；每家公司最新評分加入年度覆蓋與缺口說明。來源與限制見 [docs/history-data-coverage.md](docs/history-data-coverage.md)。
- **2026-12-30**：新增 `scores.data_completeness_note`，在公司頁顯示騰訊 2025 年資料完整度 95% 的缺口明細（完整年報附註／核數師報告 2%、完整資產負債表／現金流量表逐項 1.5%、分部經營利潤／費用分攤 1%、Q4 完整報表 0.5%）；同步更新 docs/tencent-scoring.md。財報／評分／分析總數不變。
- **2026-12-30**：更新騰訊控股 2016–2025 年完整十年損益表與 Non-IFRS 數據（使用者提供的第二版 DOCX）；2017–2020 年損益表改採完整十年總覽，資產負債表／現金流量表仍用東方財富；2025 年財報文字盒加入 2016–2025 十年總覽表。2017–2020 年盈利能力分數各 +1，總分更新為 83.2、79.3、80.7、84.0。財報／評分總數不變。
- **2026-12-30**：以東方財富港股財務報表補齊騰訊控股 2017–2020 年財報文字盒（4 份）與初步評分（4 筆）；年度趨勢現在涵蓋 2016–2025 共 10 個年度。評分 251 → 255，財報 133 → 137；2017–2020 年資料完整度 80。2017–2020 年報表未包含 MAU、業務分部與費用明細；自由現金流定義與 2016/2024/2025 報告可能不同，來源與限制見 [docs/tencent-scoring.md](docs/tencent-scoring.md)。
- **2026-12-30**：更新騰訊控股（0700.HK）2016、2021–2025 年初步評分與資料完整度；年度趨勢涵蓋 6 個年度，2025 年總分 85.2、資料完整度 95%，並新增 2025 年初步分析摘要（估值區間 450/530/610 港元，機械式延伸）。2024 年分析摘要與關鍵指標已按新報告更新；評分 248 → 251，分析 10 → 11。
- **2026-12-30**：移除騰訊控股舊的 2023、2024 年「年報（範例）」兩份財報文字盒；保留新加入的 2016、2021–2025 報告。財報總數 135 → 133。
- **2026-12-30**：新增騰訊控股（0700.HK）2016、2021–2025 年財報文字盒（6 份），來源為使用者提供的 DOCX 報告；附件沒有 2017–2020 年數據，稍後已以東方財富港股財務報表補齊（見最新一則）。原有 2023/2024「年報（範例）」已於同日稍後移除（見上方）；2023 年分析文字未重寫，2024 年分析摘要與關鍵指標已於同日稍後按新報告更新；2025 年當時僅新增財報文字盒，稍後已補上評分與分析。財報總數 129 → 135，測試 24 → 25。
- **2026-12-30**：新增 2010–2026 年宏觀與市場歷史資料：10,140 筆宏觀（80 個指標組）、1,015 筆市場指數月線；`macro_data` 新增 `category` 欄位與舊資料庫遷移；市場與宏觀頁加入地區 / 類別 / 搜尋篩選與 10 年以上時間序列。新增繁體中文 / English 介面切換（頁首與設定頁），UI 標籤、錯誤訊息與香港 / 中國企業英文名稱均已翻譯；財報與分析內容保留原文。測試增至 24 個。資料來源與限制見 `docs/macro-data-sources.md`。
- **2026-12-30**：新增 24 家美股（LLY、MRNA、SNDK、CSCO、TXN、INTC、AMGN、CVX、CSX、SBUX、ASML、V、COST、PG、CL、DIS、MA、AMZN、AVGO、RTX、TSLA、SPCX、WMT、WM）與 KO FY2025；新增 49 筆評分與 25 份財報文字盒，首頁長條圖改為分數區間分佈圖。
- **2026-12-30**：新增第二批 44 家美股（SHOP、DG、UNH、META、ADC、TM、CAT、SIEGY、DELL、PANW、AMD、WDC、ARM、PBR.A、ESLT、GILD、ABBV、LMT、NDK、ADP、IBKR、AWR、CME、BAESY、RHHBY、GE、NYT、TSM、CINF、IBM、MCD、QCOM、LOW、BAC、NVDA、NFLX、ORCL、BABA、FUTU、ADBE、UBER、AXP、NTDOY、GOOGL；CL 已於首批收錄）；新增 88 筆評分與 44 份財報文字盒；同時修正負債／權益比評分門檻方向並重新產生兩批美股評分。
- **2026-12-30**：新增港股、日股與新加坡股共 42 檔（40 家企業 + 2 檔 ETF：3419.HK、2854.T），新增 80 筆評分與 42 份財報文字盒；重複的 03419、6981 已去重，039 對應 O39.SI，09988 以 9988.HK 收錄。
- **2026-12-30**：新增 8 家港股／中資企業（中國人壽、比亞迪、北大荒、魚躍醫療、新鴻基地產、匯豐控股、浙江滬杭甬、港鐵公司）；新增 16 筆評分與 8 份財報文字盒。
- **2026-12-29**：後端預設埠改為 8002；Vite 開發伺服器改為綁定 `127.0.0.1`。
- **2026-12-28**：完成 Stage 0–2 MVP（FastAPI + SQLite、React 前端、範例資料、JSON Schema）。

## 快速開始

需求：Python 3.11+、Node.js 20+、npm。

### 1. 啟動後端

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
python -m app.seed --reset
uvicorn app.main:app --reload --port 8002
```

- API：<http://127.0.0.1:8002>
- Swagger 文件：<http://127.0.0.1:8002/docs>
- 資料庫：`data/value_lens.db`（已加入 `.gitignore`）
- 若資料庫沒有企業資料，服務啟動時會自動匯入 `data/seed.json` 與 `data/seed-*.json`；設 `VALUE_LENS_AUTO_SEED=0` 可關閉。
- 本次新增 2016–2025 歷史財務數據、28 檔港股與 15 檔日股、宏觀 / 市場歷史、騰訊報告/評分/分析與 `macro_data.category` 欄位；若你的資料庫是舊版，請重新執行 `python -m app.seed --reset` 以匯入新資料。

### 2. 啟動前端

另開一個終端機：

```bash
cd frontend
npm install
npm run dev
```

開啟 <http://localhost:5173>。Vite 會把 `/api` 代理到 `http://127.0.0.1:8002`。

### 3. 建置前端

```bash
cd frontend
npm run build          # 產出 frontend/dist
npm run preview        # 本機預覽
```

若前後端不同網域，建置時設定 `VITE_API_BASE_URL`：

```bash
VITE_API_BASE_URL=https://api.example.com npm run build
```

## 測試

```bash
cd backend
pytest -q
```

前端目前以 `npm run build` 驗證編譯；元件 / E2E 測試列在後續階段。

## 目錄結構

```text
value-lens/
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI 入口、CORS、錯誤處理
│   │   ├── db.py            # SQLite 連線與初始化
│   │   ├── schema.sql       # 資料表定義
│   │   ├── scoring.py       # 九大維度權重與總分
│   │   ├── seed.py          # 種子資料匯入 / MD 產生
│   │   └── routes/public.py # 公開唯讀 API
│   ├── tests/
│   ├── requirements.txt
│   └── requirements-dev.txt
├── frontend/
│   ├── src/
│   │   ├── pages/           # Dashboard / Company / Financials / Market / Settings
│   │   ├── components/      # CodeBox / ScoreRadar / TrendChart / Layout…
│   │   ├── api/             # fetch client 與 useApi hook
│   │   └── lib/             # 格式化、維度定義、主題、i18n、名稱對照
│   └── package.json
├── data/
│   ├── seed.json            # 初始 5 家企業範例資料
│   ├── seed-2026-12-30.json # 2026-12-30 新增 8 家企業資料
│   ├── seed-us-2026-12-30.json # 2026-12-30 第一批 24 家美股與 KO FY2025
│   ├── seed-us-batch2-2026-12-30.json # 2026-12-30 第二批 44 家美股
│   ├── seed-asia-2026-12-30.json # 2026-12-30 港股、日股、新加坡股
│   ├── seed-macro-2026-12-30.json # 2026-12-30 宏觀歷史資料（2010–2026）
│   ├── seed-market-2026-12-30.json # 2026-12-30 市場指數月線（2010–2026）
│   ├── seed-tencent-2016-2025-2026-12-30.json # 騰訊 2016、2021–2025 年財報、評分與 2025 分析
│   ├── seed-zz-history-2016-2025-2026-12-30.json # 全站 2016–2025 年歷史財務數據
│   ├── seed-zzz-new-hk-jp-2026-12-30.json # 新增 28 檔港股與 15 檔日股
│   ├── seed-zzzz-nongfu-2026-12-30.json # 農夫山泉 2021–2025 年報與 2020 中期報告
│   ├── seed-zzzzz-references-2026-12-30.json # 166 家企業 References
│   ├── seed-zzzzzz-hkex-2026-12-30.json # 香港交易所 2016–2025 年報與分析
│   ├── company-references-2026-12-30.json # 每家公司 References 連結
│   └── financials/          # 財報摘要與美股／亞洲／歷史年度資料來源
├── schemas/
│   └── analysis.schema.json # LLM 輸出契約
├── docs/
│   ├── plan.md              # 原始計劃書 v1.0
│   ├── macro-data-sources.md # 宏觀／市場歷史資料來源與限制
│   └── reference/fin-metric-algorithms.md
└── pipeline/                # Stage 5 預留
```

## 評分模型

九大維度皆為 0–100，總分依固定權重加權（`backend/app/scoring.py`）：

| 維度 | 欄位 | 權重 |
| --- | --- | ---: |
| 盈利能力 | `profitability` | 15% |
| 增長質量 | `growth` | 15% |
| 現金流 | `cashflow` | 15% |
| 資產負債 | `balance_sheet` | 10% |
| 護城河 | `moat` | 15% |
| 管理層 | `management` | 10% |
| 估值 | `valuation` | 10% |
| 財報透明度 | `transparency` | 5% |
| 風險韌性 | `risk` | 5% |

`risk` 代表**風險韌性**：分數越高，代表風險越低；如此所有維度方向一致，可直接加權。

## API 一覽（公開唯讀）

| 方法 | 路徑 | 說明 |
| --- | --- | --- |
| GET | `/api/health` | 健康檢查、版本資訊 |
| GET | `/api/companies` | 企業列表（含最新已發布評分） |
| GET | `/api/companies/{ticker}` | 企業詳情、歷史評分、已發布分析、財報清單 |
| GET | `/api/companies/{ticker}/scores` | 歷史評分 |
| GET | `/api/companies/{ticker}/analyses` | 已發布分析稿 |
| GET | `/api/companies/{ticker}/financials` | 財報清單（不含內容） |
| GET | `/api/companies/{ticker}/financials/{year}/{period}` | 單份財報文字盒；可用 `source` 篩選 |
| GET | `/api/macro` | 宏觀數據；可用 `region`、`indicator` 篩選；回傳 `category` 與歷史序列 |
| GET | `/api/market` | 市場數據（含月線歷史） |
| GET | `/api/dashboard/summary` | 首頁摘要、Top / Bottom、完整度警告、權重 |
| GET | `/api/export` | 公開資料全量匯出（設定頁備份用） |
| GET | `/api/agent/schema` | 目前的分析 JSON Schema |

錯誤格式統一為：

```json
{ "error": { "code": "company_not_found", "message": "找不到企業 NOPE", "details": { "ticker": "NOPE" } } }
```

## 與計劃書的差異 / 實作備註

- **只實作 Stage 0–2**：Admin、認證、寫入 API、草稿審核、審計紀錄、AI pipeline 尚未實作，路由 `/admin` 目前是佔位頁。
- **新增 `analysis_published` 表**：計劃書的 ER 圖有 `AnalysisPublished`，但資料表清單未列出；本版補上，用來存放審核後的分析稿。
- **風險分數方向**：`risk` 以「風險韌性」解讀（越高越安全），與計劃書範例中直接加權的算法一致；此定義同時寫在 JSON Schema 與前端。
- **SQLite 使用標準庫 `sqlite3`**：未引入 ORM，減少 MVP 依賴；後期可平移到 SQLAlchemy / Postgres。
- **額外公開端點**：`/api/companies/{ticker}/analyses`、`/api/export`、`/api/agent/schema` 是為了支撐目前畫面與備份而新增，不在原計劃書的端點表內。
- **草稿 / 發布分離**：公開 API 查詢一律加上 `published = 1`；`analysis_drafts`、`audit_logs` 不會出現在公開匯出。
- **2026-12-30 資料更新（港股／中資）**：新增 8 家企業、16 筆兩年度初步評分與 8 份財報文字盒；來源摘要存於 `data/financials/`。由於尚未取得市場價格資料，這 8 家暫未產生 LLM 分析與估值區間，`conclusion` 先設為 `hold`，待後續分析流程更新。
- **2026-12-30 資料更新（美股第一批）**：新增 24 家美股企業與 KO FY2025，共 49 筆兩年度初步評分與 25 份財報文字盒；年度財務數據與市場估值取自 Yahoo Finance，來源快照存於 `data/financials/us-2026-12-30-source.json`。這批資料同樣未產生 LLM 分析，評分為機械化初步評分，並非完整投資分析。
- **2026-12-30 資料更新（美股第二批）**：新增 44 家美股企業（含 ADR；CL 已於首批收錄），共 88 筆兩年度初步評分與 44 份財報文字盒；來源快照存於 `data/financials/us-batch2-2026-12-30-source.json`。ADR 財務數字以申報幣別列示，股價與市值以交易幣別列示；市帳率按整理時點匯率換算。
- **2026-12-30 資料更新（港股／日股／新加坡股）**：新增 42 檔（40 家企業 + 2 檔 ETF），共 80 筆兩年度初步評分與 42 份財報文字盒；來源快照存於 `data/financials/asia-2026-12-30-source.json`。港股以 4 位數代號 + `.HK` 顯示（如 09988→9988.HK、01810→1810.HK），日股為 `.T`，新加坡股為 `.SI`。ETF 僅列市場資料，不提供公司九大維度評分。
- **宏觀與市場歷史**：以 FRED、AkShare、Shiller 與 Yahoo Finance 整理 2010–2026 年資料；`macro_data` 新增 `category`（growth / inflation / rates / liquidity / credit / valuation / sentiment）。80 個指標組與 1,015 筆市場月線。部分序列較短（例如美國高收益債 OAS 僅 2023-12 起、Shiller 估值至 2024 年、中國北向資金至 2024-08），完整來源與限制見 [docs/macro-data-sources.md](docs/macro-data-sources.md)。
- **主要寬基指數估值**：S&P 500 與 CSI 300 有歷史 PE / PB（或 CAPE）與 10 年分位；香港、日本、新加坡與美國 NASDAQ 100 為 2026-12-30 最新快照。中國企業 ROE 以 CSI 300 隱含 ROE（PB/PE）呈現。
- **信用利差**：美國以 Baa 與高收益債 OAS 呈現；中國沒有可直接取得的 10 年以上高收益債利差，改以 CSI 300 股債利差作為股票風險溢價參考。
- **換手率與北向資金**：換手率以成交量相對 1 年平均作為代理；北向資金為月度淨買入與 3 個月滾動加總。
- **英語介面**：頁首與設定頁可切換繁體中文 / English；UI 標籤與錯誤訊息雙語化，香港與中國企業有英文顯示名稱。分析摘要與資料完整度明細已提供英文版本；財報文字盒與部分資料名稱仍保留原文；API 錯誤訊息的 `message` 仍為中文，前端依 `code` 轉為當前語言。
- **市場指數歷史**：SPX、HSI、IXIC、DJI、SSEC 的月線自 2010 年起，最新至 2026-11-30。
- **騰訊控股歷史資料**：2026-12-30 以使用者提供的完整十年 DOCX 報告更新 2016–2025 年財報與 Non-IFRS 數據；2025 年新增初步分析摘要（估值區間為機械式延伸）。2017–2020 年損益表採用完整十年總覽，資產負債表／現金流量表另以東方財富港股財務報表補齊；2017–2020 年盈利能力分數各 +1。舊的 2023/2024「年報（範例）」已移除；2024 年分析摘要與關鍵指標已按新報告更新，2023 年分析文字保留。2025 年資料完整度 95% 的缺口已在公司頁與 docs 明確列出；完整評分依據見 [docs/tencent-scoring.md](docs/tencent-scoring.md)。
- **全站歷史財務數據**：2026-12-30 為 163 家企業補入 2016–2025 年歷史評分與財報文字盒（含 28 檔港股與 15 檔日股）；美股／港股／A 股主要覆蓋 2016–2025，日股／新加坡股多為 2021–2025，部分公司因上市時間或來源限制較短。歷史評分為初步機械化評分，質性維度沿用最新評分；每家公司頁的「資料完整度明細」列出缺少年度與缺口。詳見 [docs/history-data-coverage.md](docs/history-data-coverage.md)。

## Roadmap

- [x] Stage 0：repo 結構、JSON Schema、資料表設計
- [x] Stage 1：FastAPI、SQLite、公開讀取 API（Admin 認證移至 Stage 3）
- [x] Stage 2：React 前端（首頁、企業、財報、市場宏觀、設定、雙語介面）
- [ ] Stage 3：Admin 登入、企業 / 財報 / 評分 CRUD、草稿審核、審計紀錄、匯入
- [ ] Stage 4：設定頁匯入預覽、清除紀錄（含快照）
- [ ] Stage 5：Python + LLM 分析流水線、排程
- [ ] Stage 6：端到端測試、部署

## 首次推送到 GitHub

先在 GitHub 建立空的 `value-lens` repo，然後：

```bash
git remote add origin git@github.com:<你的帳號>/value-lens.git
git branch -M main
git push -u origin main
```

（若使用 HTTPS，remote URL 改為 `https://github.com/<你的帳號>/value-lens.git`。）

## 參考文件

- [計劃書](docs/plan.md)
- [金融指標公式與演算法](docs/reference/fin-metric-algorithms.md)
- [分析 JSON Schema](schemas/analysis.schema.json)
- [財報關鍵數據來源](data/financials/README.md)
- [宏觀與市場歷史資料來源](docs/macro-data-sources.md)
- [騰訊控股初步評分](docs/tencent-scoring.md)
- [2016–2025 年歷史財務數據覆蓋](docs/history-data-coverage.md)
- [公司 References 連結](data/company-references-2026-12-30.json)
