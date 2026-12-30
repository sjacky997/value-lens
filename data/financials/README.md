# 財報關鍵數據來源

此目錄存放 2026-12-30 新增之 8 家企業財報摘要的原始整理檔（由使用者提供），以及騰訊控股（0700.HK）2016–2025 年報告的整理檔，並作為網站財報文字盒的內容來源。

| 檔案 | 企業 | 期間 |
| --- | --- | --- |
| `2628.HK_2024_FY_source.md` | 中國人壽 | 2024 年度 |
| `1211.HK_2025_FY_source.txt` | 比亞迪股份 | 2025 年度 |
| `600598.SS_2025_FY_source.txt` | 北大荒 | 2025 年度 |
| `002223.SZ_2025_FY_source.txt` | 魚躍醫療 | 2025 年度 |
| `0016.HK_2024_FY_source.txt` | 新鴻基地產 | 2023/24 年度（截至 2024-06-30） |
| `0005.HK_2025_FY_source.md` | 匯豐控股 | 2025 年度 |
| `0576.HK_2025_FY_source.txt` | 浙江滬杭甬 | 2025 年度 |
| `0066.HK_2025_FY_source.txt` | 港鐵公司 | 2025 年度 |
| `0700.HK_2016-2025_source.md` | 騰訊控股 | 2016–2025 完整十年（第二版 DOCX） |
| `0700.HK_2017-2020_source.md` | 騰訊控股 | 2017–2020 年損益表（完整十年總覽）＋資產負債／現金流（東方財富） |
| `history-2016-2025-2026-12-30-source.json` | 全站 120 家企業 | 2016–2025 歷史財務數據（自動整理；各市場來源與缺口不同） |
| `new-hk-jp-2026-12-30-source.json` | 新增 28 檔港股與 15 檔日股 | 港股 2016–2025、日股 Yahoo Finance 可得年度 |
| `9633.HK_2021-2025_annual_reports_source.md` | 農夫山泉 | 2021–2025 年報來源摘要（PDF） |
| `9633.HK_2020_interim_source.md` | 農夫山泉 | 2020 年中期報告來源摘要（PDF） |
| `0388.HK_2016-2025_annual_reports_source.md` | 香港交易所 | 2016–2025 年報來源摘要（PDF） |
| `../company-references-2026-12-30.json` | 全站 166 個標的 | 每家公司財報頁 References 連結 |

這些檔案是從使用者提供的報告摘要轉存／整理而來，並非完整年報或經審計財務報表。網站顯示的「財報文字盒」為關鍵數據摘錄，完整內容仍以公司原始公告為準。

### 騰訊控股 2016–2025 年報告

`0700.HK_2016-2025_source.md` 由使用者提供的第二版完整十年 DOCX 報告整理，已轉為繁體中文；已包含 2016–2025 年損益表與 Non-IFRS 數據。對應的 `data/seed-tencent-2016-2025-2026-12-30.json` 新增 6 份財報文字盒（2016、2021、2022、2023、2024、2025）。舊的 2023/2024「年報（範例）」已移除；附件中的 2025 年 Q4 數據已納入 2025 年報告的附錄。同一 seed 檔另新增 6 筆初步評分（2016、2021–2025）與 2025 年初步分析摘要；完整評分依據見 [docs/tencent-scoring.md](../../docs/tencent-scoring.md)。
`0700.HK_2017-2020_source.md` 以完整十年總覽補入 2017–2020 年損益表與 Non-IFRS 數據，並以東方財富港股財務報表補齊資產負債表、現金流量表與部分明細（4 份財報文字盒、4 筆初步評分）；該等報表未包含 MAU、業務分部與費用明細，自由現金流定義與 2016/2024/2025 報告可能不同。

## 2016–2025 歷史財務數據（2026-12-30）

`history-2016-2025-2026-12-30-source.json` 是 120 家企業 2016–2025 年歷史財務數據的抓取結果（不含騰訊與 2 檔 ETF）。美股主要使用東方財富美股主要財務指標，港股使用東方財富港股三大報表，A 股使用新浪財經財務摘要，日股／新加坡股使用 Yahoo Finance。美股部分公司以 Yahoo Finance 備援；部分公司因上市較晚或來源限制，年度較短。

