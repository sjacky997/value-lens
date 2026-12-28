長期價值投資評估網站 — 方案二詳細計劃書

版本：v1.0
方案：靜態前端 + 輕量後端 / Headless 數據層
語言：繁體中文
狀態：計劃書（不含實作代碼）
1. 項目概述

1.1 目標

建立一個以「長期價值投資」為核心的企業評估網站，具備：

首頁 Dashboard 總覽企業評分
財報 TXT 偽代碼盒展示與複製
Python + LLM 分析流水線
/admin 管理入口與手動修正
每家企業獨立 Dashboard
市場與宏觀數據頁
右上角設定頁：JSON 匯出備份與清除紀錄
1.2 核心原則

展示與數據分離：前端只讀已發布數據，AI 與 Admin 透過 API 寫入。
草稿 / 發布分離：AI Agent 只能寫 draft，Admin 審核後才 published。
結構化契約：所有 LLM 輸出必須符合 JSON Schema。
唯一鍵去重：匯入時以唯一鍵 upsert，避免重複。
可審計：每次修改保留 before / after 與操作者。
/admin 不是安全邊界：真正保護靠登入與 API 權限。
1.3 範圍

企業數量：初期 10–50 家，可擴展至數百家
財報年份：每企業 5–10 年
用戶：個人為主，Admin 1 人，可擴展至少量協作者
2. 技術架構

2.1 整體架構

text
┌─────────────────────────────────────────────────────────┐
│                      前端 (SPA/SSR)                      │
│  React / Vue / Svelte + Vite 或 Astro                    │
│  - 首頁 Dashboard                                        │
│  - 企業 Dashboard                                        │
│  - 財報數據頁                                            │
│  - 市場宏觀頁                                            │
│  - /admin 管理頁                                         │
│  - 設定頁                                                │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTPS / JSON API
┌──────────────────────▼──────────────────────────────────┐
│                  輕量後端 API                            │
│  FastAPI (Python) 或 Cloudflare Workers / Supabase       │
│  - 認證 (Admin token / magic link)                       │
│  - 企業 / 財報 / 評分 / 宏觀 CRUD                        │
│  - 草稿審核 / 發布                                       │
│  - 匯出 / 匯入 / 清除                                    │
│  - 審計紀錄                                              │
└──────────────────────┬──────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        ▼              ▼              ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│  SQLite /    │ │ 物件儲存     │ │ 本地快取     │
│  Supabase    │ │ (TXT / MD)   │ │ localStorage │
│  Postgres    │ │ S3 / R2 /    │ │ (設定頁用)   │
│              │ │ repo         │ │              │
└──────────────┘ └──────────────┘ └──────────────┘
                       ▲
                       │ API 寫入 draft
┌──────────────────────┴──────────────────────────────────┐
│              Python + LLM 分析流水線                     │
│  1. 抽取財報 → 2. 轉 MD → 3. LLM 分析                    │
│  → 4. JSON Schema 校驗 → 5. AI Agent 呼叫 API             │
└─────────────────────────────────────────────────────────┘
2.2 技術選型建議

層	推薦	替代方案
前端框架	React + Vite	Vue / Svelte / Astro
樣式	Tailwind CSS	CSS Modules
圖表	Recharts / Chart.js	ECharts
後端	FastAPI (Python)	Cloudflare Workers / Supabase Edge Functions
資料庫	SQLite（初期）→ Postgres	Supabase 免費層
物件儲存	本地 repo / Cloudflare R2	S3
認證	Admin token + HttpOnly Cookie	Magic link / Supabase Auth
部署前端	Cloudflare Pages / Vercel	Netlify
部署後端	Fly.io / Railway / Render	Cloudflare Workers
Schema 校驗	Pydantic / JSON Schema	Zod
Python 抽取	pdfplumber / pandas / requests	—
2.3 為什麼選方案二

保留靜態網站的速度與低成本
有正式 API 讓 AI Agent 寫入
Admin 可真正手動修正
支援備份、去重、審計
未來可平滑升級方案三
3. 資料模型設計

3.1 實體關係

text
Company (企業)
  ├── FinancialReport (財報文字盒)
  ├── AnalysisDraft (LLM 分析草稿)
  ├── AnalysisPublished (已發布分析)
  ├── Score (評分)
  └── CompanyDashboard (企業 Dashboard 彙總)

