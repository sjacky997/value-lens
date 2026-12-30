# 宏觀與市場歷史資料來源

更新日期：2026-12-30

資料檔：

- `data/seed-macro-2026-12-30.json`：11,838 筆宏觀資料，91 個「指標 × 地區」組合（含 2026-12-30 新增的日本與新加坡歷史系列，存於 `seed-macro-jp-sg-history-2026-12-30.json`）。
- `data/seed-market-2026-12-30.json`：1,015 筆市場指數月線（SPX、HSI、IXIC、DJI、SSEC）。

大部分序列自 2010-01-01 起，至 2026-12-30。部分序列因原始資料限制而較短或較晚，詳見下方「期間與限制」。所有資料僅供研究參考，不構成投資建議。

## 美國

| 指標 | 來源 / 序列 |
| --- | --- |
| 實質 GDP 年增、名目 GDP 年增 | FRED `GDPC1`、`GDP`，以年增率計算 |
| 企業 ROE（含 4 季平均） | FRED `BOGZ1FL010000296Q`（非金融企業 ROE） |
| ISM 製造業 PMI | AkShare `macro_usa_ism_pmi_em` |
| CPI 年增、PPI 年增 | FRED `CPIAUCSL`、`PPIACO` |
| 10 年期、2 年期美債殖利率 | FRED `GS10`、`GS2` |
| 聯邦基金利率 | FRED `FEDFUNDS` |
| 實質 10 年期利率 | `GS10 − CPI 年增` |
| 10Y-2Y、10Y-3M 利差 | FRED `T10Y2Y`、`T10Y3M` |
| 10 年期期限溢價 | FRED `THREEFYTP10`（ACM term premium） |
| Baa 信用利差 | FRED `BAA10Y` |
| 高收益債 OAS | FRED `BAMLH0A0HYM2` |
| M1、M2 年增與剪刀差 | FRED `M1SL`、`M2SL`；剪刀差為 M1 年增 − M2 年增 |
| VIX 與 10 年歷史分位 | FRED `VIXCLS` |
| S&P 500 PE（TTM）、CAPE、股息率、股息率 − 10Y | Shiller `ie_data.xls`；PE = P/E，股息率 = D/P × 100 |
| S&P 500 PE / CAPE 10 年歷史分位 | 以 Shiller 月資料計算 120 個月滾動百分位 |
| SPY 成交量 / 1 年平均、成交量歷史分位 | Yahoo Finance `SPY` 日成交量，按月平均後計算 |
| 美元指數 DXY | Yahoo Finance `DX-Y.NYB` |
| S&P 500、NASDAQ 100 最新 PE / PB / 股息率 | Yahoo Finance `SPY`、`QQQ` |

## 中國

| 指標 | 來源 / 序列 |
| --- | --- |
| 實質 GDP 年增（累計）、名目 GDP 年增（累計） | AkShare `macro_china_gdp`；名目年增由累計絕對值計算 |
| 製造業 PMI | AkShare `macro_china_pmi` |
| CPI 年增、PPI 年增 | AkShare `macro_china_cpi`、`macro_china_ppi` |
| 10 年期、2 年期國債殖利率、10Y-2Y 利差 | AkShare `bond_zh_us_yield_em` |
| 實質 10 年期利率 | `中國 10Y − 中國 CPI 年增` |
| 1 年期、5 年期 LPR | AkShare `interest_rate_lpr_em` |
| 基準貸款利率 | AkShare `interest_rate_lpr_em` 的短期貸款利率 |
| 銀行間利率 | AkShare `interest_rate_interbank_em` |
| M1、M2 年增與剪刀差 | AkShare `macro_china_money_supply_em` |
| 北向資金月度淨買入、3 個月滾動淨買入 | AkShare `stock_hsgt_hist_em`，以日資料按月加總 |
| 50ETF QVIX | AkShare `index_option_50etf_qvix` |
| CSI 300 PE（TTM）、PB | AkShare `stock_index_pe_lg`、`stock_index_pb_lg` |
| CSI 300 PE / PB 10 年歷史分位 | 以 120 個月滾動百分位計算 |
| CSI 300 隱含 ROE | `PB / PE × 100`（指數層級，非全體工業企業） |
| CSI 300 股債利差 | AkShare `stock_ebs_lg`（近似盈利殖利率 − 10 年期國債殖利率） |
| CSI 300 股息率、股息率 − 10Y | AkShare `index_value_csindex`（最新快照） |
| CSI 300 成交量 / 1 年平均、成交量歷史分位 | AkShare `index_hist_csindex` 日成交量，按月平均後計算 |

## 香港

| 指標 | 來源 / 序列 |
| --- | --- |
| GDP 年增 | AkShare `macro_china_hk_gdp_yoy` |
| CPI 年增 | AkShare `macro_china_hk_cpi_yoy` |
| PPI 年增 | AkShare `macro_china_hk_ppi_yoy` |
| 3 個月 HIBOR | AkShare `interest_rate_hibor_js` |
| 最優惠利率（Prime Rate） | 既有種子資料（2026 年 3 個季度快照） |
| 恒生指數 PB / 股息率 | Yahoo Finance `2800.HK` |
| 香港寬基 PE / PB / 股息率 | Yahoo Finance `EWH`（MSCI Hong Kong） |