這份資料用於 `data/seed-zz-history-2016-2025-2026-12-30.json` 的歷史評分與財報文字盒。每家公司頁的「資料完整度明細」會顯示實際覆蓋年度與缺口；詳細說明見 [docs/history-data-coverage.md](../../docs/history-data-coverage.md)。

## 農夫山泉年報與 References（2026-12-30）

農夫山泉 2021–2025 年報與 2020 年中期報告 PDF 已整理為 `9633.HK_2021-2025_annual_reports_source.md` 與 `9633.HK_2020_interim_source.md`；2021–2025 年報取代原本的自動歷史報告，2020 年中期報告新增為 2020 Q2，2016–2020 年自動報告已移除。全站 166 個標的的財報頁 References 連結存於 `data/company-references-2026-12-30.json`（及 seed 檔），只包含該公司自身的財務資訊、投資者關係或官網。

## 新增港股與日股歷史數據（2026-12-30）

`new-hk-jp-2026-12-30-source.json` 是 28 檔港股與 15 檔日股的歷史財務數據抓取結果。港股以東方財富三大報表為主，領展 0823.HK 以 Yahoo Finance 備援；日股以 Yahoo Finance 為主。這份資料用於 `data/seed-zzz-new-hk-jp-2026-12-30.json`。實際覆蓋年度與缺口會顯示在公司頁的「資料完整度明細」。農夫山泉 2016–2020 年原本的自動報告已於 2026-12-30 移除，只保留 2020 Q2 中期與 2021–2025 年報。

## 美股年度資料（2026-12-30）

`us-2026-12-30-source.json` 是以 yfinance 從 Yahoo Finance 取得的年度財務資料與市場估值快照，涵蓋：
KO、LLY、MRNA、SNDK、CSCO、TXN、INTC、AMGN、CVX、CSX、SBUX、ASML、V、COST、PG、CL、DIS、MA、AMZN、AVGO、RTX、TSLA、SPCX、WMT、WM。

這份快照用於 `data/seed-us-2026-12-30.json` 的財報文字盒與初步評分。資料為整理時點的第三方彙整數據，非公司原始年報；實際數字仍應以 SEC 申報文件與公司公告為準。

## 美股年度資料第二批（2026-12-30）

`us-batch2-2026-12-30-source.json` 涵蓋第二批 44 家美股企業：
SHOP、DG、UNH、META、ADC、TM、CAT、SIEGY、DELL、PANW、AMD、WDC、ARM、PBR.A、ESLT、GILD、ABBV、LMT、NDK、ADP、IBKR、AWR、CME、BAESY、RHHBY、GE、NYT、TSM、CINF、IBM、MCD、QCOM、LOW、BAC、NVDA、NFLX、ORCL、BABA、FUTU、ADBE、UBER、AXP、NTDOY、GOOGL。

其中包含多檔 ADR 與非美國申報公司（如 TM、SIEGY、BAESY、RHHBY、TSM、BABA、FUTU、NTDOY、PBR.A、NDK 等）。來源 JSON 已記錄每檔實際抓取代號、申報幣別與整理時點匯率；`PBR.A` 使用 Yahoo 代號 `PBR-A`，`NDK` 使用東京證交所代號 `6779.T`。

## 亞洲年度資料（2026-12-30）

`asia-2026-12-30-source.json` 涵蓋港股、日股與新加坡股共 42 檔：
- 港股：9988.HK、1810.HK、0956.HK、3668.HK、0981.HK、3419.HK、6823.HK、0388.HK、1038.HK、0006.HK、2899.HK、1919.HK、0941.HK、0002.HK、0883.HK、1088.HK、0316.HK
- 日股：8058.T、4452.T、8053.T、9983.T、6324.T、6981.T、9101.T、8750.T、2854.T、4689.T、6301.T、8001.T、8002.T、8031.T
- 新加坡股：558.SI、O39.SI、S68.SI、D05.SI、S63.SI、U96.SI、K6S.SI、S19.SI、U11.SI、Z74.SI、D01.SI

其中 `3419.HK`（Global X 恒指成份股備兌認購期權主動型 ETF）與 `2854.T`（Global X Japan Tech Top 20 ETF）為 ETF，沒有傳統公司財務報表，因此只列市場資料、不提供公司九大維度評分。來源 JSON 已記錄實際抓取代號、申報幣別與整理時點匯率。