MacroData (宏觀數據)
MarketData (市場數據)

AuditLog (審計紀錄)
ImportJob (匯入任務)
3.2 資料表定義

companies 企業主檔

欄位	類型	說明
id	UUID	主鍵
ticker	string	唯一，如 AAPL
name	string	企業名稱
market	string	市場，如 NASDAQ
sector	string	行業
currency	string	幣別
status	enum	active / archived
created_at	datetime	
updated_at	datetime	
唯一鍵：ticker

financial_reports 財報文字盒

欄位	類型	說明
id	UUID	主鍵
company_id	UUID	外鍵
fiscal_year	int	財年
period	enum	FY / Q1 / Q2 / Q3 / Q4
source	string	來源，如 10-K / 年報
content_txt	text	TXT 原文內容
content_hash	string	SHA-256，用於去重
file_path	string	物件儲存路徑
published	bool	是否已發布
created_at	datetime	
updated_at	datetime	
唯一鍵：company_id + fiscal_year + period + source + content_hash

analysis_drafts LLM 分析草稿

欄位	類型	說明
id	UUID	主鍵
company_id	UUID	外鍵
fiscal_year	int	
period	enum	
md_content	text	LLM 輸出 MD
structured_json	jsonb	結構化分析
schema_version	string	Schema 版本
status	enum	draft / pending_review / approved / rejected
created_by	string	ai_agent / admin
created_at	datetime	
reviewed_at	datetime	
reviewed_by	string	
唯一鍵：company_id + fiscal_year + period + schema_version + content_hash

scores 評分

欄位	類型	說明
id	UUID	主鍵
company_id	UUID	外鍵
fiscal_year	int	
period	enum	
profitability	float	0–100
growth	float	0–100
cashflow	float	0–100
balance_sheet	float	0–100
moat	float	0–100
management	float	0–100
valuation	float	0–100
transparency	float	0–100
risk	float	0–100
total_score	float	0–100
data_completeness	float	0–100
conclusion	enum	strong_buy / buy / hold / avoid
published	bool	
updated_at	datetime	
唯一鍵：company_id + fiscal_year + period

macro_data 宏觀數據

欄位	類型	說明
id	UUID	主鍵
indicator	string	如 CPI、利率、匯率
region	string	如 US、HK
value	float	
unit	string	
as_of_date	date	
source	string	
updated_at	datetime	
唯一鍵：indicator + region + as_of_date

market_data 市場數據

欄位	類型	說明
id	UUID	主鍵
symbol	string	如 SPX、HSI
name	string	
value	float	
change_pct	float	
as_of_date	date	
source	string	
updated_at	datetime	
唯一鍵：symbol + as_of_date

audit_logs 審計紀錄

欄位	類型	說明
id	UUID	主鍵
entity_type	string	company / report / score / macro
entity_id	UUID	
action	enum	create / update / delete / publish / clear
actor	string	admin / ai_agent
before_json	jsonb	修改前
after_json	jsonb	修改後
created_at	datetime	
import_jobs 匯入任務

欄位	類型	說明
id	UUID	主鍵
source	string	檔案名稱
status	enum	pending / success / failed
total_rows	int	
inserted	int	
updated	int	
skipped	int	
error_log	text	
created_at	datetime	
3.3 JSON Schema 範例（LLM 輸出契約）

json
{
  "schema_version": "1.0",
  "ticker": "AAPL",
  "fiscal_year": 2015,
  "period": "FY",
  "summary": "字串摘要",
  "scores": {
    "profitability": 85,
    "growth": 70,
    "cashflow": 90,
    "balance_sheet": 80,
    "moat": 88,
    "management": 82,
    "valuation": 65,
    "transparency": 90,
    "risk": 30,
    "total_score": 78,
    "data_completeness": 95
  },
  "conclusion": "buy",
  "key_metrics": {
    "revenue": 0,
    "net_income": 0,
    "free_cash_flow": 0,
    "roe": 0,
    "debt_to_equity": 0
  },
  "risks": ["字串"],
  "strengths": ["字串"],
  "valuation_range": {
    "low": 0,
    "mid": 0,
    "high": 0,
    "currency": "USD"
  },
  "llm_confidence": 0.85,
  "source_hash": "sha256..."
}
所有 LLM 輸出必須通過此 Schema 校驗，失敗則自動退回 rejected，不進入發布流程。
4. 頁面與路由設計