## 日本

| 指標 | 來源 / 序列 |
| --- | --- |
| CPI 年增、核心 CPI 年增 | AkShare `macro_japan_cpi_yoy`、`macro_japan_core_cpi_yoy`（2010–2026，月度） |
| 失業率 | AkShare `macro_japan_unemployment_rate`（2010–2026，月度） |
| BOJ 政策利率 | AkShare `macro_japan_bank_rate`（2010–2026，月度） |
| 領先指標 | AkShare `macro_japan_leading_indicator`（2010–2026，月度） |
| MSCI Japan 價格（EWJ）、日經 225 價格 | Yahoo Finance `EWJ`、`^N225`（2016–2026，月末） |
| Japan Equity Dividend Yield（EWJ） | Yahoo Finance `EWJ` 股息資料 / 月末價格，TTM（2016–2026） |
| 日經 225 P/E | Siblis Research：Nikkei 225 trailing P/E（2016–2026，年度／最新） |
| 日經 225 股息率 | Siblis Research：Dividend Yields by Country（2016–2026，年度／最新） |
| MSCI Japan PE、P/B | Yahoo Finance `EWJ`（2026-12-30 最新快照；長期歷史尚未取得） |

## 新加坡

| 指標 | 來源 / 序列 |
| --- | --- |
| GDP 年增、CPI 年增、失業率 | World Bank WDI `NY.GDP.MKTP.KD.ZG`、`FP.CPI.TOTL.ZG`、`SL.UEM.TOTL.ZS`（2010–2025，年度） |
| STI 價格 | Yahoo Finance `^STI`（2016–2026，月末） |
| STI 股息率 | Yahoo Finance `ES3.SI` 股息資料 / 月末價格，TTM（2016–2026） |
| STI PE | Yahoo Finance `ES3.SI`（2026-12-30 最新快照；長期歷史尚未取得） |
| 中國 CSI 300 最新股息率 | AkShare `index_value_csindex` |

## 市場指數月線

Yahoo Finance 月線，2010-01-01 至 2026-11-30：

- `^GSPC`（SPX）、`^HSI`（HSI）、`^IXIC`（IXIC）、`^DJI`（DJI）、`000001.SS`（SSEC）
- 每月取月末收盤；`change_pct` 為相對前一個月的漲跌幅。

## 衍生指標

- GDP、CPI、PPI、M1、M2 年增：由原始水準或指數計算。
- 實質利率：名目殖利率 − CPI 年增。
- 期限利差：長天期殖利率 − 短天期殖利率。
- M1-M2 剪刀差：M1 年增 − M2 年增。
- 企業 ROE 4 季平均：4 季移動平均。
- 股息率相對利率：股息率 − 10 年期國債殖利率。
- 10 年歷史分位：120 個月滾動百分位；初期因不足 120 個月而從缺。
- 成交量代理：月平均成交量 / 過去 12 個月平均成交量 × 100。
- 北向資金：日淨買入按月加總，並計算 3 個月滾動加總。

## 期間與限制

- Shiller S&P 500 PE 與股息率至 2024-06，CAPE 至 2024-09；2026-12-30 的 S&P 500 PE / 股息率為 SPY 最新快照。S&P 500 PE 歷史分位只到 2024-06。
- 美國高收益債 OAS 僅 2023-12 起；較長歷史請參考 Baa 信用利差（2010 起）。
- 中國 1Y / 5Y LPR 自 2019-08 起；基準貸款利率自 2010 起。
- 中國北向資金資料至 2024-08（其後上游停止公布日淨買入）。
- 香港 CPI 至 2022-04；香港 3M HIBOR 自 2017-03；香港最優惠利率僅有 2026 年 3 個季度快照。
- 中國 CSI 300 PE / PB 歷史分位自 2015-03 起；成交量歷史分位自 2015-11 起；50ETF QVIX 自 2015-02 起。
- 主要寬基指數的歷史 PE / PB 目前有 S&P 500、CSI 300 與日經 225 P/E；MSCI Japan PE / P/B 及新加坡 STI PE 仍為 2026-12-30 最新快照，長期歷史尚未取得。日本與新加坡的宏觀、價格與股息率已補上 2010–2026 年歷史。
- 日本 Equity Dividend Yield 採 EWJ TTM 股息 / 月末價格；2026-12 因 2025-12 的大額分派滾出 TTM，讀數降至 0.948%，屬 TTM 計算效果，不是資料錯誤。
- 中國 CSI 300 隱含 ROE 為指數層級（PB/PE），非全體企業 ROE；中國股債利差為股票風險溢價，不是信用利差。
- 中國與香港的「換手率」以成交量相對 1 年平均的代理指標呈現，並非交易所官方換手率。
- 公司財報與評分資料仍受原始來源限制（多數為 2–5 年），本次 10 年以上歷史資料主要用於宏觀與市場序列。

## 重現方式

```bash
cd backend
python -m app.seed --reset
```

`seed.py` 會載入 `data/seed.json` 與所有 `data/seed-*.json`。`macro_data` 的 `category` 欄位由 `schema.sql` 定義；舊資料庫會由 `db.init_db()` 自動補上欄位。若只想匯入最新資料，仍建議使用 `--reset` 以清除舊的 2026 年快照。
