# 財報關鍵數據來源

此目錄存放 2026-12-30 新增之 8 家企業財報摘要的原始整理檔（由使用者提供），以及對應的網站財報文字盒內容來源。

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

這些檔案是從使用者提供的報告摘要轉存／整理而來，並非完整年報或經審計財務報表。網站顯示的「財報文字盒」為關鍵數據摘錄，完整內容仍以公司原始公告為準。

## 美股年度資料（2026-12-30）

`us-2026-12-30-source.json` 是以 yfinance 從 Yahoo Finance 取得的年度財務資料與市場估值快照，涵蓋：
KO、LLY、MRNA、SNDK、CSCO、TXN、INTC、AMGN、CVX、CSX、SBUX、ASML、V、COST、PG、CL、DIS、MA、AMZN、AVGO、RTX、TSLA、SPCX、WMT、WM。

這份快照用於 `data/seed-us-2026-12-30.json` 的財報文字盒與初步評分。資料為整理時點的第三方彙整數據，非公司原始年報；實際數字仍應以 SEC 申報文件與公司公告為準。

## 美股年度資料第二批（2026-12-30）

`us-batch2-2026-12-30-source.json` 涵蓋第二批 44 家美股企業：
SHOP、DG、UNH、META、ADC、TM、CAT、SIEGY、DELL、PANW、AMD、WDC、ARM、PBR.A、ESLT、GILD、ABBV、LMT、NDK、ADP、IBKR、AWR、CME、BAESY、RHHBY、GE、NYT、TSM、CINF、IBM、MCD、QCOM、LOW、BAC、NVDA、NFLX、ORCL、BABA、FUTU、ADBE、UBER、AXP、NTDOY、GOOGL。

其中包含多檔 ADR 與非美國申報公司（如 TM、SIEGY、BAESY、RHHBY、TSM、BABA、FUTU、NTDOY、PBR.A、NDK 等）。來源 JSON 已記錄每檔實際抓取代號、申報幣別與整理時點匯率；`PBR.A` 使用 Yahoo 代號 `PBR-A`，`NDK` 使用東京證交所代號 `6779.T`。