4.1 路由表

路由	頁面	權限	說明
/	首頁 Dashboard	公開	企業評分總覽
/company/:ticker	企業 Dashboard	公開	單企業財務健康
/company/:ticker/financials	財報數據頁	公開	TXT 偽代碼盒
/market	市場與宏觀頁	公開	市場數據 + 宏觀指標
/settings	設定頁	公開/Admin	匯出、清除
/admin	Admin 管理頁	Admin	手動修正
/admin/reports	財報管理	Admin	編輯 TXT
/admin/scores	評分管理	Admin	編輯評分
/admin/drafts	草稿審核	Admin	審核 AI 草稿
/admin/audit	審計紀錄	Admin	查看修改歷史
/admin/import	匯入 JSON	Admin	備份還原
4.2 首頁 Dashboard

區塊：

頂部摘要卡：企業總數、已發布分析數、平均總分、最後更新時間
企業評分表：可排序（總分、各維度）、搜尋、行業篩選
評分分佈圖：長條圖或雷達圖
Top / Bottom 企業：最高分與最低分
資料完整度警告：低於閾值的企業標示
最近更新：最新發布的分析
互動：

點擊企業列 → 進入 /company/:ticker
點擊分數 → 展開維度明細
4.3 企業 Dashboard

區塊：

企業標頭：名稱、ticker、市場、行業、狀態
總分卡：總分、結論、資料完整度
評分雷達圖：九大維度
年度趨勢圖：總分與關鍵指標逐年變化
財務健康摘要：盈利能力、現金流、負債、估值
LLM 分析摘要：MD 渲染
風險與優勢列表
估值區間
快速連結：查看財報 TXT、查看審計紀錄（Admin）
4.4 財報數據頁

區塊：

企業選擇器：下拉或搜尋
年份 / 期間選擇器
偽代碼盒：

深色背景
等寬字體
左上角顯示 AAPL_2015_FY.txt
右上角「複製」按鈕
可折疊 / 展開
顯示字數與 hash
MD 分析稿：可切換 TXT / MD
來源與版本資訊
互動：

複製按鈕使用 navigator.clipboard.writeText
複製成功顯示 toast
可選擇多份財報批量複製（進階）
4.5 市場與宏觀頁

區塊：

市場指數卡：SPX、HSI、NASDAQ 等
宏觀指標卡：利率、CPI、匯率、GDP
時間序列圖：可選指標
資料來源與更新時間
Admin 可編輯（若已登入）
4.6 設定頁

入口： 右上角齒輪圖示

區塊：

匯出備份

全量匯出 JSON
選擇性匯出（企業 / 財報 / 評分 / 宏觀）
下載檔名含時間戳：backup_2026-12-29T10-00-00.json
匯入備份（Admin）

上傳 JSON
預覽差異
確認 upsert
清除紀錄（Admin）

二次確認對話框
選項：清除前端快取 / 清除草稿 / 清除已發布數據
清除前自動建立快照
顯示清除結果
顯示偏好

主題（深色 / 淺色）
語言
關於

版本、Schema 版本、最後更新
4.7 Admin 管理頁

入口： /admin，需登入

功能：

企業管理：新增 / 編輯 / 封存
財報管理：編輯 TXT、重新計算 hash、發布 / 取消發布
評分管理：手動修正各維度分數、結論
草稿審核：

列表顯示 pending_review
點擊查看 diff（before / after）
批准 → 發布；拒絕 → 標記 rejected
審計紀錄：篩選、搜尋、匯出
匯入管理：查看 import_jobs、錯誤日誌
AI Agent 狀態：最近寫入、失敗記錄
5. API 設計

5.1 認證

Admin 登入：POST /api/auth/login，回傳 HttpOnly Cookie
所有寫入 API 需驗證 Admin token
AI Agent 使用獨立 API Key，只能寫 draft
5.2 端點列表

公開讀取

方法	路徑	說明
GET	/api/companies	企業列表（含最新評分）
GET	/api/companies/:ticker	企業詳情
GET	/api/companies/:ticker/scores	歷史評分
GET	/api/companies/:ticker/financials	財報列表
GET	/api/companies/:ticker/financials/:year/:period	單份財報 TXT
GET	/api/macro	宏觀數據
GET	/api/market	市場數據
GET	/api/dashboard/summary	首頁摘要
Admin 寫入

方法	路徑	說明
POST	/api/admin/companies	新增企業
PUT	/api/admin/companies/:id	編輯企業
POST	/api/admin/financials	新增財報 TXT
PUT	/api/admin/financials/:id	編輯財報 TXT
POST	/api/admin/scores	新增評分
PUT	/api/admin/scores/:id	編輯評分
POST	/api/admin/scores/:id/publish	發布評分
GET	/api/admin/drafts	草稿列表
GET	/api/admin/drafts/:id	草稿詳情
POST	/api/admin/drafts/:id/approve	批准草稿
POST	/api/admin/drafts/:id/reject	拒絕草稿
GET	/api/admin/audit	審計紀錄
POST	/api/admin/export	匯出 JSON
POST	/api/admin/import	匯入 JSON
POST	/api/admin/clear	清除紀錄
GET	/api/admin/import-jobs	匯入任務列表
AI Agent 專用

方法	路徑	說明
POST	/api/agent/drafts	寫入分析草稿
POST	/api/agent/financials	寫入財報 TXT（僅 draft）
GET	/api/agent/schema	取得當前 JSON Schema
5.3 錯誤處理

統一錯誤格式：{ "error": { "code": "", "message": "", "details": {} } }
HTTP 狀態碼：400 / 401 / 403 / 404 / 409 / 422 / 500
匯入衝突回傳 409 與差異明細
6. Python + LLM 分析流水線

6.1 流程圖

text
原始財報 (PDF / HTML / XBRL)
        │
        ▼
[1] Python 抽取腳本
    - pdfplumber / pandas / requests
    - 抽取重要財務數據
        │
        ▼
[2] 轉成 TXT 財報文字盒
    - 標準化格式
    - 計算 SHA-256
        │
        ▼
[3] 轉成 MD 分析稿
    - 結構化章節
    - 保留表格
        │
        ▼
[4] LLM 分析
    - Prompt 模板
    - 輸出 JSON Schema
        │
        ▼
[5] Schema 校驗
    - Pydantic / jsonschema
    - 失敗 → rejected
        │
        ▼
[6] AI Agent 呼叫 API
    - POST /api/agent/drafts
    - 寫入 draft 狀態
        │
        ▼
[7] Admin 審核
    - 查看 diff
    - 批准 / 拒絕
        │
        ▼
[8] 發布
    - 寫入 scores
    - 前端 Dashboard 更新
6.2 Python 抽取腳本職責

輸入：財報 PDF / HTML / 原始檔案
輸出：

{ticker}_{year}_{period}.txt 財報文字盒
{ticker}_{year}_{period}.md 分析稿
功能：

抽取資產負債表、損益表、現金流量表
標準化數字單位
計算關鍵比率（ROE、負債比、自由現金流）
計算 content_hash
6.3 LLM Prompt 設計要點

系統提示：角色為長期價值投資分析師
輸入：MD 分析稿 + 歷史評分 + 宏觀背景
輸出：嚴格 JSON Schema
要求：

每個分數附理由
標示不確定性
不得編造數據
若數據不足，降低 data_completeness
溫度：低（0.1–0.3）以保持穩定
6.4 AI Agent 職責

呼叫 LLM API
校驗 Schema
呼叫網站 API 寫入 draft
記錄執行日誌
失敗重試與告警
6.5 排程

每週或每月執行
可手動觸發
每次執行產生 import_jobs 紀錄
7. Admin 功能詳細設計

7.1 登入

帳號密碼或 magic link
Session 有效期 7 天
登出按鈕在右上角
7.2 手動修正流程

Admin 進入 /admin
選擇企業 → 選擇財報或評分
編輯欄位
儲存 → 寫入 audit_logs（before / after）
若編輯的是已發布數據，立即生效
若編輯的是草稿，需批准才發布
7.3 草稿審核流程

列表顯示 pending_review 草稿
點擊查看：

LLM 原始 MD
結構化 JSON
與上一版 diff
LLM confidence
操作：

批准 → 發布 → 更新 scores
拒絕 → 填寫原因 → 標記 rejected
編輯後批准 → 先手動修正再發布
7.4 匯入 JSON

上傳檔案
系統解析並預覽：

新增筆數
更新筆數
跳過筆數（重複）
衝突明細
確認後執行 upsert
產生 import_job 紀錄
7.5 清除紀錄

僅 Admin 可操作
二次確認 + 輸入「CLEAR」確認
選項：

清除前端 localStorage
清除草稿
清除已發布數據（危險）
清除前自動建立快照並提供下載
寫入 audit_log
8. 設定頁詳細設計

8.1 匯出 JSON

全量匯出：包含所有資料表
選擇性匯出：勾選企業 / 財報 / 評分 / 宏觀 / 市場
格式：
json
{
  "export_version": "1.0",
  "exported_at": "2026-12-29T10:00:00Z",
  "schema_version": "1.0",
  "companies": [],
  "financial_reports": [],
  "scores": [],
  "macro_data": [],
  "market_data": [],
  "audit_logs": []
}
8.2 匯入 JSON

僅 Admin
上傳後預覽差異
以唯一鍵 upsert
衝突處理：預設跳過，可選覆蓋
8.3 清除紀錄

見 7.5
8.4 顯示偏好

主題切換（深色 / 淺色）
語言（繁中 / 英文）
儲存於 localStorage
9. 安全設計

9.1 認證與授權

Admin 登入使用 HttpOnly + Secure Cookie
AI Agent 使用獨立 API Key，權限僅限 draft
所有寫入 API 驗證角色
/admin 路由前端守衛 + 後端 API 驗證雙重保護
9.2 資料保護

API 僅回傳已發布數據給公開端點
草稿僅 Admin 可見
匯出 JSON 不含敏感資訊（無密碼）
9.3 防誤操作

Schema 校驗
草稿 / 發布分離
審計紀錄
清除前快照
二次確認
9.4 防重複

唯一鍵 upsert
content_hash 去重
匯入預覽差異
9.5 速率限制

登入 API 限制嘗試次數
AI Agent API 限制每分鐘請求數
10. 目錄結構建議

text
project/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── CompanyDashboard.jsx
│   │   │   ├── Financials.jsx
│   │   │   ├── Market.jsx
│   │   │   ├── Settings.jsx
│   │   │   └── admin/
│   │   │       ├── AdminHome.jsx
│   │   │       ├── Reports.jsx
│   │   │       ├── Scores.jsx
│   │   │       ├── Drafts.jsx
│   │   │       ├── Audit.jsx
│   │   │       └── Import.jsx
│   │   ├── components/
│   │   │   ├── CodeBox.jsx
│   │   │   ├── ScoreRadar.jsx
│   │   │   ├── TrendChart.jsx
│   │   │   └── ...
│   │   ├── api/
│   │   └── utils/
│   └── package.json
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── routes/
│   │   │   ├── public.py
│   │   │   ├── admin.py
│   │   │   └── agent.py
│   │   ├── auth.py
│   │   ├── audit.py
│   │   └── db.py
│   └── requirements.txt
├── pipeline/
│   ├── extract.py
│   ├── to_md.py
│   ├── llm_analyze.py
│   ├── validate.py
│   └── agent_client.py
├── data/
│   ├── companies.json
│   ├── financials/
│   └── exports/
├── schemas/
│   └── analysis.schema.json
└── docs/
    └── plan.md
11. 實施階段與里程碑

階段 0：準備（1–2 天）

確定技術棧
建立 repo 與目錄結構
定義 JSON Schema
設計資料庫表
階段 1：後端基礎（3–4 天）

建立 FastAPI 專案
資料庫初始化
公開讀取 API
Admin 認證
審計紀錄機制
階段 2：前端基礎（3–4 天）

建立前端專案
路由與佈局
首頁 Dashboard
企業 Dashboard
財報數據頁（TXT 偽代碼盒）
市場宏觀頁
階段 3：Admin 功能（3–4 天）

/admin 登入與守衛
企業 / 財報 / 評分 CRUD
草稿審核
審計紀錄頁
匯入 JSON
階段 4：設定頁（2–3 天）

匯出 JSON
匯入預覽
清除紀錄（含快照）
顯示偏好
階段 5：Python + LLM 流水線（3–5 天）

抽取腳本
轉 MD
LLM 分析與 Schema 校驗
AI Agent 寫入 draft
排程與日誌
階段 6：測試與部署（2–3 天）

API 測試
前端測試
端到端流程測試
部署前端與後端
設定環境變數
階段 7：上線與迭代（持續）

匯入初始數據
收集使用回饋
調整評分模型
效能優化
總預估：3–4 週

12. 測試計劃

12.1 後端測試

API 單元測試（pytest）
認證測試
Schema 校驗測試
匯入去重測試
審計紀錄測試
12.2 前端測試

元件測試（Vitest）
路由測試
複製按鈕測試
設定頁匯出測試
12.3 端到端測試

完整流程：Python → LLM → API → Admin 審核 → 前端顯示
匯入重複數據 → 確認不重複
清除紀錄 → 確認快照存在
非 Admin 訪問 /admin → 被拒
12.4 資料驗證

所有評分 0–100
所有必要欄位存在
content_hash 一致
唯一鍵不重複
13. 部署計劃

13.1 環境

開發：本地
測試：預覽環境
生產：正式環境
13.2 前端部署

Cloudflare Pages / Vercel
環境變數：VITE_API_BASE_URL
13.3 後端部署

Fly.io / Railway / Render
環境變數：

DATABASE_URL
ADMIN_TOKEN_SECRET
AGENT_API_KEY
STORAGE_BUCKET
LLM_API_KEY（若後端直接呼叫）
13.4 資料庫

初期 SQLite（檔案備份）
後期 Postgres（Supabase / Neon）
13.5 物件儲存

初期：repo 內 data/financials/
後期：Cloudflare R2
13.6 備份

每日自動匯出 JSON 到物件儲存
每週手動下載備份
保留 30 天
14. 風險與應對

風險	影響	應對
LLM 輸出格式錯誤	數據污染	Schema 校驗 + 草稿分離
AI Agent 重複寫入	數據重複	唯一鍵 upsert + content_hash
Admin 誤刪數據	數據遺失	清除前快照 + 審計紀錄
/admin 被未授權訪問	安全風險	登入 + API 權限雙重保護
財報 TXT 過大	前端卡頓	分頁 / 折疊 / 虛擬滾動
匯入衝突	數據不一致	預覽差異 + 手動確認
LLM 成本過高	預算超支	快取 + 批次 + 低溫
評分模型主觀	參考性不足	顯示維度明細 + 不確定性
15. 未來擴展（方案三方向）

多用戶與角色權限（RBAC）
任務佇列（Celery / BullMQ）
版本控制與回滾
資料血緣（Data Lineage）
自動宏觀數據抓取
評分模型 A/B 測試
企業比較頁
投資組合追蹤
通知系統（評分變化告警）
16. 驗收標準

功能驗收

□ 首頁顯示所有企業評分，可排序與篩選
□ 每家企業有獨立 Dashboard
□ 財報 TXT 以偽代碼盒展示，可複製
□ /admin 需登入，可手動修正數據
□ AI Agent 只能寫 draft，Admin 審核後發布
□ 市場與宏觀頁顯示數據
□ 設定頁可匯出 JSON
□ 清除紀錄有二次確認與快照
□ 匯入重複數據不產生重複紀錄
□ 所有修改有審計紀錄
非功能驗收

□ 首頁載入 < 2 秒
□ API 回應 < 500ms
□ 通過 Schema 校驗
□ 行動裝置可用
□ 深色 / 淺色主題
17. 附錄

17.1 評分維度說明

維度	說明	權重建議
盈利能力	ROE、毛利率、淨利率	15%
增長質量	營收成長、自由現金流成長	15%
現金流	自由現金流、現金轉換率	15%
資產負債	負債比、流動比、利息覆蓋	10%
護城河	品牌、專利、網絡效應	15%
管理層	資本配置、透明度	10%
估值	PE、PB、DCF 區間	10%
財報透明度	揭露完整度、審計意見	5%
風險	行業風險、地緣風險、財務風險	5%
權重可由 Admin 在設定中調整，需記錄版本。
17.2 JSON Schema 版本管理

Schema 版本號：1.0
每次變更需遞增版本
舊版草稿標記 schema_version 以利遷移
17.3 唯一鍵總表

資料表	唯一鍵
companies	ticker
financial_reports	company_id + fiscal_year + period + source + content_hash
analysis_drafts	company_id + fiscal_year + period + schema_version + content_hash
scores	company_id + fiscal_year + period
macro_data	indicator + region + as_of_date
market_data	symbol + as_of_date
文件結束

本計劃書為方案二之詳細規劃，實際實作時可依需求調整欄位與優先級。建議先完成階段 0–2 的 MVP，驗證評分模型與資料流程後，再進行階段 3–5 的完整功能。