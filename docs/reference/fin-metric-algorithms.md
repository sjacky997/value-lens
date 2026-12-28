# 金融指標計算服務 — 全部公式與演算法

- 匯出時間：2026-12-28T17:13:10.145Z
- 指標數：345
- 模型數：23

## 一、指標公式

### 70 大中城市新房價格指數 · 70-city new-home prices（macro-70-city-new-home-price）

- 分類：macro
- 公式：

```text
New home price change = (current_index / base_index - 1) * 100
```

- 輸入：
  - `current_index`：本期新房價格指數（number）
  - `base_index`：基期指數（number）

- 計算邏輯：以 70 大中城市當月新建商品住宅價格指數（current_index）除以基期指數（base_index），減一後乘以 100，得到相對基期的變動率；若 base_index 使用去年同月，結果即同比變動率。

- 邊界條件：基期不可為零；需注意城市層級與統計口徑。

### 70 大中城市二手房價格指數 · 70-city resale prices（macro-70-city-resale-price）

- 分類：macro
- 公式：

```text
Resale price change = (current_index / base_index - 1) * 100
```

- 輸入：
  - `current_index`：本期二手房價指數（number）
  - `base_index`：基期指數（number）

- 計算邏輯：以 70 大中城市當月二手房價格指數（current_index）除以基期指數（base_index），減一後乘以 100，得到相對基期的變動率；若 base_index 使用去年同月，結果即同比變動率。

- 邊界條件：基期不可為零；需注意城市與統計口徑。

### 平均時薪增速 · Average hourly earnings growth（macro-average-hourly-earnings）

- 分類：macro
- 公式：

```text
AHE growth = (current_earnings / prior_earnings - 1) * 100
```

- 輸入：
  - `current_earnings`：本期平均時薪（currency）
  - `prior_earnings`：上期平均時薪（currency）

- 計算邏輯：以本期時薪除以上期，減一後乘以 100。

- 邊界條件：上期時薪不可為零；需注意構成與季節性。

### 信用利差 · Corporate bond spread（macro-bond-spread）

- 分類：macro
- 公式：

```text
Bond spread = corporate_bond_yield - government_bond_yield
```

- 輸入：
  - `corporate_bond_yield`：企業債收益率（percent）
  - `government_bond_yield`：國債收益率（percent）

- 計算邏輯：以企業債收益率減國債收益率。

- 邊界條件：需使用同一期限與同一信用等級。

### 盈虧平衡通脹率 · Breakeven inflation（macro-breakeven-inflation）

- 分類：macro
- 公式：

```text
Breakeven = nominal_yield - real_yield
```

- 輸入：
  - `nominal_yield`：名義國債收益率（percent）
  - `real_yield`：實際收益率（percent）

- 計算邏輯：以名義收益率減實際收益率。

- 邊界條件：需使用同一期限與同一市場的收益率。

### 產能利用率 · Capacity utilisation（macro-capacity-utilization）

- 分類：macro
- 公式：

```text
Capacity util. = actual_output / potential_output * 100
```

- 輸入：
  - `actual_output`：實際產出（number）
  - `potential_output`：潛在產出（number）

- 計算邏輯：以實際產出除以潛在產出，再乘以 100。

- 邊界條件：潛在產出不可為零；需使用同一行業與期間口徑。

### 資本與金融帳戶差額 · Capital and financial account（macro-capital-financial-account）

- 分類：macro
- 公式：

```text
Capital account = direct_investment + portfolio_investment + other_investment
```

- 輸入：
  - `direct_investment`：直接投資（currency）
  - `portfolio_investment`：證券投資（currency）
  - `other_investment`：其他投資（currency）

- 計算邏輯：將三類投資相加。

- 邊界條件：需注意方向與估值效應；不同國家口徑可能不同。

### 中國波指 · China VIX（macro-china-vix）

- 分類：macro
- 公式：

```text
China VIX = china_vix
```

- 輸入：
  - `china_vix`：中國波指（number）

- 計算邏輯：直接使用中國波指。

- 邊界條件：需注意合約期限與流動性。

### 商品房銷售面積 · Commercial housing sales area（macro-commercial-housing-sales-area）

- 分類：macro
- 公式：

```text
Sales area = (current_area / prior_area - 1) * 100
```

- 輸入：
  - `current_area`：本期銷售面積（number）
  - `prior_area`：上期銷售面積（number）

- 計算邏輯：以本期面積除以上期，減一後乘以 100。

- 邊界條件：上期面積不可為零；需注意統計口徑與基期。

### 商品房銷售額 · Commercial housing sales value（macro-commercial-housing-sales-value）

- 分類：macro
- 公式：

```text
Sales value = (current_value / prior_value - 1) * 100
```

- 輸入：
  - `current_value`：本期銷售額（currency）
  - `prior_value`：上期銷售額（currency）

- 計算邏輯：以本期銷售額除以上期，減一後乘以 100。

- 邊界條件：上期銷售額不可為零；需注意價格與區域結構。

### 竣工面積 · Completions（macro-completions）

- 分類：macro
- 公式：

```text
Completions = completions_area
```

- 輸入：
  - `completions_area`：竣工面積（number）

- 計算邏輯：直接使用竣工面積。

- 邊界條件：需使用同一口徑與期間。

### 施工面積 · Construction area（macro-construction-area）

- 分類：macro
- 公式：

```text
Construction area = construction_area
```

- 輸入：
  - `construction_area`：施工面積（number）

- 計算邏輯：直接使用施工面積。

- 邊界條件：需使用同一口徑與期間。

### 消費者通脹預期 · Consumer inflation expectations（macro-consumer-inflation-expectations）

- 分類：macro
- 公式：

```text
Inflation expectations = expected_inflation
```

- 輸入：
  - `expected_inflation`：預期未來一年通脹率（percent）

- 計算邏輯：直接使用調查預期值。

- 邊界條件：調查口徑與期間需一致；預期可能偏離實際。

### 核心 CPI · Core CPI（macro-core-cpi）

- 分類：macro
- 公式：

```text
Core CPI = (current_index / base_index - 1) * 100
```

- 輸入：
  - `current_index`：本期核心 CPI（number）
  - `base_index`：基期指數（number）

- 計算邏輯：以本期核心 CPI 除以基期，減一後乘以 100。

- 邊界條件：基期不可為零；需使用同一籃子與季節調整。

### 核心 PPI · Core PPI（macro-core-ppi）

- 分類：macro
- 公式：

```text
Core PPI = (current_index / base_index - 1) * 100
```

- 輸入：
  - `current_index`：本期核心 PPI（number）
  - `base_index`：基期指數（number）

- 計算邏輯：以本期核心 PPI 除以基期，減一後乘以 100。

- 邊界條件：基期不可為零；需使用同一籃子。

### CPI · 居民消費價格指數（macro-cpi）

- 分類：macro
- 公式：

```text
CPI = ((current_index / base_index) - 1) * 100
```

- 輸入：
  - `current_index`：當期指數（number）
  - `base_index`：基期指數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：基期指數為零時不可計算；指數需使用相同的籃子、基期與編制口徑。

### CPI 分項 · CPI components（macro-cpi-components）

- 分類：macro
- 公式：

```text
CPI basket = food_weight / 100 * food_yoy + non_food_weight / 100 * non_food_yoy + services_weight / 100 * services_yoy
```

- 輸入：
  - `food_weight`：食品權重（percent）
  - `food_yoy`：食品同比（percent）
  - `non_food_weight`：非食品權重（percent）
  - `non_food_yoy`：非食品同比（percent）
  - `services_weight`：服務權重（percent）
  - `services_yoy`：服務同比（percent）

- 計算邏輯：以三類權重乘各自同比後加總。

- 邊界條件：權重合計應接近 100；需使用同一籃子口徑。

### 經常帳戶差額／GDP · Current account to GDP（macro-current-account-gdp）

- 分類：macro
- 公式：

```text
CA/GDP = current_account / gdp * 100
```

- 輸入：
  - `current_account`：經常帳戶差額（currency）
  - `gdp`：GDP（currency）

- 計算邏輯：以經常帳戶差額除以 GDP，再乘以 100。

- 邊界條件：GDP 不可為零；需區分貨物、服務與初次收入。

### 居民人均可支配收入 · Per capita disposable income（macro-disposable-income）

- 分類：macro
- 公式：

```text
DPI = disposable_income / population
```

- 輸入：
  - `disposable_income`：居民可支配收入總額（currency）
  - `population`：人口（number）

- 計算邏輯：以可支配收入總額除以人口。

- 邊界條件：人口不可為零；名義值需與 CPI 一起看實際增速。

### DR007 · 銀行間回購利率（macro-dr007）

- 分類：macro
- 公式：

```text
DR007 = dr007_rate
```

- 輸入：
  - `dr007_rate`：DR007 利率（percent）

- 計算邏輯：直接使用 DR007 加權利率。

- 邊界條件：需使用同一交易時段與口徑；不同日期不可直接比較。

### 美元指數 · US dollar index（macro-dxy）

- 分類：macro
- 公式：

```text
DXY = dxy
```

- 輸入：
  - `dxy`：美元指數（number）

- 計算邏輯：直接使用 DXY 指數。

- 邊界條件：需注意籃子構成與交易時段。

### 股權風險溢價 · Equity risk premium（macro-equity-risk-premium）

- 分類：macro
- 公式：

```text
ERP = earnings_yield - risk_free_rate
```

- 輸入：
  - `earnings_yield`：盈利收益率（percent）
  - `risk_free_rate`：無風險利率（percent）

- 計算邏輯：以盈利收益率減無風險利率。

- 邊界條件：需使用同一時點與同一盈利定義；虧損公司不可用。

### 超額準備金率 · Excess reserve ratio（macro-excess-reserve-ratio）

- 分類：macro
- 公式：

```text
Excess reserves = excess_reserves / deposits * 100
```

- 輸入：
  - `excess_reserves`：超額準備金（currency）
  - `deposits`：存款（currency）

- 計算邏輯：以超額準備金除以存款，再乘以 100。

- 邊界條件：存款不可為零；需使用同一機構口徑。

### 即期匯率 · Spot exchange rate（macro-exchange-rate）

- 分類：macro
- 公式：

```text
Exchange_rate = currency1 / currency2
```

- 輸入：
  - `currency1`：貨幣 1 金額（CNY）（currency）
  - `currency2`：貨幣 2 金額（USD）（currency）

- 計算邏輯：以同一時點的貨幣 1 金額除以貨幣 2 金額，得到即期匯率。

- 邊界條件：貨幣 2 金額不可為零；比較不同報價慣例時應確認是直接報價還是間接報價。

### 出口增速 · Export growth（macro-export-growth）

- 分類：macro
- 公式：

```text
Export growth = (current_exports / prior_exports - 1) * 100
```

- 輸入：
  - `current_exports`：本期出口（currency）
  - `prior_exports`：上期出口（currency）

- 計算邏輯：以本期出口除以上期，減一後乘以 100。

- 邊界條件：上期出口不可為零；需注意幣種與價格因素。

### 財政赤字率 · Fiscal deficit ratio（macro-fiscal-deficit-ratio）

- 分類：macro
- 公式：

```text
Deficit/GDP = fiscal_deficit / gdp * 100
```

- 輸入：
  - `fiscal_deficit`：財政赤字（currency）
  - `gdp`：GDP（currency）

- 計算邏輯：以財政赤字除以 GDP，再乘以 100。

- 邊界條件：GDP 不可為零；需區分廣義與狹義赤字。

### 財政支出增速 · Fiscal expenditure growth（macro-fiscal-expenditure-growth）

- 分類：macro
- 公式：

```text
Spending growth = (current_expenditure / prior_expenditure - 1) * 100
```

- 輸入：
  - `current_expenditure`：本期財政支出（currency）
  - `prior_expenditure`：上期財政支出（currency）

- 計算邏輯：以本期支出除以上期，減一後乘以 100。

- 邊界條件：上期支出不可為零；需使用同一預算口徑。

### 財政支出結構 · Fiscal expenditure structure（macro-fiscal-expenditure-structure）

- 分類：macro
- 公式：

```text
Spending mix = (infrastructure_expenditure + social_security_expenditure + transfer_payments) / total_expenditure * 100
```

- 輸入：
  - `infrastructure_expenditure`：基建支出（currency）
  - `social_security_expenditure`：社保支出（currency）
  - `transfer_payments`：轉移支付（currency）
  - `total_expenditure`：財政支出總額（currency）

- 計算邏輯：以三類支出相加，除以總支出，再乘以 100。

- 邊界條件：總支出不可為零；三項分類需與預算口徑一致。

### 財政收入增速 · Fiscal revenue growth（macro-fiscal-revenue-growth）

- 分類：macro
- 公式：

```text
Revenue growth = ((current_tax + current_non_tax) / (prior_tax + prior_non_tax) - 1) * 100
```

- 輸入：
  - `current_tax`：本期稅收（currency）
  - `current_non_tax`：本期非稅收入（currency）
  - `prior_tax`：上期稅收（currency）
  - `prior_non_tax`：上期非稅收入（currency）

- 計算邏輯：以本期總收入除以上期總收入，減一後乘以 100。

- 邊界條件：上期總收入不可為零；需區分稅收與非稅收入。

### 固定資產投資 · FAI（macro-fixed-asset-investment）

- 分類：macro
- 公式：

```text
FAI = manufacturing_investment + infrastructure_investment + real_estate_investment
```

- 輸入：
  - `manufacturing_investment`：製造業投資（currency）
  - `infrastructure_investment`：基建投資（currency）
  - `real_estate_investment`：房地產投資（currency）

- 計算邏輯：將三類投資相加。

- 邊界條件：三項需使用同一期間與同一統計口徑。

### 外匯儲備變動 · FX reserves change（macro-fx-reserves）

- 分類：macro
- 公式：

```text
FX reserves = reserves_current - reserves_prior
```

- 輸入：
  - `reserves_current`：本期外匯儲備（currency）
  - `reserves_prior`：上期外匯儲備（currency）

- 計算邏輯：以本期儲備減上期儲備。

- 邊界條件：需注意估值效應與匯率換算；儲備水平本身亦是重要變量。

### GDP · 國內生產總值（macro-gdp）

- 分類：macro
- 公式：

```text
GDP = final_consumption + gross_capital_formation + net_exports
```

- 輸入：
  - `final_consumption`：最終消費支出（currency）
  - `gross_capital_formation`：資本形成總額（currency）
  - `net_exports`：貨物和服務淨出口（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：淨出口可為負值；三項金額需使用同一幣種、同一期間與同一價格口徑。

### GDP 平減指數 · GDP deflator（macro-gdp-deflator）

- 分類：macro
- 公式：

```text
GDP deflator = (current_deflator / prior_deflator - 1) * 100
```

- 輸入：
  - `current_deflator`：本期平減指數（number）
  - `prior_deflator`：上期平減指數（number）

- 計算邏輯：以本期平減指數除以上期，減一後乘以 100。

- 邊界條件：上期平減指數不可為零；需使用同一基期。

### 國債與地方債淨融資 · Government bond net financing（macro-government-bond-net-financing）

- 分類：macro
- 公式：

```text
Net bond financing = treasury_net_financing + local_net_financing
```

- 輸入：
  - `treasury_net_financing`：國債淨融資（currency）
  - `local_net_financing`：地方債淨融資（currency）

- 計算邏輯：將國債與地方債淨融資相加。

- 邊界條件：需使用同一期間與同一口徑；需區分到期與再融資。

### 政府債務餘額／GDP · Government debt to GDP（macro-government-debt-gdp）

- 分類：macro
- 公式：

```text
Debt/GDP = (central_debt + local_debt) / gdp * 100
```

- 輸入：
  - `central_debt`：中央政府債務（currency）
  - `local_debt`：地方政府債務（currency）
  - `gdp`：GDP（currency）

- 計算邏輯：以中央與地方債務相加，除以 GDP，再乘以 100。

- 邊界條件：GDP 不可為零；需區分顯性與隱性債務。

### 進口增速 · Import growth（macro-import-growth）

- 分類：macro
- 公式：

```text
Import growth = (current_imports / prior_imports - 1) * 100
```

- 輸入：
  - `current_imports`：本期進口（currency）
  - `prior_imports`：上期進口（currency）

- 計算邏輯：以本期進口除以上期，減一後乘以 100。

- 邊界條件：上期進口不可為零；需注意幣種與商品價格。

### 進口價格指數 · Import price index（macro-import-price-index）

- 分類：macro
- 公式：

```text
Import prices = (current_index / base_index - 1) * 100
```

- 輸入：
  - `current_index`：本期進口價格指數（number）
  - `base_index`：基期指數（number）

- 計算邏輯：以本期指數除以基期，減一後乘以 100。

- 邊界條件：基期不可為零；需注意匯率與商品籃子。

### 企業庫存 · Industrial finished goods inventory（macro-industrial-inventory）

- 分類：macro
- 公式：

```text
Industrial inventory = (current_inventory / prior_inventory - 1) * 100
```

- 輸入：
  - `current_inventory`：本期存貨（currency）
  - `prior_inventory`：上期存貨（currency）

- 計算邏輯：以本期存貨除以上期，減一後乘以 100。

- 邊界條件：上期存貨不可為零；需使用同一價格與季節調整口徑。

### 工業增加值 · Industrial production（macro-industrial-production）

- 分類：macro
- 公式：

```text
IP = (current_output / prior_output - 1) * 100
```

- 輸入：
  - `current_output`：本期產出（number）
  - `prior_output`：上期產出（number）

- 計算邏輯：以本期產出除以上期產出，減一後乘以 100。

- 邊界條件：上期產出不可為零；需使用同一季節調整口徑。

### 初請失業金人數（當週） · Initial jobless claims（macro-initial-claims）

- 分類：macro
- 公式：

```text
Initial claims = initial_claims
```

- 輸入：
  - `initial_claims`：初請失業金人數（number）

- 計算邏輯：直接使用當週初請人數。

- 邊界條件：需注意季節調整與颶風等一次性因素。

### 職位空缺數 · JOLTS job openings（macro-jolts）

- 分類：macro
- 公式：

```text
JOLTS = job_openings
```

- 輸入：
  - `job_openings`：職位空缺（number）

- 計算邏輯：直接使用職位空缺數。

- 邊界條件：需使用同一調查與季節調整口徑。

### 勞動參與率 · Labour force participation rate（macro-labor-force-participation）

- 分類：macro
- 公式：

```text
Participation = labor_force / working_age_population * 100
```

- 輸入：
  - `labor_force`：勞動力（number）
  - `working_age_population`：勞動年齡人口（number）

- 計算邏輯：以勞動力除以勞動年齡人口，再乘以 100。

- 邊界條件：勞動年齡人口不可為零；需使用同一口徑。

### 信貸結構 · Loan structure（macro-loan-structure）

- 分類：macro
- 公式：

```text
Loan structure = corporate_medium_long_loans / (corporate_medium_long_loans + household_medium_long_loans) * 100
```

- 輸入：
  - `corporate_medium_long_loans`：企業中長期貸款（currency）
  - `household_medium_long_loans`：居民中長期貸款（currency）

- 計算邏輯：以企業中長期貸款除以兩者之和，再乘以 100。

- 邊界條件：兩者之和不可為零；需使用同一期間。

### LPR · 貸款市場報價利率（macro-lpr）

- 分類：macro
- 公式：

```text
LPR = lpr_rate
```

- 輸入：
  - `lpr_rate`：LPR 利率（percent）

- 計算邏輯：直接使用 LPR 報價。

- 邊界條件：需區分 1 年期與 5 年期以上；需使用同一期限。

### M0 增速 · M0 growth（macro-m0-growth）

- 分類：macro
- 公式：

```text
M0 growth = (current_m0 / prior_m0 - 1) * 100
```

- 輸入：
  - `current_m0`：本期 M0（currency）
  - `prior_m0`：上期 M0（currency）

- 計算邏輯：以本期 M0 除以上期，減一後乘以 100。

- 邊界條件：上期 M0 不可為零；需使用同一時點與口徑。

### M1 增速 · M1 growth（macro-m1-growth）

- 分類：macro
- 公式：

```text
M1 growth = (current_m1 / prior_m1 - 1) * 100
```

- 輸入：
  - `current_m1`：本期 M1（currency）
  - `prior_m1`：上期 M1（currency）

- 計算邏輯：以本期 M1 除以上期，減一後乘以 100。

- 邊界條件：上期 M1 不可為零；需使用同一口徑。

### M1-M2 · 剪刀差（macro-m1-m2-scissors）

- 分類：macro
- 公式：

```text
M1-M2 = m1_growth - m2_growth
```

- 輸入：
  - `m1_growth`：M1 同比增速（percent）
  - `m2_growth`：M2 同比增速（percent）

- 計算邏輯：以 M1 同比增速減去 M2 同比增速，得到兩個增速之間的百分點差距。

- 邊界條件：增速需使用同一統計口徑與同一期間；差值為負不代表貨幣供應收縮，只表示 M1 增速低於 M2。

### M2 增速 · M2 growth（macro-m2-growth）

- 分類：macro
- 公式：

```text
M2 growth = (current_m2 / prior_m2 - 1) * 100
```

- 輸入：
  - `current_m2`：本期 M2（currency）
  - `prior_m2`：上期 M2（currency）

- 計算邏輯：以本期 M2 除以上期，減一後乘以 100。

- 邊界條件：上期 M2 不可為零；需使用同一口徑。

### 居民房貸利率（加權平均） · Weighted mortgage rate（macro-mortgage-rate）

- 分類：macro
- 公式：

```text
Mortgage rate = weighted_mortgage_rate
```

- 輸入：
  - `weighted_mortgage_rate`：加權平均房貸利率（percent）

- 計算邏輯：直接使用加權平均房貸利率。

- 邊界條件：需區分首套與二套、公積金與商業貸款。

### 同業存單利率 · NCD rate（macro-ncd）

- 分類：macro
- 公式：

```text
NCD = ncd_rate
```

- 輸入：
  - `ncd_rate`：同業存單利率（percent）

- 計算邏輯：直接使用同業存單利率。

- 邊界條件：需區分期限與評級；需使用同一時點。

### 新開工面積 · New starts（macro-new-starts）

- 分類：macro
- 公式：

```text
New starts = new_starts_area
```

- 輸入：
  - `new_starts_area`：新開工面積（number）

- 計算邏輯：直接使用新開工面積。

- 邊界條件：需使用同一口徑與期間。

### 非農就業人數（美國） · Nonfarm payrolls（macro-nonfarm-payrolls）

- 分類：macro
- 公式：

```text
NFP = payroll_change
```

- 輸入：
  - `payroll_change`：非農就業變動（number）

- 計算邏輯：直接使用月度非農就業變動。

- 邊界條件：單位通常為千人；需注意修訂值與基準調整。

### 央行公開市場操作淨投放 · OMO net injection（macro-omo-net-injection）

- 分類：macro
- 公式：

```text
OMO net = omo_injection - omo_maturity
```

- 輸入：
  - `omo_injection`：公開市場操作投放（currency）
  - `omo_maturity`：公開市場操作到期（currency）

- 計算邏輯：以投放減到期。

- 邊界條件：需使用同一日期與同一工具範圍。

### PMI · 採購經理指數（macro-pmi）

- 分類：macro
- 公式：

```text
PMI = new_orders * 0.3 + production * 0.25 + employment * 0.2 + supplier_deliveries * 0.15 + inventories * 0.1
```

- 輸入：
  - `new_orders`：新訂單指數（number）
  - `production`：生產指數（number）
  - `employment`：就業指數（number）
  - `supplier_deliveries`：供應商配送時間指數（number）
  - `inventories`：存貨指數（number）

- 計算邏輯：按權重將五個分項指數加權求和：新訂單 30%、生產 25%、就業 20%、供應商配送時間 15%、存貨 10%。

- 邊界條件：分項指數通常介於 0 與 100；輸入需為同一調查期間與同一統計口徑。

### 實際政策利率 · Real policy rate（macro-policy-rate）

- 分類：macro
- 公式：

```text
Real policy rate = policy_rate - inflation_rate
```

- 輸入：
  - `policy_rate`：名義政策利率（percent）
  - `inflation_rate`：通脹率（percent）

- 計算邏輯：以名義政策利率減去通脹率，得到實際政策利率；兩項均以百分點輸入。

- 邊界條件：名義利率與通脹率需採用同一期間；負實際利率代表名義利率低於通脹率。

### PPI · 工業生產者出廠價格指數（macro-ppi）

- 分類：macro
- 公式：

```text
PPI = ((current_index / base_index) - 1) * 100
```

- 輸入：
  - `current_index`：當期指數（number）
  - `base_index`：基期指數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：基期指數為零時不可計算；需區分同比與環比，並注意出廠價格與採購價格的差異。

### PPI-CPI 剪刀差 · PPI-CPI scissors（macro-ppi-cpi-scissors）

- 分類：macro
- 公式：

```text
PPI-CPI = ppi_yoy - cpi_yoy
```

- 輸入：
  - `ppi_yoy`：PPI 同比（percent）
  - `cpi_yoy`：CPI 同比（percent）

- 計算邏輯：以 PPI 同比減 CPI 同比。

- 邊界條件：兩項需使用同一期間與同一對比口徑。

### 房價收入比 · Price-to-income ratio（macro-price-to-income）

- 分類：macro
- 公式：

```text
Price/income = average_home_price / annual_household_income
```

- 輸入：
  - `average_home_price`：平均房價（currency）
  - `annual_household_income`：家庭年收入（currency）

- 計算邏輯：以平均房價除以家庭年收入。

- 邊界條件：家庭年收入不可為零；需使用同一城市與同一時期。

### R007 · 銀行間回購利率（macro-r007）

- 分類：macro
- 公式：

```text
R007 = r007_rate
```

- 輸入：
  - `r007_rate`：R007 利率（percent）

- 計算邏輯：直接使用 R007 加權利率。

- 邊界條件：需使用同一交易時段與口徑。

### 房地產廣義庫存 · Broad inventory（macro-real-estate-inventory-broad）

- 分類：macro
- 公式：

```text
Broad inventory = broad_inventory_months
```

- 輸入：
  - `broad_inventory_months`：廣義庫存去化月數（number）

- 計算邏輯：直接使用去化月數。

- 邊界條件：需使用同一城市口徑與統計期間。

### 房地產狹義庫存 · Narrow inventory（macro-real-estate-inventory-narrow）

- 分類：macro
- 公式：

```text
Narrow inventory = narrow_inventory_months
```

- 輸入：
  - `narrow_inventory_months`：狹義庫存去化月數（number）

- 計算邏輯：直接使用去化月數。

- 邊界條件：需使用同一城市口徑與統計期間。

### 房地產開發投資增速 · Real estate investment growth（macro-real-estate-investment-growth）

- 分類：macro
- 公式：

```text
Property investment = (current_investment / prior_investment - 1) * 100
```

- 輸入：
  - `current_investment`：本期房地產投資（currency）
  - `prior_investment`：上期房地產投資（currency）

- 計算邏輯：以本期投資除以上期，減一後乘以 100。

- 邊界條件：上期投資不可為零；需注意土地購置與建安投資口徑。

### 實際利率 · Real interest rate（macro-real-interest-rate）

- 分類：macro
- 公式：

```text
Real rate = nominal_yield - expected_inflation
```

- 輸入：
  - `nominal_yield`：名義利率（percent）
  - `expected_inflation`：通脹預期（percent）

- 計算邏輯：以名義利率減通脹預期。

- 邊界條件：需使用同一期限與同一通脹預期口徑。

### 租金回報率 · Rental yield（macro-rental-yield）

- 分類：macro
- 公式：

```text
Rental yield = annual_rent / home_price * 100
```

- 輸入：
  - `annual_rent`：年租金（currency）
  - `home_price`：房價（currency）

- 計算邏輯：以年租金除以房價，再乘以 100。

- 邊界條件：房價不可為零；需使用同一城市與同一時期。

### 社會消費品零售總額 · Retail sales（macro-retail-sales）

- 分類：macro
- 公式：

```text
Retail sales = (current_sales / prior_sales - 1) * 100
```

- 輸入：
  - `current_sales`：本期零售額（currency）
  - `prior_sales`：上期零售額（currency）

- 計算邏輯：以本期零售額除以上期，減一後乘以 100。

- 邊界條件：上期零售額不可為零；需注意價格因素與口徑調整。

### 社會融資規模 · Total social financing（macro-social-financing）

- 分類：macro
- 公式：

```text
TSF = new_rmb_loans + new_fc_loans + direct_financing + other_financing
```

- 輸入：
  - `new_rmb_loans`：新增人民幣貸款（currency）
  - `new_fc_loans`：新增外幣貸款（currency）
  - `direct_financing`：直接融資（currency）
  - `other_financing`：其他融資（currency）

- 計算邏輯：將四類融資相加。

- 邊界條件：四項需使用同一期間與同一口徑；需注意地方債置換影響。

### 專項債發行進度 · Special bond issuance progress（macro-special-bond-progress）

- 分類：macro
- 公式：

```text
Special bond progress = issued_special_bonds / annual_quota * 100
```

- 輸入：
  - `issued_special_bonds`：已發行專項債（currency）
  - `annual_quota`：年度額度（currency）

- 計算邏輯：以已發行專項債除以年度額度，再乘以 100。

- 邊界條件：年度額度不可為零；需區分發行與實際使用。

### 調查失業率 · Surveyed unemployment rate（macro-surveyed-unemployment）

- 分類：macro
- 公式：

```text
Unemployment = unemployed / labor_force * 100
```

- 輸入：
  - `unemployed`：失業人數（number）
  - `labor_force`：勞動力（number）

- 計算邏輯：以失業人數除以勞動力，再乘以 100。

- 邊界條件：勞動力不可為零；需使用同一調查口徑。

### 10Y-2Y 期限利差 · 10Y-2Y term spread（macro-term-spread-10y-2y）

- 分類：macro
- 公式：

```text
10Y-2Y = ten_year_yield - two_year_yield
```

- 輸入：
  - `ten_year_yield`：10 年期收益率（percent）
  - `two_year_yield`：2 年期收益率（percent）

- 計算邏輯：以 10 年期收益率減 2 年期收益率。

- 邊界條件：需使用同一國家與同一時點。

### 10Y-3M 期限利差 · 10Y-3M term spread（macro-term-spread-10y-3m）

- 分類：macro
- 公式：

```text
10Y-3M = ten_year_yield - three_month_yield
```

- 輸入：
  - `ten_year_yield`：10 年期收益率（percent）
  - `three_month_yield`：3 個月收益率（percent）

- 計算邏輯：以 10 年期收益率減 3 個月收益率。

- 邊界條件：需使用同一國家與同一時點。

### 貿易差額 · Trade balance（macro-trade-balance）

- 分類：macro
- 公式：

```text
Trade balance = exports - imports
```

- 輸入：
  - `exports`：出口（currency）
  - `imports`：進口（currency）

- 計算邏輯：以出口減進口。

- 邊界條件：需使用同一幣種與海關口徑；需注意轉口貿易。

### 國債收益率 · 10Y-1Y 期限利差（macro-treasury-yield）

- 分類：macro
- 公式：

```text
10Y-1Y = yield_10y - yield_1y
```

- 輸入：
  - `yield_10y`：10 年期國債收益率（percent）
  - `yield_1y`：1 年期國債收益率（percent）

- 計算邏輯：以 10 年期收益率減去 1 年期收益率，得到期限利差（百分點）。

- 邊界條件：兩項收益率需為同一市場、同一時點；負值代表收益率曲線倒掛。

### 城鎮新增就業 · Urban new jobs（macro-urban-new-jobs）

- 分類：macro
- 公式：

```text
Urban jobs = new_jobs
```

- 輸入：
  - `new_jobs`：城鎮新增就業（number）

- 計算邏輯：直接使用年度城鎮新增就業。

- 邊界條件：單位通常為萬人；需注意年度目標與累計進度。

### 中美 10 年期利差 · China-US 10-year yield spread（macro-us-china-10y-spread）

- 分類：macro
- 公式：

```text
US-China 10Y = china_10y - us_10y
```

- 輸入：
  - `china_10y`：中國 10 年期收益率（percent）
  - `us_10y`：美國 10 年期收益率（percent）

- 計算邏輯：以中國 10 年期收益率減美國 10 年期收益率。

- 邊界條件：需使用同一期限與同一時點；需注意稅收與流動性溢價。

### VIX · 市場隱含波動率（macro-vix）

- 分類：macro
- 公式：

```text
VIX = vix
```

- 輸入：
  - `vix`：VIX 指數（number）

- 計算邏輯：直接使用 VIX 指數。

- 邊界條件：需注意隱含波動率不等於實際波動。

### 應計利潤比率 · Accruals ratio（general-accruals-ratio）

- 分類：general
- 公式：

```text
Accruals ratio = (net_income - operating_cash_flow) / total_assets * 100
```

- 輸入：
  - `net_income`：淨利潤（currency）
  - `operating_cash_flow`：經營現金流（currency）
  - `total_assets`：總資產（currency）

- 計算邏輯：以淨利潤減經營現金流，除以總資產，再乘以 100。

- 邊界條件：總資產不可為零；需使用同一期間。

### 扣非每股收益 · Adjusted EPS（general-adjusted-eps）

- 分類：general
- 公式：

```text
Adjusted EPS = adjusted_net_income / weighted_average_shares
```

- 輸入：
  - `adjusted_net_income`：扣非淨利潤（currency）
  - `weighted_average_shares`：加權平均股數（number）

- 計算邏輯：以扣非淨利潤除以加權平均股數。

- 邊界條件：加權股數不可為零；扣非口徑需一致。

### Altman Z-Score · 財務困境風險（general-altman-z-score）

- 分類：general
- 公式：

```text
Z-Score = 1.2 * working_capital / total_assets + 1.4 * retained_earnings / total_assets + 3.3 * ebit / total_assets + 0.6 * market_cap / total_liabilities + 1.0 * sales / total_assets
```

- 輸入：
  - `working_capital`：營運資金（currency）
  - `retained_earnings`：留存收益（currency）
  - `ebit`：息稅前利潤（currency）
  - `total_assets`：總資產（currency）
  - `market_cap`：股權市值（currency）
  - `total_liabilities`：總負債（currency）
  - `sales`：營業收入（currency）

- 計算邏輯：先分別計算五個比率，再以 1.2、1.4、3.3、0.6 與 1.0 的權重加總。

- 邊界條件：總資產與總負債不可為零；金融企業與非製造業的模型適用性不同，另有私營企業與新興市場版本。

### 總資產周轉率 · Asset turnover（general-asset-turnover）

- 分類：general
- 公式：

```text
Asset turnover = revenue / average_total_assets
```

- 輸入：
  - `revenue`：營業收入（currency）
  - `average_total_assets`：平均總資產（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：平均總資產不可為零；季節性明顯的企業宜使用同期平均餘額。

### 資產周轉率變動 · ATO change（general-asset-turnover-change）

- 分類：general
- 公式：

```text
ATO change = asset_turnover_current - asset_turnover_prior
```

- 輸入：
  - `asset_turnover_current`：本期資產周轉率（times）
  - `asset_turnover_prior`：上期資產周轉率（times）

- 計算邏輯：以本期資產周轉率減上期值。

- 邊界條件：兩期口徑需一致；正值代表改善。

### 基本每股收益 · Basic EPS（general-basic-eps）

- 分類：general
- 公式：

```text
Basic EPS = net_income_attributable / weighted_average_shares
```

- 輸入：
  - `net_income_attributable`：歸母淨利潤（currency）
  - `weighted_average_shares`：加權平均普通股數（number）

- 計算邏輯：以歸母淨利潤除以加權平均普通股數。

- 邊界條件：加權股數不可為零；需使用同一期間。

### Beneish M-Score · 盈利操縱風險（general-beneish-m-score）

- 分類：general
- 公式：

```text
M-Score = -4.84 + 0.92 * dsri + 0.528 * gmi + 0.404 * aqi + 0.892 * sgi + 0.115 * depi - 0.172 * sgai + 4.679 * tata - 0.327 * lvgi
```

- 輸入：
  - `dsri`：應收帳款天數指數（DSRI）（number）
  - `gmi`：毛利率指數（GMI）（number）
  - `aqi`：資產質量指數（AQI）（number）
  - `sgi`：銷售增長指數（SGI）（number）
  - `depi`：折舊指數（DEPI）（number）
  - `sgai`：銷售及行政費用指數（SGAI）（number）
  - `tata`：總應計項目佔總資產比率（TATA）（number）
  - `lvgi`：槓桿指數（LVGI）（number）

- 計算邏輯：將八個指數代入原始模型係數；M 值越高，操縱風險越高。

- 邊界條件：指數需使用相同公司、相同會計期間與相近口徑；模型不是操縱的證明，且不適用於所有行業。

### 每股淨資產 · BPS（general-book-value-per-share）

- 分類：general
- 公式：

```text
BPS = equity_attributable / total_shares
```

- 輸入：
  - `equity_attributable`：歸母股東權益（currency）
  - `total_shares`：總股數（number）

- 計算邏輯：以歸母股東權益除以總股數。

- 邊界條件：總股數不可為零；需使用同一時點。

### 資本支出／折舊攤銷 · Capex/D&A（general-capex-to-depreciation）

- 分類：general
- 公式：

```text
Capex/D&A = capital_expenditure / depreciation_amortization
```

- 輸入：
  - `capital_expenditure`：資本支出（currency）
  - `depreciation_amortization`：折舊與攤銷（currency）

- 計算邏輯：以資本支出除以折舊攤銷。

- 邊界條件：折舊攤銷不可為零；需區分擴張與維持性支出。

### 現金流動負債比率 · CCR（general-cash-flow-current-liabilities）

- 分類：general
- 公式：

```text
CCR = operating_cash_flow / current_liabilities
```

- 輸入：
  - `operating_cash_flow`：經營現金流（currency）
  - `current_liabilities`：流動負債（currency）

- 計算邏輯：以經營現金流除以流動負債。

- 邊界條件：流動負債不可為零；經營現金流可為負。

### 經營現金流／總債務 · CFO/Total debt（general-cash-flow-total-debt）

- 分類：general
- 公式：

```text
CFO/Total debt = operating_cash_flow / total_debt
```

- 輸入：
  - `operating_cash_flow`：經營現金流（currency）
  - `total_debt`：總債務（currency）

- 計算邏輯：以經營現金流除以總債務。

- 邊界條件：總債務不可為零；經營現金流可為負。

### 現金流波動率 · Cash flow volatility（general-cash-flow-volatility）

- 分類：general
- 公式：

```text
Cash flow volatility = cash_flow_standard_deviation / average_cash_flow
```

- 輸入：
  - `cash_flow_standard_deviation`：經營現金流標準差（currency）
  - `average_cash_flow`：平均經營現金流（currency）

- 計算邏輯：以經營現金流標準差除以平均經營現金流。

- 邊界條件：平均經營現金流不可為零或負值；需使用同一多年窗口。

### 現金比率 · Cash ratio（general-cash-ratio）

- 分類：general
- 公式：

```text
Cash ratio = cash_and_equivalents / current_liabilities
```

- 輸入：
  - `cash_and_equivalents`：現金及等價物（currency）
  - `current_liabilities`：流動負債（currency）

- 計算邏輯：以現金及等價物除以流動負債。

- 邊界條件：流動負債不可為零；現金定義需包含受限現金與否。

### 流動資產周轉率 · Current asset turnover（general-current-assets-turnover）

- 分類：general
- 公式：

```text
Current asset turnover = revenue / average_current_assets
```

- 輸入：
  - `revenue`：營業收入（currency）
  - `average_current_assets`：平均流動資產（currency）

- 計算邏輯：以營業收入除以平均流動資產。

- 邊界條件：平均流動資產不可為零；需使用同一期間。

### 流動比率 · Current ratio（general-current-ratio）

- 分類：general
- 公式：

```text
Current ratio = current_assets / current_liabilities
```

- 輸入：
  - `current_assets`：流動資產（currency）
  - `current_liabilities`：流動負債（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：流動負債不可為零；比率高不一定代表效率高，仍需觀察存貨與應收款質量。

### Days Inventory · 存貨周轉天數（general-days-inventory）

- 分類：general
- 公式：

```text
Days inventory = average_inventory / cogs * period_days
```

- 輸入：
  - `average_inventory`：平均存貨（currency）
  - `cogs`：營業成本（COGS）（currency）
  - `period_days`：期間天數（number）

- 計算邏輯：平均存貨 ÷ 營業成本 × 期間天數。

- 邊界條件：營業成本不可為零；期間天數需與財務數據覆蓋期間一致。

### 應收賬款周轉天數 · DSO（general-days-sales-outstanding）

- 分類：general
- 公式：

```text
DSO = average_receivables / revenue * 360
```

- 輸入：
  - `average_receivables`：平均應收賬款（currency）
  - `revenue`：營業收入（currency）

- 計算邏輯：以平均應收賬款除以營業收入，再乘以 360。

- 邊界條件：營業收入不可為零；年度天數可按 365 調整。

### 資產負債率 · Debt-to-asset ratio（general-debt-to-asset）

- 分類：general
- 公式：

```text
Debt/assets = total_liabilities / total_assets * 100
```

- 輸入：
  - `total_liabilities`：總負債（currency）
  - `total_assets`：總資產（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：總資產不可為零；金融企業與一般企業的負債結構差異較大。

### 產權比率 · Debt-to-equity（general-debt-to-equity）

- 分類：general
- 公式：

```text
DTE = total_liabilities / equity
```

- 輸入：
  - `total_liabilities`：總負債（currency）
  - `equity`：歸母股東權益（currency）

- 計算邏輯：以總負債除以歸母股東權益。

- 邊界條件：股東權益不可為零或負值；負權益時比率失去比較意義。

### 稀釋每股收益 · Diluted EPS（general-diluted-eps）

- 分類：general
- 公式：

```text
Diluted EPS = diluted_net_income / diluted_shares
```

- 輸入：
  - `diluted_net_income`：稀釋後淨利潤（currency）
  - `diluted_shares`：稀釋後股數（number）

- 計算邏輯：以稀釋後淨利潤除以稀釋後股數。

- 邊界條件：稀釋後股數不可為零；需使用同一期間。

### 股利保障倍數 · Dividend coverage（general-dividend-coverage）

- 分類：general
- 公式：

```text
Dividend coverage = net_income / dividends_paid
```

- 輸入：
  - `net_income`：淨利潤（currency）
  - `dividends_paid`：現金股利總額（currency）

- 計算邏輯：以淨利潤除以現金股利總額。

- 邊界條件：股利不可為零；虧損公司需改看現金流與負債。

### 股利支付率 · Payout ratio（general-dividend-payout-ratio）

- 分類：general
- 公式：

```text
Payout ratio = dividends_paid / net_income * 100
```

- 輸入：
  - `dividends_paid`：現金股利總額（currency）
  - `net_income`：淨利潤（currency）

- 計算邏輯：以現金股利總額除以淨利潤，再乘以 100。

- 邊界條件：淨利潤不可為零；虧損公司派息需另看現金流。

### 每股股利 · DPS（general-dividend-per-share）

- 分類：general
- 公式：

```text
DPS = dividends_paid / total_shares
```

- 輸入：
  - `dividends_paid`：現金股利總額（currency）
  - `total_shares`：總股數（number）

- 計算邏輯：以現金股利總額除以總股數。

- 邊界條件：總股數不可為零；需注意特別股息。

### 自由現金流／淨利潤 · FCF/NP（general-fcf-to-net-income）

- 分類：general
- 公式：

```text
FCF/NP = free_cash_flow / net_income
```

- 輸入：
  - `free_cash_flow`：自由現金流（currency）
  - `net_income`：淨利潤（currency）

- 計算邏輯：以自由現金流除以淨利潤。

- 邊界條件：淨利潤不可為零；高資本開支會壓低比率。

### 固定資產周轉率 · Fixed asset turnover（general-fixed-assets-turnover）

- 分類：general
- 公式：

```text
Fixed asset turnover = revenue / average_fixed_assets
```

- 輸入：
  - `revenue`：營業收入（currency）
  - `average_fixed_assets`：平均固定資產（currency）

- 計算邏輯：以營業收入除以平均固定資產。

- 邊界條件：平均固定資產不可為零；需使用同一期間。

### 自由現金流 · Free cash flow（general-free-cashflow）

- 分類：general
- 公式：

```text
FCF = operating_cashflow - capital_expenditure
```

- 輸入：
  - `operating_cashflow`：經營活動現金流（currency）
  - `capital_expenditure`：資本開支（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：資本開支可高於經營現金流，此時結果為負；需區分維持性與擴張性資本開支。

### 公司治理因子 · Governance factor（general-governance-factor）

- 分類：general
- 公式：

```text
Governance factor = (float_score + compensation_score + ownership_score + penalty_score + incentive_score) / 5
```

- 輸入：
  - `float_score`：流通股占比分數（number）
  - `compensation_score`：薪酬激勵分數（number）
  - `ownership_score`：管理層持股分數（number）
  - `penalty_score`：合規處罰分數（number）
  - `incentive_score`：股權激勵分數（number）

- 計算邏輯：五項子分數相加後除以 5。

- 邊界條件：子分數需先方向調整（處罰分數越高越好）；各項建議使用同一期間。

### 毛利率 · Gross profit margin（general-gross-margin）

- 分類：general
- 公式：

```text
GPM = (revenue - cogs) / revenue * 100
```

- 輸入：
  - `revenue`：營業收入（currency）
  - `cogs`：營業成本（COGS）（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：營業收入不可為零；不同公司對 COGS 的歸類可能不同，比較前需調整口徑。

### 業績增速加速度 · Growth acceleration（general-growth-acceleration）

- 分類：general
- 公式：

```text
Growth acceleration = current_growth - prior_growth
```

- 輸入：
  - `current_growth`：本期增速（percent）
  - `prior_growth`：上期增速（percent）

- 計算邏輯：以本期增速減上期增速。

- 邊界條件：增速口徑需一致；負值代表趨緩。

### 有息負債率 · Interest-bearing debt ratio（general-interest-bearing-debt-ratio）

- 分類：general
- 公式：

```text
Interest-bearing debt ratio = interest_bearing_debt / total_assets * 100
```

- 輸入：
  - `interest_bearing_debt`：有息債務（currency）
  - `total_assets`：總資產（currency）

- 計算邏輯：以有息債務除以總資產，再乘以 100。

- 邊界條件：總資產不可為零；需確認租賃與可轉債是否計入。

### 利息保障倍數 · Interest coverage（general-interest-coverage）

- 分類：general
- 公式：

```text
Interest coverage = ebit / interest_expense
```

- 輸入：
  - `ebit`：息稅前利潤（currency）
  - `interest_expense`：利息費用（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：利息費用不可為零；若利息費用由資本化項目轉入，需注意可比性。

### 存貨周轉率 · Inventory turnover（general-inventory-turnover）

- 分類：general
- 公式：

```text
Inventory turnover = cogs / average_inventory
```

- 輸入：
  - `cogs`：營業成本（COGS）（currency）
  - `average_inventory`：平均存貨（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：平均存貨不可為零；不同存貨計價方法會影響可比性。

### 存貨周轉率變動 · INVTD（general-inventory-turnover-change）

- 分類：general
- 公式：

```text
INVTD = inventory_turnover_current - inventory_turnover_prior
```

- 輸入：
  - `inventory_turnover_current`：本期存貨周轉率（times）
  - `inventory_turnover_prior`：上期存貨周轉率（times）

- 計算邏輯：以本期存貨周轉率減上期值。

- 邊界條件：兩期口徑需一致；正值代表改善。

### 淨利率 · Net profit margin（general-net-margin）

- 分類：general
- 公式：

```text
NPM = net_income / revenue * 100
```

- 輸入：
  - `net_income`：淨利潤（currency）
  - `revenue`：營業收入（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：營業收入不可為零；一次性收益或稅務項目可能令比率波動。

### 淨營業周期 · Net operating cycle（general-net-operating-cycle）

- 分類：general
- 公式：

```text
Net operating cycle = inventory_days + receivables_days - payables_days
```

- 輸入：
  - `inventory_days`：存貨周轉天數（number）
  - `receivables_days`：應收周轉天數（number）
  - `payables_days`：應付周轉天數（number）

- 計算邏輯：以存貨天數加應收天數，再減應付天數。

- 邊界條件：三項需使用同一期間與同一營業收入基礎。

### 淨利潤增長率 · Net profit growth（general-net-profit-growth）

- 分類：general
- 公式：

```text
Net profit growth = (current_net_profit - prior_net_profit) / prior_net_profit * 100
```

- 輸入：
  - `current_net_profit`：本期淨利潤（currency）
  - `prior_net_profit`：上期淨利潤（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：上期淨利潤不可為零；若上期為負，增長率的解讀需特別謹慎。

### 每股經營現金流 · OCF/share（general-ocf-per-share）

- 分類：general
- 公式：

```text
OCF/share = operating_cash_flow / total_shares
```

- 輸入：
  - `operating_cash_flow`：經營現金流（currency）
  - `total_shares`：總股數（number）

- 計算邏輯：以經營現金流除以總股數。

- 邊界條件：總股數不可為零。

### 經營現金流／淨利潤 · OCF/NP（general-ocf-to-net-income）

- 分類：general
- 公式：

```text
OCF/NP = operating_cash_flow / net_income
```

- 輸入：
  - `operating_cash_flow`：經營現金流（currency）
  - `net_income`：淨利潤（currency）

- 計算邏輯：以經營現金流除以淨利潤。

- 邊界條件：淨利潤不可為零；虧損公司比率失去一般比較意義。

### 經營現金流／營業收入 · OCF/Revenue（general-ocf-to-revenue）

- 分類：general
- 公式：

```text
OCF/Revenue = operating_cash_flow / revenue * 100
```

- 輸入：
  - `operating_cash_flow`：經營現金流（currency）
  - `revenue`：營業收入（currency）

- 計算邏輯：以經營現金流除以營業收入，再乘以 100。

- 邊界條件：營業收入不可為零；經營現金流可為負。

### Ohlson O-Score · 破產風險（general-ohlson-o-score）

- 分類：general
- 公式：

```text
Ohlson O-Score = -1.32 - 0.407 * log10(total_assets / gnp_price_index) + 6.03 * total_liabilities / total_assets - 1.43 * working_capital / total_assets + 0.0757 * current_liabilities / current_assets - 2.37 * net_income / total_assets - 1.83 * funds_from_operations / total_liabilities + 0.285 * loss_dummy - 1.72 * default_dummy - 0.521 * change_in_net_income
```

- 輸入：
  - `total_assets`：總資產（currency）
  - `gnp_price_index`：GNP 物價指數（number）
  - `total_liabilities`：總負債（currency）
  - `working_capital`：營運資金（currency）
  - `current_liabilities`：流動負債（currency）
  - `current_assets`：流動資產（currency）
  - `net_income`：淨利潤（currency）
  - `funds_from_operations`：經營資金（currency）
  - `loss_dummy`：虧損標記（0／1）（number）
  - `default_dummy`：違約標記（0／1）（number）
  - `change_in_net_income`：淨利潤變動（currency）

- 計算邏輯：將資產規模、槓桿、流動性、盈利、經營資金、虧損、違約與盈利變動代入原始模型。

- 邊界條件：總資產、GNP 指數、總負債與流動資產不可為零；dummy 只可用 0 或 1；模型以 logit 表示，數值越高風險越高。

### 經營活動現金流 · Operating cash flow（general-operating-cashflow）

- 分類：general
- 公式：

```text
CFO = net_income + depreciation_amortization - working_capital_change
```

- 輸入：
  - `net_income`：淨利潤（currency）
  - `depreciation_amortization`：折舊與攤銷（currency）
  - `working_capital_change`：營運資金增加額（currency）

- 計算邏輯：淨利潤 + 折舊與攤銷 − 營運資金增加額；營運資金增加會佔用現金，因此以減項處理。

- 邊界條件：營運資金增加額可為負值（表示釋放現金）；此為間接法估算，需與現金流量表核對。

### 營業周期 · Operating cycle（general-operating-cycle）

- 分類：general
- 公式：

```text
Operating cycle = inventory_days + receivables_days
```

- 輸入：
  - `inventory_days`：存貨周轉天數（number）
  - `receivables_days`：應收周轉天數（number）

- 計算邏輯：以存貨周轉天數加應收周轉天數。

- 邊界條件：兩項需使用同一期間與同一營業收入基礎。

### 營業利潤增速 · Operating profit growth（general-operating-profit-growth）

- 分類：general
- 公式：

```text
Operating profit growth = (operating_profit_current / operating_profit_prior - 1) * 100
```

- 輸入：
  - `operating_profit_current`：本期營業利潤（currency）
  - `operating_profit_prior`：上期營業利潤（currency）

- 計算邏輯：以本期營業利潤除以上期，減一後乘以 100。

- 邊界條件：上期營業利潤不可為零；負值基期會使增速方向失真。

### 速動比率 · Quick ratio（general-quick-ratio）

- 分類：general
- 公式：

```text
Quick ratio = (current_assets - inventory - prepayments) / current_liabilities
```

- 輸入：
  - `current_assets`：流動資產（currency）
  - `inventory`：存貨（currency）
  - `prepayments`：預付款（currency）
  - `current_liabilities`：流動負債（currency）

- 計算邏輯：以流動資產減存貨與預付款，再除以流動負債。

- 邊界條件：流動負債不可為零；不同會計準則對預付款分類可能不同。

### 應收賬款周轉率 · Receivables turnover（general-receivables-turnover）

- 分類：general
- 公式：

```text
Receivables turnover = revenue / average_receivables
```

- 輸入：
  - `revenue`：營業收入（currency）
  - `average_receivables`：平均應收賬款（currency）

- 計算邏輯：以營業收入除以平均應收賬款。

- 邊界條件：平均應收賬款不可為零；需使用同一期間。

### 應收周轉率變動 · RATD（general-receivables-turnover-change）

- 分類：general
- 公式：

```text
RATD = receivables_turnover_current - receivables_turnover_prior
```

- 輸入：
  - `receivables_turnover_current`：本期應收周轉率（times）
  - `receivables_turnover_prior`：上期應收周轉率（times）

- 計算邏輯：以本期應收周轉率減上期值。

- 邊界條件：兩期口徑需一致；正值代表改善。

### 營業收入增長率 · Revenue growth（general-revenue-growth）

- 分類：general
- 公式：

```text
Revenue growth = (current_revenue - prior_revenue) / prior_revenue * 100
```

- 輸入：
  - `current_revenue`：本期營業收入（currency）
  - `prior_revenue`：上期營業收入（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：上期收入不可為零；併購、匯率與會計政策變動會影響可比性。

### 每股營業收入 · Revenue per share（general-revenue-per-share）

- 分類：general
- 公式：

```text
Revenue/share = revenue / total_shares
```

- 輸入：
  - `revenue`：營業收入（currency）
  - `total_shares`：總股數（number）

- 計算邏輯：以營業收入除以總股數。

- 邊界條件：總股數不可為零。

### ROA · 總資產收益率（general-roa）

- 分類：general
- 公式：

```text
ROA = net_income / average_total_assets * 100
```

- 輸入：
  - `net_income`：淨利潤（currency）
  - `average_total_assets`：平均總資產（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：平均總資產不可為零；資本密集型企業與輕資產企業的比率不宜直接比較。

### ROE · 淨資產收益率（general-roe）

- 分類：general
- 公式：

```text
ROE = net_income / average_equity * 100
```

- 輸入：
  - `net_income`：淨利潤（currency）
  - `average_equity`：平均股東權益（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：平均股東權益不可為零；若權益為負，比率會失去一般比較意義。

### ROE 增速 · ROE growth（general-roe-growth）

- 分類：general
- 公式：

```text
ROE growth = (roe_current / roe_prior - 1) * 100
```

- 輸入：
  - `roe_current`：本期 ROE（percent）
  - `roe_prior`：上期 ROE（percent）

- 計算邏輯：以本期 ROE 除以上期 ROE，減一後乘以 100。

- 邊界條件：上期 ROE 不可為零或負值；負值基期會使增速失真。

### ROIC · 投入資本回報率（general-roic）

- 分類：general
- 公式：

```text
ROIC = ebit * (1 - tax_rate / 100) / invested_capital * 100
```

- 輸入：
  - `ebit`：息稅前利潤（currency）
  - `tax_rate`：有效稅率（percent）
  - `invested_capital`：投入資本（currency）

- 計算邏輯：先以 EBIT 乘以（1 − 稅率）得到稅後經營利潤，再除以投入資本並乘以 100。

- 邊界條件：投入資本不可為零；稅率通常以 0% 至 100% 表示。

### 單季營收增速 · Single-quarter revenue growth（general-single-quarter-revenue-growth）

- 分類：general
- 公式：

```text
Single-quarter revenue growth = (revenue_current_quarter / revenue_prior_year_quarter - 1) * 100
```

- 輸入：
  - `revenue_current_quarter`：本期單季營收（currency）
  - `revenue_prior_year_quarter`：去年同季營收（currency）

- 計算邏輯：以本期單季營收除以去年同季，減一後乘以 100。

- 邊界條件：去年同季營收不可為零；需注意季節性。

### 永續增長率 · Sustainable growth rate（general-sustainable-growth）

- 分類：general
- 公式：

```text
SGR = roe * retention_ratio / 100
```

- 輸入：
  - `roe`：股東權益回報率（percent）
  - `retention_ratio`：利潤留存比率（percent）

- 計算邏輯：以 ROE 乘以留存比率；留存比率以百分點輸入時需除以 100。

- 邊界條件：ROE 與留存比率需使用同一期間；留存比率為負或高於 100% 時需另行解讀。

### 總資產增速 · Total assets growth（general-total-assets-growth）

- 分類：general
- 公式：

```text
Total assets growth = (total_assets_current / total_assets_prior - 1) * 100
```

- 輸入：
  - `total_assets_current`：本期總資產（currency）
  - `total_assets_prior`：上期總資產（currency）

- 計算邏輯：以本期總資產除以上期，減一後乘以 100。

- 邊界條件：上期總資產不可為零。

### 總負債／EBITDA · Debt/EBITDA（general-total-debt-ebitda）

- 分類：general
- 公式：

```text
Debt/EBITDA = total_debt / ebitda
```

- 輸入：
  - `total_debt`：總債務（currency）
  - `ebitda`：EBITDA（currency）

- 計算邏輯：以總債務除以 EBITDA。

- 邊界條件：EBITDA 不可為零或負值；高負債與負 EBITDA 時不適用。

### 能繁母豬存欄量 · Breeding sow inventory（sector-agriculture-breeding-sow-inventory）

- 分類：sector
- 公式：

```text
Breeding sows = sow_inventory
```

- 輸入：
  - `sow_inventory`：能繁母豬存欄量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 完全成本 · Full expense per kilogram（sector-agriculture-full-expense-per-kg）

- 分類：sector
- 公式：

```text
Full expense/kg = (feed_expense + labor_expense + depreciation + finance_expense) / output_kg
```

- 輸入：
  - `feed_expense`：飼料支出（currency）
  - `labor_expense`：人工支出（currency）
  - `depreciation`：折舊（currency）
  - `finance_expense`：財務費用（currency）
  - `output_kg`：出欄重量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 豬糧比價 · Hog-corn ratio（sector-agriculture-hog-corn-ratio）

- 分類：sector
- 公式：

```text
Hog-corn ratio = hog_price / corn_price
```

- 輸入：
  - `hog_price`：生豬價格（currency）
  - `corn_price`：玉米價格（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 自繁自養頭均盈利 · Profit per head（sector-agriculture-per-head-profit）

- 分類：sector
- 公式：

```text
Profit/head = (hog_price - full_expense_per_kg) * slaughter_weight
```

- 輸入：
  - `hog_price`：出欄均價（currency）
  - `full_expense_per_kg`：完全成本（currency）
  - `slaughter_weight`：出欄體重（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 出欄均價 · Slaughter price（sector-agriculture-slaughter-price）

- 分類：sector
- 公式：

```text
Slaughter price = slaughter_price
```

- 輸入：
  - `slaughter_price`：出欄均價（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 出欄體重 · Slaughter weight（sector-agriculture-slaughter-weight）

- 分類：sector
- 公式：

```text
Slaughter weight = slaughter_weight
```

- 輸入：
  - `slaughter_weight`：出欄體重（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 經銷商庫存係數 · Dealer inventory coefficient（sector-automotive-dealer-inventory）

- 分類：sector
- 公式：

```text
Dealer inventory = dealer_inventory / monthly_sales
```

- 輸入：
  - `dealer_inventory`：經銷商庫存（number）
  - `monthly_sales`：月銷量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 金融滲透率 · Finance penetration（sector-automotive-finance-penetration）

- 分類：sector
- 公式：

```text
Finance penetration = financed_sales / total_sales * 100
```

- 輸入：
  - `financed_sales`：金融滲透銷量（number）
  - `total_sales`：總銷量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 庫存預警指數 · Inventory warning index（sector-automotive-inventory-warning）

- 分類：sector
- 公式：

```text
Inventory warning = inventory_warning_index
```

- 輸入：
  - `inventory_warning_index`：庫存預警指數（percent）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 單車毛利 · Per-vehicle gross profit（sector-automotive-per-vehicle-gross-profit）

- 分類：sector
- 公式：

```text
Gross profit/vehicle = (revenue - operating_expense) / vehicles_sold
```

- 輸入：
  - `revenue`：營業收入（currency）
  - `operating_expense`：營業成本（currency）
  - `vehicles_sold`：銷量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 單車淨利 · Per-vehicle net profit（sector-automotive-per-vehicle-net-profit）

- 分類：sector
- 公式：

```text
Net profit/vehicle = net_profit / vehicles_sold
```

- 輸入：
  - `net_profit`：淨利潤（currency）
  - `vehicles_sold`：銷量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 置換率 · Replacement rate（sector-automotive-replacement-rate）

- 分類：sector
- 公式：

```text
Replacement rate = replacement_buyers / total_buyers * 100
```

- 輸入：
  - `replacement_buyers`：置換購車人數（number）
  - `total_buyers`：總購車人數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 終端折扣率 · Terminal discount rate（sector-automotive-terminal-discount）

- 分類：sector
- 公式：

```text
Terminal discount = (msrp - transaction_price) / msrp * 100
```

- 輸入：
  - `msrp`：廠商指導價（currency）
  - `transaction_price`：終端成交價（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 產能利用率 · Plant utilisation（sector-automotive-utilization）

- 分類：sector
- 公式：

```text
Utilization = actual_output / capacity * 100
```

- 輸入：
  - `actual_output`：實際產量（number）
  - `capacity`：總產能（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 資本充足率 · Capital adequacy ratio（sector-banking-capital-adequacy）

- 分類：sector
- 公式：

```text
Capital adequacy = total_capital / risk_weighted_assets * 100
```

- 輸入：
  - `total_capital`：總資本（currency）
  - `risk_weighted_assets`：風險加權資產（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：風險加權資產不可為零；需確認資本層級（核心一級、一級或總資本）與監管口徑。

### 對公貸款增速 · Corporate loan growth（sector-banking-corporate-loan-growth）

- 分類：sector
- 公式：

```text
Corporate loan growth = (corporate_current / corporate_prior - 1) * 100
```

- 輸入：
  - `corporate_current`：本期對公貸款（currency）
  - `corporate_prior`：上期對公貸款（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 活期存款佔比 · Demand deposit share（sector-banking-demand-deposit-share）

- 分類：sector
- 公式：

```text
Demand deposit share = demand_deposits / total_deposits * 100
```

- 輸入：
  - `demand_deposits`：活期存款（currency）
  - `total_deposits`：存款總額（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 存款成本率 · Deposit expense ratio（sector-banking-deposit-expense-ratio）

- 分類：sector
- 公式：

```text
Deposit expense ratio = interest_expense_on_deposits / average_deposits * 100
```

- 輸入：
  - `interest_expense_on_deposits`：存款利息支出（currency）
  - `average_deposits`：平均存款（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### NIM · 淨息差（sector-banking-nim）

- 分類：sector
- 公式：

```text
NIM = (interest_income - interest_expense) / average_earning_assets * 100
```

- 輸入：
  - `interest_income`：利息收入（currency）
  - `interest_expense`：利息支出（currency）
  - `average_earning_assets`：平均生息資產（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：平均生息資產不可為零；需使用同一期間的平均餘額，並注意利息收入與支出的口徑。

### NIM 領先指標 · NIM leading indicator（sector-banking-nim-leading-indicator）

- 分類：sector
- 公式：

```text
NIM leading = 0.4 * bond_yield + 0.2 * industrial_production_growth + 0.2 * pmi + 0.2 * property_loan_growth
```

- 輸入：
  - `bond_yield`：國債收益率（percent）
  - `industrial_production_growth`：工業增加值增速（percent）
  - `pmi`：PMI（number）
  - `property_loan_growth`：房地產貸款增速（percent）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 不良生成率 · NPL formation rate（sector-banking-npl-formation-rate）

- 分類：sector
- 公式：

```text
NPL formation = (npl_current - npl_prior + write_offs) / average_loans * 100
```

- 輸入：
  - `npl_current`：本期不良餘額（currency）
  - `npl_prior`：上期不良餘額（currency）
  - `write_offs`：本期核銷與處置（currency）
  - `average_loans`：平均貸款（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 不良貸款率 · Non-performing loan ratio（sector-banking-npl-ratio）

- 分類：sector
- 公式：

```text
NPL ratio = non_performing_loans / total_loans * 100
```

- 輸入：
  - `non_performing_loans`：不良貸款餘額（currency）
  - `total_loans`：貸款總額（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：貸款總額不可為零；不良貸款分類標準與核銷政策會影響可比性。

### 撥備覆蓋率 · Provision coverage（sector-banking-provision-coverage）

- 分類：sector
- 公式：

```text
Provision coverage = loan_loss_provisions / non_performing_loans * 100
```

- 輸入：
  - `loan_loss_provisions`：貸款損失準備（currency）
  - `non_performing_loans`：不良貸款餘額（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：不良貸款餘額不可為零；需確認準備與不良貸款的定義及計提基礎。

### 撥貸比 · Provision-to-loans ratio（sector-banking-provision-to-loans）

- 分類：sector
- 公式：

```text
Provision/loans = loan_loss_provisions / total_loans * 100
```

- 輸入：
  - `loan_loss_provisions`：撥備餘額（currency）
  - `total_loans`：貸款總額（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 零售貸款增速 · Retail loan growth（sector-banking-retail-loan-growth）

- 分類：sector
- 公式：

```text
Retail loan growth = (retail_current / retail_prior - 1) * 100
```

- 輸入：
  - `retail_current`：本期零售貸款（currency）
  - `retail_prior`：上期零售貸款（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### RWA 增速／總資產增速 · RWA-to-asset growth（sector-banking-rwa-growth-vs-assets）

- 分類：sector
- 公式：

```text
RWA/assets growth = (rwa_current / rwa_prior - 1) / (assets_current / assets_prior - 1)
```

- 輸入：
  - `rwa_current`：本期風險加權資產（currency）
  - `rwa_prior`：上期風險加權資產（currency）
  - `assets_current`：本期總資產（currency）
  - `assets_prior`：上期總資產（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 關注類貸款率 · Watch-list loan ratio（sector-banking-watch-list-loan-ratio）

- 分類：sector
- 公式：

```text
Watch-list ratio = watch_list_loans / total_loans * 100
```

- 輸入：
  - `watch_list_loans`：關注類貸款（currency）
  - `total_loans`：貸款總額（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 主動管理佔比 · Active management share（sector-brokers-active-management-share）

- 分類：sector
- 公式：

```text
Active share = active_aum / total_aum * 100
```

- 輸入：
  - `active_aum`：主動管理規模（currency）
  - `total_aum`：總資管規模（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 資產管理規模 · AUM（sector-brokers-aum）

- 分類：sector
- 公式：

```text
AUM = aum
```

- 輸入：
  - `aum`：資產管理規模（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 券商景氣綜合指標 · Brokerage activity composite（sector-brokers-brokerage-composite）

- 分類：sector
- 公式：

```text
Brokerage composite = 0.4 * turnover_growth + 0.3 * liquidity_index + 0.3 * policy_expectation_score
```

- 輸入：
  - `turnover_growth`：市場成交額增速（percent）
  - `liquidity_index`：流動性指數（number）
  - `policy_expectation_score`：政策預期分數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 經紀業務市佔率 · Brokerage market share（sector-brokers-brokerage-market-share）

- 分類：sector
- 公式：

```text
Brokerage share = brokerage_turnover / market_turnover * 100
```

- 輸入：
  - `brokerage_turnover`：股基交易額（currency）
  - `market_turnover`：全市場股基交易額（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 投行儲備 · IPO pipeline（sector-brokers-ipo-pipeline）

- 分類：sector
- 公式：

```text
IPO pipeline = ipo_pipeline
```

- 輸入：
  - `ipo_pipeline`：IPO／再融資在審項目數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 兩融餘額 · Margin financing balance（sector-brokers-margin-balance）

- 分類：sector
- 公式：

```text
Margin balance = margin_balance
```

- 輸入：
  - `margin_balance`：兩融餘額（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 兩融市佔率 · Margin financing market share（sector-brokers-margin-share）

- 分類：sector
- 公式：

```text
Margin share = margin_balance / market_margin_balance * 100
```

- 輸入：
  - `margin_balance`：兩融餘額（currency）
  - `market_margin_balance`：全市場兩融餘額（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 自營權益倉位 · Proprietary equity share（sector-brokers-proprietary-equity-share）

- 分類：sector
- 公式：

```text
Proprietary equity = equity_positions / total_proprietary_positions * 100
```

- 輸入：
  - `equity_positions`：自營權益倉位（currency）
  - `total_proprietary_positions`：自營總倉位（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 自營固收倉位 · Proprietary fixed-income share（sector-brokers-proprietary-fixed-income-share）

- 分類：sector
- 公式：

```text
Proprietary fixed income = fixed_income_positions / total_proprietary_positions * 100
```

- 輸入：
  - `fixed_income_positions`：自營固收倉位（currency）
  - `total_proprietary_positions`：自營總倉位（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 產成品存貨週轉天數 · Finished goods inventory days（sector-chemicals-finished-inventory-days）

- 分類：sector
- 公式：

```text
Inventory days = average_inventory / operating_expense * 360
```

- 輸入：
  - `average_inventory`：平均存貨（currency）
  - `operating_expense`：營業成本（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 庫存周期位置 · Inventory cycle position（sector-chemicals-inventory-cycle）

- 分類：sector
- 公式：

```text
Inventory cycle = gt(inventory_change, 0) * 2 + gt(price_change, 0)
```

- 輸入：
  - `inventory_change`：存貨變動（percent）
  - `price_change`：產品價格變動（percent）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 開工率 · Operating rate（sector-chemicals-operating-rate）

- 分類：sector
- 公式：

```text
Operating rate = actual_output / capacity * 100
```

- 輸入：
  - `actual_output`：實際產量（number）
  - `capacity`：設計產能（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 價差 · Product spread（sector-chemicals-spread）

- 分類：sector
- 公式：

```text
Spread = product_price - feedstock_price
```

- 輸入：
  - `product_price`：產品價格（currency）
  - `feedstock_price`：原料價格（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 平均售價 · ASP（sector-consumer-electronics-asp）

- 分類：sector
- 公式：

```text
ASP = revenue / units_sold
```

- 輸入：
  - `revenue`：收入（currency）
  - `units_sold`：銷量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 搭載率 · Feature attach rate（sector-consumer-electronics-attach-rate）

- 分類：sector
- 公式：

```text
Attach rate = units_with_feature / total_units * 100
```

- 輸入：
  - `units_with_feature`：搭載該功能銷量（number）
  - `total_units`：總銷量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### BOM 成本佔比 · BOM expense ratio（sector-consumer-electronics-bom-expense-ratio）

- 分類：sector
- 公式：

```text
BOM ratio = bom_expense / retail_price * 100
```

- 輸入：
  - `bom_expense`：BOM 物料成本（currency）
  - `retail_price`：零售價（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 渠道庫存 · Channel inventory（sector-consumer-electronics-channel-inventory）

- 分類：sector
- 公式：

```text
Channel inventory = channel_inventory_days
```

- 輸入：
  - `channel_inventory_days`：渠道庫存天數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 重複下單率 · Re-order rate（sector-consumer-electronics-reorder-rate）

- 分類：sector
- 公式：

```text
Re-order rate = reorders / total_orders * 100
```

- 輸入：
  - `reorders`：重複下單數（number）
  - `total_orders`：總訂單數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 出貨量 · Product shipments（sector-consumer-electronics-shipments）

- 分類：sector
- 公式：

```text
Shipments = shipments
```

- 輸入：
  - `shipments`：出貨量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 稼動率 · Assembly/component utilisation（sector-consumer-electronics-utilization）

- 分類：sector
- 公式：

```text
Utilization = actual_output / capacity * 100
```

- 輸入：
  - `actual_output`：實際產出（number）
  - `capacity`：設計產能（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 良率 · Yield（sector-consumer-electronics-yield）

- 分類：sector
- 公式：

```text
Yield = good_units / total_units * 100
```

- 輸入：
  - `good_units`：良品數（number）
  - `total_units`：總投料數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 存貨周轉天數 · Inventory days（sector-consumer-retail-inventory-days）

- 分類：sector
- 公式：

```text
Inventory days = average_inventory / cogs * period_days
```

- 輸入：
  - `average_inventory`：平均存貨（currency）
  - `cogs`：營業成本（COGS）（currency）
  - `period_days`：期間天數（number）

- 計算邏輯：平均存貨 ÷ 營業成本 × 期間天數；季報常用 90 天、年報常用 365 天。

- 邊界條件：營業成本不可為零；期間天數需與財務數據的覆蓋期間一致。

### 坪效 · Sales per unit of area（sector-consumer-retail-sales-per-area）

- 分類：sector
- 公式：

```text
Sales/area = revenue / selling_area
```

- 輸入：
  - `revenue`：營業收入（currency）
  - `selling_area`：營業面積（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：營業面積不可為零；面積口徑需區分建築面積與可售面積，並保持期間一致。

### 同店銷售增長率 · Same-store sales growth（sector-consumer-retail-sssg）

- 分類：sector
- 公式：

```text
SSSG = (current_same_store_sales - prior_same_store_sales) / prior_same_store_sales * 100
```

- 輸入：
  - `current_same_store_sales`：本期同店銷售額（currency）
  - `prior_same_store_sales`：上期同店銷售額（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：上期同店銷售額不可為零；需明確可比門店的定義及新店納入時點。

### 碳強度 · Carbon intensity（sector-energy-utilities-carbon-intensity）

- 分類：sector
- 公式：

```text
Carbon intensity = emissions_tonnes * 1000 / generation_mwh
```

- 輸入：
  - `emissions_tonnes`：碳排放量（number）
  - `generation_mwh`：發電量（number）

- 計算邏輯：碳排放量（噸）× 1000 ÷ 發電量（兆瓦時）。

- 邊界條件：發電量不可為零；需確認排放是否涵蓋範圍一至三及所用排放因子。

### LCOE · 平準化能源開支（sector-energy-utilities-lcoe）

- 分類：sector
- 公式：

```text
LCOE = (annualized_capital_expenditure + annual_operating_expense + fuel_expense) / annual_generation
```

- 輸入：
  - `annualized_capital_expenditure`：年度化資本開支（currency）
  - `annual_operating_expense`：年度營運開支（currency）
  - `fuel_expense`：年度燃料開支（currency）
  - `annual_generation`：年度發電量（number）

- 計算邏輯：（年度化資本開支 + 年度營運開支 + 年度燃料開支）÷ 年度發電量。

- 邊界條件：年度發電量不可為零；此為簡化 LCOE，未計入貼現、稅項、衰減與融資結構。

### 利用小時 · Utilisation hours（sector-energy-utilities-utilization-hours）

- 分類：sector
- 公式：

```text
Util. hours = generation_mwh / capacity_mw
```

- 輸入：
  - `generation_mwh`：發電量（number）
  - `capacity_mw`：裝機容量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：裝機容量不可為零；需確保發電量與容量的期間及設備範圍一致。

### 代理人活動率 · Agent activity rate（sector-insurance-agent-activity）

- 分類：sector
- 公式：

```text
Agent activity = active_agents / agents * 100
```

- 輸入：
  - `active_agents`：活動代理人（number）
  - `agents`：代理人總數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 代理人數量 · Agent count（sector-insurance-agent-count）

- 分類：sector
- 公式：

```text
Agents = agents
```

- 輸入：
  - `agents`：代理人數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 人均產能 · Agent productivity（sector-insurance-agent-productivity）

- 分類：sector
- 公式：

```text
Agent productivity = new_business_value / average_agents
```

- 輸入：
  - `new_business_value`：新業務價值（currency）
  - `average_agents`：平均代理人數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 業務集中度 · Business concentration（sector-insurance-business-concentration）

- 分類：sector
- 公式：

```text
Business concentration = largest_business_revenue / total_revenue * 100
```

- 輸入：
  - `largest_business_revenue`：最大業務收入（currency）
  - `total_revenue`：總收入（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 綜合成本率 · Combined ratio（sector-insurance-combined-ratio）

- 分類：sector
- 公式：

```text
Combined ratio = loss_ratio + expense_ratio
```

- 輸入：
  - `loss_ratio`：賠付率（percent）
  - `expense_ratio`：費用率（percent）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 綜合投資收益率 · Comprehensive investment yield（sector-insurance-comprehensive-investment-yield）

- 分類：sector
- 公式：

```text
Comprehensive investment yield = (net_investment_income + unrealized_gains_losses) / average_invested_assets * 100
```

- 輸入：
  - `net_investment_income`：淨投資收益（currency）
  - `unrealized_gains_losses`：浮盈浮虧（currency）
  - `average_invested_assets`：平均投資資產（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 內含價值 · EV（sector-insurance-ev）

- 分類：sector
- 公式：

```text
EV = adjusted_net_assets + value_of_inforce_business
```

- 輸入：
  - `adjusted_net_assets`：調整後淨資產（currency）
  - `value_of_inforce_business`：有效業務價值（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### EV 增速 · EV growth（sector-insurance-ev-growth）

- 分類：sector
- 公式：

```text
EV growth = (ev_current / ev_prior - 1) * 100
```

- 輸入：
  - `ev_current`：本期 EV（currency）
  - `ev_prior`：上期 EV（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 新業務價值 · NBV（sector-insurance-nbv）

- 分類：sector
- 公式：

```text
NBV = new_business_value
```

- 輸入：
  - `new_business_value`：新業務價值（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### NBV Margin · 新業務價值利潤率（sector-insurance-nbv-margin）

- 分類：sector
- 公式：

```text
NBV margin = new_business_value / first_year_premium * 100
```

- 輸入：
  - `new_business_value`：新業務價值（currency）
  - `first_year_premium`：首年保費（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 淨投資收益率 · Net investment yield（sector-insurance-net-investment-yield）

- 分類：sector
- 公式：

```text
Net investment yield = net_investment_income / average_invested_assets * 100
```

- 輸入：
  - `net_investment_income`：淨投資收益（currency）
  - `average_invested_assets`：平均投資資產（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 續期保費率 · Persistency（sector-insurance-persistency）

- 分類：sector
- 公式：

```text
Persistency = renewal_premium / renewal_due_premium * 100
```

- 輸入：
  - `renewal_premium`：續期保費（currency）
  - `renewal_due_premium`：應收續期保費（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 綜合償付能力充足率 · Solvency ratio（sector-insurance-solvency）

- 分類：sector
- 公式：

```text
Solvency = actual_capital / minimum_capital * 100
```

- 輸入：
  - `actual_capital`：實際資本（currency）
  - `minimum_capital`：最低資本（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### ARPU · 每用戶平均收入（sector-internet-platforms-arpu）

- 分類：sector
- 公式：

```text
ARPU = revenue / average_users
```

- 輸入：
  - `revenue`：收入（currency）
  - `average_users`：平均用戶數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 獲客成本回收期 · CAC payback（sector-internet-platforms-cac-payback）

- 分類：sector
- 公式：

```text
CAC payback = cac / (arpu - marginal_expense)
```

- 輸入：
  - `cac`：獲客成本（currency）
  - `arpu`：每月 ARPU（currency）
  - `marginal_expense`：邊際成本（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### DAU／MAU · Daily-to-monthly active ratio（sector-internet-platforms-dau-mau）

- 分類：sector
- 公式：

```text
DAU/MAU = dau / mau * 100
```

- 輸入：
  - `dau`：日活躍用戶（number）
  - `mau`：月活躍用戶（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 每 DAU 收入 · Revenue per DAU（sector-internet-platforms-revenue-per-dau）

- 分類：sector
- 公式：

```text
Revenue/DAU = ad_revenue / average_dau
```

- 輸入：
  - `ad_revenue`：廣告收入（currency）
  - `average_dau`：平均日活（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 變現率 · Take rate（sector-internet-platforms-take-rate）

- 分類：sector
- 公式：

```text
Take rate = platform_revenue / gmv * 100
```

- 輸入：
  - `platform_revenue`：平台收入（currency）
  - `gmv`：GMV（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 每 DAU 使用時長 · Time spent per DAU（sector-internet-platforms-time-per-dau）

- 分類：sector
- 公式：

```text
Time/DAU = total_usage_minutes / dau
```

- 輸入：
  - `total_usage_minutes`：總使用時長（number）
  - `dau`：日活躍用戶（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 單票成本 · Expense per parcel（sector-logistics-per-parcel-expense）

- 分類：sector
- 公式：

```text
Expense/parcel = total_expense / parcels
```

- 輸入：
  - `total_expense`：總營業成本（currency）
  - `parcels`：包裹量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 單票收入 · Revenue per parcel（sector-logistics-per-parcel-revenue）

- 分類：sector
- 公式：

```text
Revenue/parcel = revenue / parcels
```

- 輸入：
  - `revenue`：營業收入（currency）
  - `parcels`：包裹量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 產能利用率 · Capacity utilisation（sector-manufacturing-capacity-utilization）

- 分類：sector
- 公式：

```text
Capacity use = actual_output / capacity_output * 100
```

- 輸入：
  - `actual_output`：實際產量（number）
  - `capacity_output`：設計產能（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：設計產能不可為零；實際與設計產能需使用同一產品、期間與設備範圍。

### 原材料價格敏感度 · Input price sensitivity（sector-manufacturing-raw-material-sensitivity）

- 分類：sector
- 公式：

```text
Input sensitivity = (raw_material_expense * (material_price_change / 100)) / revenue * 100
```

- 輸入：
  - `raw_material_expense`：原材料支出（currency）
  - `material_price_change`：原材料價格變動（percent）
  - `revenue`：營業收入（currency）

- 計算邏輯：原材料支出 ×（價格變動 ÷ 100）得到新增支出，再除以營業收入並乘以 100。

- 邊界條件：營業收入不可為零；此為局部敏感度，未考慮售價調整、採購對沖與產品組合變化。

### 單車帶電量 · Battery capacity per vehicle（sector-new-energy-vehicle-battery-per-vehicle）

- 分類：sector
- 公式：

```text
Battery/vehicle = total_battery_energy / vehicle_sales
```

- 輸入：
  - `total_battery_energy`：電池總帶電量（number）
  - `vehicle_sales`：車輛銷量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 電池廠產能利用率 · Battery plant utilisation（sector-new-energy-vehicle-battery-utilization）

- 分類：sector
- 公式：

```text
Battery utilization = actual_output / capacity * 100
```

- 輸入：
  - `actual_output`：實際產出（number）
  - `capacity`：設計產能（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 商用車帶電量槓桿 · Commercial vehicle battery leverage（sector-new-energy-vehicle-commercial-battery-leverage）

- 分類：sector
- 公式：

```text
Commercial battery leverage = commercial_battery_per_vehicle / passenger_battery_per_vehicle
```

- 輸入：
  - `commercial_battery_per_vehicle`：商用車單車帶電量（number）
  - `passenger_battery_per_vehicle`：乘用車單車帶電量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 成本傳導率 · Input-expense pass-through（sector-new-energy-vehicle-expense-pass-through）

- 分類：sector
- 公式：

```text
Expense pass-through = battery_price_change / lithium_price_change
```

- 輸入：
  - `battery_price_change`：電池單價變動（percent）
  - `lithium_price_change`：碳酸鋰價格變動（percent）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 碳酸鋰價格 · Lithium carbonate price（sector-new-energy-vehicle-lithium-carbonate-price）

- 分類：sector
- 公式：

```text
Lithium price = lithium_price
```

- 輸入：
  - `lithium_price`：碳酸鋰價格（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 儲能出貨佔比 · Storage shipment share（sector-new-energy-vehicle-storage-shipment-share）

- 分類：sector
- 公式：

```text
Storage share = storage_shipments / total_shipments * 100
```

- 輸入：
  - `storage_shipments`：儲能電池出貨量（number）
  - `total_shipments`：電池總出貨量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### TCO（全生命周期成本） · Total ownership expense（sector-new-energy-vehicle-tco）

- 分類：sector
- 公式：

```text
TCO = purchase_price + operating_expense - residual_value
```

- 輸入：
  - `purchase_price`：購置價格（currency）
  - `operating_expense`：使用期支出（currency）
  - `residual_value`：殘值（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 臨床階段成功率 · Stage-weighted success rate（sector-pharma-biotech-clinical-success）

- 分類：sector
- 公式：

```text
Stage success = (phase1_count * phase1_success + phase2_count * phase2_success + phase3_count * phase3_success) / (phase1_count + phase2_count + phase3_count)
```

- 輸入：
  - `phase1_count`：I 期管線數（number）
  - `phase1_success`：I 期成功率（percent）
  - `phase2_count`：II 期管線數（number）
  - `phase2_success`：II 期成功率（percent）
  - `phase3_count`：III 期管線數（number）
  - `phase3_success`：III 期成功率（percent）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 專利懸崖風險 · Patent cliff exposure（sector-pharma-biotech-patent-cliff）

- 分類：sector
- 公式：

```text
Patent cliff = patent_expiring_revenue / total_revenue * 100
```

- 輸入：
  - `patent_expiring_revenue`：專利到期收入（currency）
  - `total_revenue`：總收入（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 專利剩餘年限 · Patent life（sector-pharma-biotech-patent-life）

- 分類：sector
- 公式：

```text
Patent life = total_patent_years / patent_count
```

- 輸入：
  - `total_patent_years`：專利剩餘年限合計（number）
  - `patent_count`：專利數量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 管線 NPV · Pipeline NPV（sector-pharma-biotech-pipeline-npv）

- 分類：sector
- 公式：

```text
Pipeline NPV = peak_sales * margin / 100 / pow(1 + discount_rate / 100, years) - rd_expense
```

- 輸入：
  - `peak_sales`：峰值銷售（currency）
  - `margin`：利潤率（percent）
  - `discount_rate`：折現率（percent）
  - `years`：上市年數（number）
  - `rd_expense`：該管線研發投入（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 研發資本化率 · R&D capitalization rate（sector-pharma-biotech-rd-capitalization）

- 分類：sector
- 公式：

```text
R&D capitalization = capitalized_rd / total_rd * 100
```

- 輸入：
  - `capitalized_rd`：資本化研發（currency）
  - `total_rd`：研發總投入（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 研發費用率 · R&D expense ratio（sector-pharma-biotech-rd-expense-ratio）

- 分類：sector
- 公式：

```text
R&D/revenue = rd_expense / revenue * 100
```

- 輸入：
  - `rd_expense`：研發費用（currency）
  - `revenue`：營業收入（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 研發投入回報率 · R&D ROI（sector-pharma-biotech-rd-roi）

- 分類：sector
- 公式：

```text
R&D ROI = (commercial_peak_sales - cumulative_rd_expense) / cumulative_rd_expense * 100
```

- 輸入：
  - `commercial_peak_sales`：商業化峰值銷售（currency）
  - `cumulative_rd_expense`：累計研發投入（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 風險調整後 NPV · rNPV（sector-pharma-biotech-rnvp）

- 分類：sector
- 公式：

```text
rNPV = peak_sales * probability / 100 * margin / 100 / pow(1 + discount_rate / 100, years) - rd_expense
```

- 輸入：
  - `peak_sales`：峰值銷售（currency）
  - `probability`：獲批成功率（percent）
  - `margin`：利潤率（percent）
  - `discount_rate`：折現率（percent）
  - `years`：上市年數（number）
  - `rd_expense`：該管線研發投入（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 合同負債佔比 · Contract liabilities ratio（sector-real-estate-contract-liabilities）

- 分類：sector
- 公式：

```text
Contract liabilities = contract_liabilities / total_liabilities * 100
```

- 輸入：
  - `contract_liabilities`：合同負債（currency）
  - `total_liabilities`：總負債（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：總負債不可為零；需確認合同負債是否包含預售物業款項及相關稅項。

### 銷售周期 · Sales cycle（sector-real-estate-sales-cycle）

- 分類：sector
- 公式：

```text
Sales cycle = inventory_days + receivables_days - payables_days
```

- 輸入：
  - `inventory_days`：存貨周轉天數（number）
  - `receivables_days`：應收款周轉天數（number）
  - `payables_days`：應付款周轉天數（number）

- 計算邏輯：存貨周轉天數 + 應收款周轉天數 − 應付款周轉天數。

- 邊界條件：負值可能代表應付款周期長於存貨與應收款周期；需結合預售收款安排理解。

### 三道紅線 · 平均安全墊（sector-real-estate-three-red-lines）

- 分類：sector
- 公式：

```text
Three red lines = ((70 - adjusted_liability_ratio) + (100 - net_debt_to_equity) + (cash_to_short_term_debt - 1) * 100) / 3
```

- 輸入：
  - `adjusted_liability_ratio`：剔除預收款後的資產負債率（percent）
  - `net_debt_to_equity`：淨負債率（percent）
  - `cash_to_short_term_debt`：現金短債比（times）

- 計算邏輯：分別計算三項指標距離門檻的安全距離：資產負債率 70%、淨負債率 100%、現金短債比 1.0；再取三者平均。

- 邊界條件：此為平均值摘要，不同紅線的觸發與監管後果並不相同；現金短債比低於 1.0 代表越線，不是安全。

### 客單價 · Average ticket（sector-restaurants-average-ticket）

- 分類：sector
- 公式：

```text
Average ticket = revenue / covers
```

- 輸入：
  - `revenue`：營業收入（currency）
  - `covers`：接待人次（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 單店投資回收期 · Store payback period（sector-restaurants-payback-period）

- 分類：sector
- 公式：

```text
Payback = initial_investment / annual_store_ebitda
```

- 輸入：
  - `initial_investment`：單店初始投資（currency）
  - `annual_store_ebitda`：單店年 EBITDA（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 單店 EBITDA 利潤率 · Store EBITDA margin（sector-restaurants-single-store-ebitda-margin）

- 分類：sector
- 公式：

```text
Store EBITDA margin = store_ebitda / store_revenue * 100
```

- 輸入：
  - `store_ebitda`：單店 EBITDA（currency）
  - `store_revenue`：單店營收（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 翻台率 · Table turnover（sector-restaurants-table-turnover）

- 分類：sector
- 公式：

```text
Table turnover = covers / (seats * days)
```

- 輸入：
  - `covers`：接待人次（number）
  - `seats`：座位數（number）
  - `days`：營業天數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 先進製程收入佔比 · Advanced-node revenue share（sector-semiconductor-advanced-node-share）

- 分類：sector
- 公式：

```text
Advanced node = advanced_node_revenue / total_revenue * 100
```

- 輸入：
  - `advanced_node_revenue`：先進製程收入（currency）
  - `total_revenue`：總收入（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 單片 ASP · Wafer ASP（sector-semiconductor-asp）

- 分類：sector
- 公式：

```text
ASP = revenue / wafer_shipments
```

- 輸入：
  - `revenue`：收入（currency）
  - `wafer_shipments`：晶圓出貨量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 資本支出 · Capex（sector-semiconductor-capex）

- 分類：sector
- 公式：

```text
Capex = capital_expenditure
```

- 輸入：
  - `capital_expenditure`：資本支出（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 資本支出／折舊 · Capex-to-depreciation（sector-semiconductor-capex-to-depreciation）

- 分類：sector
- 公式：

```text
Capex/D&A = capital_expenditure / depreciation_amortization
```

- 輸入：
  - `capital_expenditure`：資本支出（currency）
  - `depreciation_amortization`：折舊與攤銷（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 存貨週轉天數 · Inventory days（sector-semiconductor-inventory-days）

- 分類：sector
- 公式：

```text
Inventory days = average_inventory / production_expense * 360
```

- 輸入：
  - `average_inventory`：平均存貨（currency）
  - `production_expense`：營業成本（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 產能利用率 · Fab utilisation（sector-semiconductor-utilization）

- 分類：sector
- 公式：

```text
Utilization = actual_output / capacity * 100
```

- 輸入：
  - `actual_output`：實際產出（number）
  - `capacity`：設計產能（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 晶圓出貨量 · Wafer shipments（sector-semiconductor-wafer-shipments）

- 分類：sector
- 公式：

```text
Wafer shipments = wafer_shipments
```

- 輸入：
  - `wafer_shipments`：12 吋約當片出貨量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 良率 · Yield（sector-semiconductor-yield）

- 分類：sector
- 公式：

```text
Yield = good_units / total_units * 100
```

- 輸入：
  - `good_units`：良品數（number）
  - `total_units`：總投料數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 運價指數 · Freight index（sector-shipping-freight-index）

- 分類：sector
- 公式：

```text
Freight index = freight_index
```

- 輸入：
  - `freight_index`：運價指數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 船舶利用率 · Vessel utilisation（sector-shipping-vessel-utilization）

- 分類：sector
- 公式：

```text
Vessel utilization = cargo_volume / capacity * 100
```

- 輸入：
  - `cargo_volume`：實際載貨量（number）
  - `capacity`：總載貨能力（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 高爐產能利用率 · Blast furnace utilisation（sector-steel-blast-furnace-capacity）

- 分類：sector
- 公式：

```text
Blast furnace utilisation = hot_metal_output / blast_capacity * 100
```

- 輸入：
  - `hot_metal_output`：鐵水產量（number）
  - `blast_capacity`：高爐產能（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 高爐噸鋼毛利 · Blast furnace margin（sector-steel-blast-furnace-gross-profit）

- 分類：sector
- 公式：

```text
Blast furnace margin = rebar_price - blast_furnace_expense
```

- 輸入：
  - `rebar_price`：螺紋鋼價格（currency）
  - `blast_furnace_expense`：高爐噸鋼成本（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 高爐開工率 · Blast furnace operating rate（sector-steel-blast-furnace-operating-rate）

- 分類：sector
- 公式：

```text
Blast furnace operating = operating_furnaces / total_furnaces * 100
```

- 輸入：
  - `operating_furnaces`：開工高爐數（number）
  - `total_furnaces`：高爐總數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 電爐產能利用率 · Electric furnace utilisation（sector-steel-electric-furnace-capacity）

- 分類：sector
- 公式：

```text
Electric furnace utilisation = electric_output / electric_capacity * 100
```

- 輸入：
  - `electric_output`：電爐產量（number）
  - `electric_capacity`：電爐產能（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 電爐噸鋼毛利 · Electric furnace margin（sector-steel-electric-furnace-gross-profit）

- 分類：sector
- 公式：

```text
Electric furnace margin = rebar_price - electric_furnace_expense
```

- 輸入：
  - `rebar_price`：螺紋鋼價格（currency）
  - `electric_furnace_expense`：電爐噸鋼成本（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 電爐開工率 · Electric furnace operating rate（sector-steel-electric-furnace-operating-rate）

- 分類：sector
- 公式：

```text
Electric furnace operating = operating_furnaces / total_furnaces * 100
```

- 輸入：
  - `operating_furnaces`：開工電爐數（number）
  - `total_furnaces`：電爐總數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 鐵水產量 · Hot metal output（sector-steel-hot-metal-output）

- 分類：sector
- 公式：

```text
Hot metal output = hot_metal_output
```

- 輸入：
  - `hot_metal_output`：鐵水產量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 鋼廠盈利率 · Profitable mill share（sector-steel-profitability-ratio）

- 分類：sector
- 公式：

```text
Mill profitability = profitable_mills / total_mills * 100
```

- 輸入：
  - `profitable_mills`：盈利鋼廠數（number）
  - `total_mills`：鋼廠總數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### ARR · 年度經常性收入（sector-technology-saas-arr）

- 分類：sector
- 公式：

```text
ARR = starting_arr + new_arr + expansion_arr - churned_arr - contraction_arr
```

- 輸入：
  - `starting_arr`：期初 ARR（currency）
  - `new_arr`：新客戶 ARR（currency）
  - `expansion_arr`：擴張 ARR（currency）
  - `churned_arr`：流失 ARR（currency）
  - `contraction_arr`：收縮 ARR（currency）

- 計算邏輯：以期初 ARR 加上新客戶與擴張 ARR，再減去流失與收縮 ARR，得到期末 ARR。

- 邊界條件：各項 ARR 需使用同一幣種與同一合約口徑；流失與收縮不應重複計算。

### CAC · 客戶獲取成本（sector-technology-saas-cac）

- 分類：sector
- 公式：

```text
CAC = sales_marketing_expense / new_customers
```

- 輸入：
  - `sales_marketing_expense`：銷售與市場費用（currency）
  - `new_customers`：新增客戶數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：新增客戶數不可為零；需區分新客戶與擴張收入，並確認費用與獲客期間匹配。

### LTV · 客戶終身價值（sector-technology-saas-ltv）

- 分類：sector
- 公式：

```text
LTV = monthly_arpu * (gross_margin_rate / 100) / (monthly_churn_rate / 100)
```

- 輸入：
  - `monthly_arpu`：每月每客戶收入（currency）
  - `gross_margin_rate`：毛利率（percent）
  - `monthly_churn_rate`：每月流失率（percent）

- 計算邏輯：每月每客戶收入 × 毛利率 ÷ 月流失率；毛利率與流失率以百分點輸入後先換算為小數。

- 邊界條件：月流失率不可為零；此為簡化估算，未計入貼現、擴張收入與服務費用。

### NDR · 淨收入留存率（sector-technology-saas-ndr）

- 分類：sector
- 公式：

```text
NDR = (starting_arr + expansion_arr - contraction_arr - churned_arr) / starting_arr * 100
```

- 輸入：
  - `starting_arr`：期初 ARR（currency）
  - `expansion_arr`：擴張 ARR（currency）
  - `contraction_arr`：收縮 ARR（currency）
  - `churned_arr`：流失 ARR（currency）

- 計算邏輯：以期初 ARR 加上擴張、減去收縮與流失，再除以期初 ARR 並乘以 100。

- 邊界條件：期初 ARR 不可為零；此比率通常以同一客戶群組計算，不可混入新客戶。

### Rule of 40 · 四十法則（sector-technology-saas-rule-of-40）

- 分類：sector
- 公式：

```text
Rule of 40 = revenue_growth_rate + fcf_margin
```

- 輸入：
  - `revenue_growth_rate`：收入增長率（percent）
  - `fcf_margin`：自由現金流利潤率（percent）

- 計算邏輯：收入增長率加自由現金流利潤率，兩項均以百分點輸入。

- 邊界條件：兩項應使用同一期間；結果高於 40 常被視為增長與盈利的組合較好，但行業差異較大。

### 5G 用戶滲透率 · 5G penetration（sector-telecom-5g-penetration）

- 分類：sector
- 公式：

```text
5G penetration = five_g_users / mobile_users * 100
```

- 輸入：
  - `five_g_users`：5G 用戶數（number）
  - `mobile_users`：移動用戶總數（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 寬帶用戶淨增 · Broadband net adds（sector-telecom-broadband-net-adds）

- 分類：sector
- 公式：

```text
Broadband net adds = broadband_net_adds
```

- 輸入：
  - `broadband_net_adds`：寬帶用戶淨增（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 資本開支 · Capex（sector-telecom-capex）

- 分類：sector
- 公式：

```text
Capex = capital_expenditure
```

- 輸入：
  - `capital_expenditure`：資本開支（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 資本開支／收入 · Capex-to-revenue（sector-telecom-capex-to-revenue）

- 分類：sector
- 公式：

```text
Capex/revenue = capital_expenditure / revenue * 100
```

- 輸入：
  - `capital_expenditure`：資本開支（currency）
  - `revenue`：營業收入（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 家庭綜合 ARPU · Home ARPU（sector-telecom-home-arpu）

- 分類：sector
- 公式：

```text
Home ARPU = home_revenue / average_home_users
```

- 輸入：
  - `home_revenue`：家庭業務收入（currency）
  - `average_home_users`：平均家庭用戶（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 移動 ARPU · Mobile ARPU（sector-telecom-mobile-arpu）

- 分類：sector
- 公式：

```text
Mobile ARPU = mobile_service_revenue / average_mobile_users
```

- 輸入：
  - `mobile_service_revenue`：移動服務收入（currency）
  - `average_mobile_users`：平均移動用戶（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 移動流量增速 · Mobile data growth（sector-telecom-mobile-data-growth）

- 分類：sector
- 公式：

```text
Mobile data growth = (current_data / prior_data - 1) * 100
```

- 輸入：
  - `current_data`：本期移動流量（number）
  - `prior_data`：上期移動流量（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 移動用戶淨增 · Mobile net adds（sector-telecom-mobile-net-adds）

- 分類：sector
- 公式：

```text
Mobile net adds = mobile_net_adds
```

- 輸入：
  - `mobile_net_adds`：移動用戶淨增（number）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減順序計算，最後依輸出精度四捨五入。

- 邊界條件：分母不可為零；需使用同一期間、同一行業口徑與同一幣種。

### 貝塔係數 · Beta（valuation-beta）

- 分類：valuation
- 公式：

```text
Beta = asset_market_covariance / market_variance
```

- 輸入：
  - `asset_market_covariance`：資產與市場收益率協方差（number）
  - `market_variance`：市場收益率方差（number）

- 計算邏輯：以資產與市場收益率的協方差除以市場收益率的方差。

- 邊界條件：市場方差不可為零；協方差與方差需使用同一期間、同一頻率與同一市場指數。

### BP · 市淨率倒數（valuation-bp）

- 分類：valuation
- 公式：

```text
BP = book_value / market_cap * 100
```

- 輸入：
  - `book_value`：淨資產（currency）
  - `market_cap`：總市值（currency）

- 計算邏輯：以淨資產除以總市值，再乘以 100。

- 邊界條件：市值不可為零；淨資產可為負，需與正淨資產公司分開排序。

### DCF · 企業價值（FCFF）（valuation-dcf）

- 分類：valuation
- 公式：

```text
DCF = fcf_year1 / pow(1 + discount_rate / 100, 1) + fcf_year2 / pow(1 + discount_rate / 100, 2) + fcf_year3 / pow(1 + discount_rate / 100, 3) + fcf_year4 / pow(1 + discount_rate / 100, 4) + fcf_year5 / pow(1 + discount_rate / 100, 5) + (fcf_year5 * (1 + terminal_growth / 100) / ((discount_rate - terminal_growth) / 100)) / pow(1 + discount_rate / 100, 5)
```

- 輸入：
  - `fcf_year1`：第 1 年企業自由現金流（FCFF）（currency）
  - `fcf_year2`：第 2 年企業自由現金流（FCFF）（currency）
  - `fcf_year3`：第 3 年企業自由現金流（FCFF）（currency）
  - `fcf_year4`：第 4 年企業自由現金流（FCFF）（currency）
  - `fcf_year5`：第 5 年企業自由現金流（FCFF）（currency）
  - `discount_rate`：折現率（WACC）（percent）
  - `terminal_growth`：永續增長率（percent）

- 計算邏輯：先以 WACC 逐年折現 FCFF，再加入永續終值；此結果是企業價值，尚未加現金或減債務。股權價值與每股價值請使用 DCF 股權價值與 DCF 每股價值指標。

- 邊界條件：折現率必須高於永續增長率（r > g）；計算器會檢查此條件。FCFF 必須與 WACC 口徑一致，終值假設會高度影響結果。此結果是企業價值，不宜直接與股價比較。

### DCF · 股權價值（valuation-dcf-equity）

- 分類：valuation
- 公式：

```text
DCF equity = dcf_enterprise_value + cash - total_debt
```

- 輸入：
  - `dcf_enterprise_value`：DCF 企業價值（currency）
  - `cash`：現金及等價物（currency）
  - `total_debt`：總債務（currency）

- 計算邏輯：以 DCF 企業價值加上現金，再減去總債務。

- 邊界條件：現金與債務需與企業價值使用同一時點；需確認債務是否包含租賃負債與少數股東權益。

### DCF · 每股價值（valuation-dcf-per-share）

- 分類：valuation
- 公式：

```text
DCF/share = dcf_equity_value / shares_outstanding
```

- 輸入：
  - `dcf_equity_value`：DCF 股權價值（currency）
  - `shares_outstanding`：流通股數（number）

- 計算邏輯：以 DCF 股權價值除以流通股數。

- 邊界條件：流通股數必須大於零；股權價值可為負值，此時每股價值失去一般比較意義。

### 股息率 · Dividend yield（valuation-dividend-yield）

- 分類：valuation
- 公式：

```text
Dividend yield = dividend_per_share / price_per_share * 100
```

- 輸入：
  - `dividend_per_share`：每股股息（currency）
  - `price_per_share`：每股價格（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：每股價格不可為零；需區分年度派息、特別股息與預期股息。

### Earnings Yield (Joel Greenblatt) % · 盈利收益率（valuation-earnings-yield）

- 分類：valuation
- 公式：

```text
Earnings yield = ebit / enterprise_value * 100
```

- 輸入：
  - `ebit`：息稅前利潤（currency）
  - `enterprise_value`：企業價值（currency）

- 計算邏輯：以 EBIT 除以企業價值，再乘以 100。

- 邊界條件：企業價值需為正數；EBIT 與企業價值需使用同一時點與同一口徑。

### 企業價值 · Enterprise value（valuation-enterprise-value）

- 分類：valuation
- 公式：

```text
EV = market_cap + total_debt - cash
```

- 輸入：
  - `market_cap`：市值（currency）
  - `total_debt`：總負債（currency）
  - `cash`：現金（currency）

- 計算邏輯：以市值加上總負債，再減去現金。

- 邊界條件：市值、債務與現金需使用同一時點與同一幣種；不同資本結構的公司不宜只看市值。

### EP · 市盈率倒數（valuation-ep）

- 分類：valuation
- 公式：

```text
EP = net_income_ttm / market_cap * 100
```

- 輸入：
  - `net_income_ttm`：淨利潤（TTM）（currency）
  - `market_cap`：總市值（currency）

- 計算邏輯：以淨利潤（TTM）除以總市值，再乘以 100。

- 邊界條件：市值不可為零；虧損公司 EP 為負，需與正盈利公司分開排序。

### 企業價值倍數 · EV/EBITDA（valuation-ev-ebitda）

- 分類：valuation
- 公式：

```text
EV/EBITDA = (market_cap + total_debt - cash) / ebitda
```

- 輸入：
  - `market_cap`：市值（currency）
  - `total_debt`：總負債（currency）
  - `cash`：現金（currency）
  - `ebitda`：EBITDA（currency）

- 計算邏輯：企業價值 = 市值 + 總負債 − 現金；再除以 EBITDA。

- 邊界條件：EBITDA 不可為零；虧損或現金為負時，倍數的經濟含義需另行解讀。

### FCFE · 股權自由現金流（valuation-fcfe）

- 分類：valuation
- 公式：

```text
FCFE = fcff - interest_expense * (1 - tax_rate / 100) + net_borrowing
```

- 輸入：
  - `fcff`：企業自由現金流（currency）
  - `interest_expense`：利息費用（currency）
  - `tax_rate`：企業稅率（percent）
  - `net_borrowing`：淨借款（currency）

- 計算邏輯：以 FCFF 減去稅後利息費用，再加上淨借款。

- 邊界條件：淨借款可為負值（淨還債）；FCFF 與利息資料需同一期間與同一債務口徑。

### FCFF · 企業自由現金流（valuation-fcff）

- 分類：valuation
- 公式：

```text
FCFF = ebit * (1 - tax_rate / 100) + depreciation_amortization - capital_expenditure - increase_working_capital
```

- 輸入：
  - `ebit`：息稅前利潤（currency）
  - `tax_rate`：企業稅率（percent）
  - `depreciation_amortization`：折舊與攤銷（currency）
  - `capital_expenditure`：資本開支（currency）
  - `increase_working_capital`：營運資金增加額（currency）

- 計算邏輯：以 EBIT 乘以（1 − 稅率），加回折舊與攤銷，再減去資本開支與營運資金增加額。

- 邊界條件：營運資金增加額可為負值；FCFF 可為負，需與資本開支與投資周期一起看。

### Forward Rate of Return (Yacktman) %（valuation-forward-rate-of-return）

- 分類：valuation
- 公式：

```text
Forward rate = normalized_fcf / enterprise_value * 100
```

- 輸入：
  - `normalized_fcf`：正常化自由現金流（currency）
  - `enterprise_value`：企業價值（currency）

- 計算邏輯：以正常化自由現金流除以企業價值，再乘以 100。

- 邊界條件：企業價值需為正數；正常化現金流需使用同一期間與同一資本開支口徑。

### 格雷厄姆估值 · Graham number（valuation-graham-value）

- 分類：valuation
- 公式：

```text
Graham number = sqrt(22.5 * eps * book_value_per_share)
```

- 輸入：
  - `eps`：每股盈利（currency）
  - `book_value_per_share`：每股淨資產（currency）

- 計算邏輯：先以 22.5 乘上每股盈利與每股淨資產，再取其平方根。

- 邊界條件：每股盈利與每股淨資產需同為正數；負值或零會令公式沒有有意義的實數結果。

### ROC (Joel Greenblatt) % · 資本回報率（valuation-greenblatt-roc）

- 分類：valuation
- 公式：

```text
ROC = ebit / (net_working_capital + net_fixed_assets) * 100
```

- 輸入：
  - `ebit`：息稅前利潤（currency）
  - `net_working_capital`：淨營運資金（currency）
  - `net_fixed_assets`：淨固定資產（currency）

- 計算邏輯：先把淨營運資金與淨固定資產相加，再以 EBIT 除以該總額並乘以 100。

- 邊界條件：投入資本總額不可為零；淨營運資金可為負值，需檢查其商業含義。

### Median PS Value · 中位市銷率估值（valuation-median-ps-value）

- 分類：valuation
- 公式：

```text
Median PS = median_ps_ratio * revenue_per_share
```

- 輸入：
  - `median_ps_ratio`：歷史中位市銷率（times）
  - `revenue_per_share`：每股收入（currency）

- 計算邏輯：以歷史中位市銷率乘以每股收入。

- 邊界條件：每股收入需為正；中位市銷率需使用足夠長的歷史期間與一致的收入口徑。

### NCAV · 每股淨流動資產價值（valuation-ncav）

- 分類：valuation
- 公式：

```text
NCAV = (current_assets - total_liabilities) / shares_outstanding
```

- 輸入：
  - `current_assets`：流動資產（currency）
  - `total_liabilities`：總負債（currency）
  - `shares_outstanding`：流通股數（number）

- 計算邏輯：以流動資產減去總負債，再除以流通股數。

- 邊界條件：流通股數必須大於零；流動資產小於總負債時結果為負。

### NCFP · 淨現金流／市值（valuation-ncfp）

- 分類：valuation
- 公式：

```text
NCFP = net_cash_flow / market_cap * 100
```

- 輸入：
  - `net_cash_flow`：淨現金流（currency）
  - `market_cap`：總市值（currency）

- 計算邏輯：以淨現金流除以總市值，再乘以 100。

- 邊界條件：市值不可為零；淨現金流可為負，且融資現金流會放大波動。

### NNWC · 每股淨淨流動資產（valuation-nnwc）

- 分類：valuation
- 公式：

```text
NNWC = (cash_and_equivalents + short_term_investments + accounts_receivable + inventory - total_liabilities) / shares_outstanding
```

- 輸入：
  - `cash_and_equivalents`：現金及等價物（currency）
  - `short_term_investments`：短期投資（currency）
  - `accounts_receivable`：應收帳款（currency）
  - `inventory`：存貨（currency）
  - `total_liabilities`：總負債（currency）
  - `shares_outstanding`：流通股數（number）

- 計算邏輯：把現金、短期投資、應收帳款與存貨相加，減去總負債，再除以流通股數。

- 邊界條件：流通股數必須大於零；結果可為負值，代表流動資產不足以覆蓋總負債。

### OCFP · 經營現金流／市值（valuation-ocfp）

- 分類：valuation
- 公式：

```text
OCFP = operating_cash_flow / market_cap * 100
```

- 輸入：
  - `operating_cash_flow`：經營現金流（currency）
  - `market_cap`：總市值（currency）

- 計算邏輯：以經營現金流除以總市值，再乘以 100。

- 邊界條件：市值不可為零；經營現金流可為負。

### 市淨率 · Price-to-book（valuation-pb）

- 分類：valuation
- 公式：

```text
P/B = price_per_share / book_value_per_share
```

- 輸入：
  - `price_per_share`：每股價格（currency）
  - `book_value_per_share`：每股淨資產（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：每股淨資產不可為零或負值；輕資產行業的賬面價值可能無法反映無形資產。

### 市盈率 · Price-to-earnings（valuation-pe）

- 分類：valuation
- 公式：

```text
P/E = price_per_share / eps
```

- 輸入：
  - `price_per_share`：每股價格（currency）
  - `eps`：每股盈利（currency）

- 計算邏輯：將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。

- 邊界條件：每股盈利不可為零；虧損企業的市盈率通常不具直接可比性，需區分基本與稀釋每股盈利。

### Peter Lynch Fair Value · 彼得林奇合理價（valuation-peter-lynch-fair-value）

- 分類：valuation
- 公式：

```text
Lynch value = eps * min(earnings_growth_rate, 20)
```

- 輸入：
  - `eps`：每股盈利（currency）
  - `earnings_growth_rate`：5 年盈利增長率（percent）

- 計算邏輯：以每股盈利乘以盈利增長率；增長率以百分點輸入，超過 20% 時以 20% 計。

- 邊界條件：每股盈利需為正；增長率為負時合理價可能為負，應避免直接使用。

### 安全邊際 · Margin of safety（valuation-safety-margin）

- 分類：valuation
- 公式：

```text
Safety margin = (intrinsic_value - price) / intrinsic_value * 100
```

- 輸入：
  - `intrinsic_value`：內在價值（currency）
  - `price`：市場價格（currency）

- 計算邏輯：以內在價值減去市場價格，除以內在價值，再乘以 100。

- 邊界條件：內在價值需為正數；若為負或零，安全邊際失去一般比較意義。

### SP · 市銷率倒數（valuation-sp）

- 分類：valuation
- 公式：

```text
SP = revenue_ttm / market_cap * 100
```

- 輸入：
  - `revenue_ttm`：營業收入（TTM）（currency）
  - `market_cap`：總市值（currency）

- 計算邏輯：以營業收入除以總市值，再乘以 100。

- 邊界條件：市值不可為零；收入為負或零的企業不適用。

### WACC · 加權平均資本成本（valuation-wacc）

- 分類：valuation
- 公式：

```text
WACC = (equity_value / (equity_value + debt_value)) * equity_return + (debt_value / (equity_value + debt_value)) * debt_return * (1 - tax_rate / 100)
```

- 輸入：
  - `equity_value`：股權市值（currency）
  - `debt_value`：債務市值（currency）
  - `equity_return`：股權要求回報率（percent）
  - `debt_return`：債務稅前要求回報率（percent）
  - `tax_rate`：企業稅率（percent）

- 計算邏輯：先以股權市值與債務市值計算權重，再以股權要求回報率與稅後債務要求回報率加權平均。

- 邊界條件：股權市值與債務市值不可同時為零；稅率通常以 0% 至 100% 表示。

### ADL · 騰落指標（technical-adl）

- 分類：technical
- 公式：

```text
ADL = previous_adl + (advancing_issues - declining_issues)
```

- 輸入：
  - `previous_adl`：前期 ADL（number）
  - `advancing_issues`：上漲家數（number）
  - `declining_issues`：下跌家數（number）

- 計算邏輯：以前期 ADL 加上上漲家數減下跌家數。

- 邊界條件：家數需使用同一市場與同一時段；不同市場不可直接比較。

### ADX / DMI · 平均趨向指數／動向指標（technical-adx-dmi）

- 分類：technical
- 公式：

```text
ADX / DMI = ((period - 1) * previous_adx + 100 * abs(plus_di - minus_di) / (plus_di + minus_di)) / period
```

- 輸入：
  - `plus_di`：+DI（number）
  - `minus_di`：−DI（number）
  - `previous_adx`：前期 ADX（number）
  - `period`：平滑期間（number）

- 計算邏輯：先以 +DI、−DI 算出方向指標 DX，再用 Wilder 平滑與前期 ADX 更新。

- 邊界條件：+DI 加 −DI 必須大於零；平滑期間必須大於零。

### Aroon · 阿隆指標（technical-aroon）

- 分類：technical
- 公式：

```text
Aroon = ((period - periods_since_high) / period) * 100
```

- 輸入：
  - `period`：計算期間（number）
  - `periods_since_high`：距上次新高期數（number）

- 計算邏輯：以期間減去距新高期數，再除以期間並乘以 100。

- 邊界條件：期間必須大於零；距新高期數不可超過期間。

### ATR · 平均真實波幅（technical-atr）

- 分類：technical
- 公式：

```text
ATR = (previous_atr * (period - 1) + true_range) / period
```

- 輸入：
  - `previous_atr`：前期 ATR（currency）
  - `true_range`：當期真實波幅（currency）
  - `period`：期間數（number）

- 計算邏輯：以平滑公式將前期 ATR 與當期真實波幅加權平均。

- 邊界條件：期間數必須大於零；真實波幅需包含跳空與前收盤價因素。

### Awesome Oscillator · AO 動量震盪指標（technical-awesome-oscillator）

- 分類：technical
- 公式：

```text
AO = sma5_median - sma34_median
```

- 輸入：
  - `sma5_median`：5 期中位價均線（currency）
  - `sma34_median`：34 期中位價均線（currency）

- 計算邏輯：以 5 期中位價均線減去 34 期中位價均線。

- 邊界條件：兩個均線需使用同一中位價序列；期間需一致。

### BBIBOLL · 多空布林帶（technical-bbibol）

- 分類：technical
- 公式：

```text
BBIBOLL = (sma_3 + sma_6 + sma_12 + sma_24) / 4
```

- 輸入：
  - `sma_3`：3 期 SMA（currency）
  - `sma_6`：6 期 SMA（currency）
  - `sma_12`：12 期 SMA（currency）
  - `sma_24`：24 期 SMA（currency）

- 計算邏輯：以四個均線加總後除以 4。

- 邊界條件：四個均線需使用同一價格序列；BBI 不包含標準差。

### Bollinger %B · 布林帶位置（technical-bollinger-percent-b）

- 分類：technical
- 公式：

```text
%B = (price - lower_band) / (upper_band - lower_band)
```

- 輸入：
  - `price`：價格（currency）
  - `lower_band`：下軌（currency）
  - `upper_band`：上軌（currency）

- 計算邏輯：以價格減下軌，除以上軌減下軌。

- 邊界條件：上下軌差距不可為零；需使用同一期間與同一價格序列。

### 布林帶寬度 · Bollinger band width（technical-bollinger-width）

- 分類：technical
- 公式：

```text
BB width = (upper_band - lower_band) / middle_band * 100
```

- 輸入：
  - `upper_band`：上軌（currency）
  - `lower_band`：下軌（currency）
  - `middle_band`：中軌（currency）

- 計算邏輯：以上軌減去下軌，除以中軌，再乘以 100。

- 邊界條件：中軌不可為零；上下軌需與中軌使用同一期間與價格基礎。

### CCI · 商品通道指數（technical-cci）

- 分類：technical
- 公式：

```text
CCI = (typical_price - sma_typical) / (0.015 * mean_deviation)
```

- 輸入：
  - `typical_price`：典型價格（currency）
  - `sma_typical`：典型價格均線（currency）
  - `mean_deviation`：平均偏差（currency）

- 計算邏輯：以典型價格減去均線，再除以 0.015 倍平均偏差。

- 邊界條件：平均偏差不可為零；典型價格通常取高、低、收盤的平均。

### Chaikin Volatility · 蔡金波動率（technical-chaikin-volatility）

- 分類：technical
- 公式：

```text
Chaikin Volatility = (ema_range_current - ema_range_previous) / ema_range_previous * 100
```

- 輸入：
  - `ema_range_current`：本期 EMA 高低價差（currency）
  - `ema_range_previous`：前期 EMA 高低價差（currency）

- 計算邏輯：以本期與前期 EMA 高低價差的變化率計算。

- 邊界條件：前期高低價差不可為零；需使用同一期間與 EMA 長度。

### CHOP · 波動指數（technical-chop）

- 分類：technical
- 公式：

```text
CHOP = 100 * log10(sum_atr / abs(highest_high - lowest_low)) / log10(period)
```

- 輸入：
  - `lowest_low`：N 期最低價（currency）
  - `highest_high`：N 期最高價（currency）
  - `period`：計算期間（number）
  - `sum_atr`：ATR 累加（currency）

- 計算邏輯：以 ATR 累加除以高低區間，取對數後除以期間對數，再乘以 100。

- 邊界條件：高低區間與期間對數不可為零；期間必須大於 1。

### CMF · 蔡金資金流量（technical-cmf）

- 分類：technical
- 公式：

```text
CMF = money_flow_volume_sum / volume_sum
```

- 輸入：
  - `money_flow_volume_sum`：資金流量×成交量總和（number）
  - `volume_sum`：成交量總和（number）

- 計算邏輯：以資金流量成交量的累加除以成交量累加。

- 邊界條件：成交量總和不可為零；需使用同一期間。

### CMO · 錢德動量振盪器（technical-cmo）

- 分類：technical
- 公式：

```text
CMO = (sum_gains - sum_losses) / (sum_gains + sum_losses) * 100
```

- 輸入：
  - `sum_gains`：期間上漲總和（currency）
  - `sum_losses`：期間下跌總和（currency）

- 計算邏輯：以上漲減下跌，除以上漲加下跌，再乘以 100。

- 邊界條件：上漲與下跌總和不可同時為零；需使用同一期間。

### Donchian · 唐奇安通道（technical-donchian）

- 分類：technical
- 公式：

```text
Donchian = highest_high - lowest_low
```

- 輸入：
  - `highest_high`：N 期最高價（currency）
  - `lowest_low`：N 期最低價（currency）

- 計算邏輯：以 N 期最高價減去 N 期最低價。

- 邊界條件：上下軌需使用同一期間；突破需要收盤確認，避免盤中假突破。

### DPO · 區間震盪線（technical-dpo）

- 分類：technical
- 公式：

```text
DPO = price - displaced_sma
```

- 輸入：
  - `price`：本期價格（currency）
  - `displaced_sma`：位移均線（currency）

- 計算邏輯：以本期價格減去位移均線。

- 邊界條件：均線位移需按週期設定；價格與均線需同一序列。

### EMA · 指數移動平均（technical-ema）

- 分類：technical
- 公式：

```text
EMA = current_price * (2 / (period + 1)) + previous_ema * (1 - 2 / (period + 1))
```

- 輸入：
  - `current_price`：當期價格（currency）
  - `previous_ema`：前期 EMA（currency）
  - `period`：期間數（number）

- 計算邏輯：先計算平滑係數 2 ÷（期間數 + 1），再以當期價格與前期 EMA 加權平均。

- 邊界條件：期間數必須大於零；前期 EMA 需與當期價格使用相同復權與時間頻率。

### Envelopes · 包絡線（technical-envelopes）

- 分類：technical
- 公式：

```text
Envelopes = upper_band - lower_band
```

- 輸入：
  - `upper_band`：上軌（currency）
  - `lower_band`：下軌（currency）

- 計算邏輯：以上軌減去下軌。

- 邊界條件：上下軌需使用同一均線與百分比；不同參數不可直接比較。

### Fibonacci Retracement · 斐波那契回撤（technical-fibonacci-retracement）

- 分類：technical
- 公式：

```text
Fibonacci = swing_high - (swing_high - swing_low) * fibonacci_ratio
```

- 輸入：
  - `swing_high`：波段高點（currency）
  - `swing_low`：波段低點（currency）
  - `fibonacci_ratio`：回撤比例（number）

- 計算邏輯：以波段高點減去高低差乘回撤比例。

- 邊界條件：波段高低需來自同一段走勢；常用比例為 0.382、0.5、0.618。

### FVE · 有限成交量元素（technical-fve）

- 分類：technical
- 公式：

```text
FVE = ((typical_price_current - typical_price_previous) * volume) / (average_volume * price_volatility)
```

- 輸入：
  - `typical_price_current`：本期典型價格（currency）
  - `typical_price_previous`：前期典型價格（currency）
  - `volume`：成交量（number）
  - `average_volume`：平均成交量（number）
  - `price_volatility`：價格波動率（number）

- 計算邏輯：以本期與前期典型價格差乘成交量，再除以平均成交量與價格波動率。

- 邊界條件：平均成交量與價格波動率不可為零；需使用同一期間。

### HMA · 赫爾移動平均（technical-hma）

- 分類：technical
- 公式：

```text
HMA = 2 * wma_half - wma_full
```

- 輸入：
  - `wma_half`：半週期 WMA（currency）
  - `wma_full`：全週期 WMA（currency）

- 計算邏輯：以 2 倍半週期 WMA 減去全週期 WMA。

- 邊界條件：兩個 WMA 需使用同一價格序列與一致期間；最終 HMA 還需再做 sqrt(n) WMA。

### HVR · 歷史波動率比率（technical-hvr）

- 分類：technical
- 公式：

```text
HVR = short_term_volatility / long_term_volatility
```

- 輸入：
  - `short_term_volatility`：短期波動率（percent）
  - `long_term_volatility`：長期波動率（percent）

- 計算邏輯：以短期波動率除以長期波動率。

- 邊界條件：長期波動率不可為零；兩者需使用同一收益率口徑。

### Ichimoku · 一目均衡表（technical-ichimoku）

- 分類：technical
- 公式：

```text
Ichimoku = tenkan_sen - kijun_sen
```

- 輸入：
  - `tenkan_sen`：轉換線（currency）
  - `kijun_sen`：基準線（currency）

- 計算邏輯：以轉換線減去基準線；正值代表短期線在基準線上方。

- 邊界條件：五條線需使用同一價格序列與期間；先行帶需平移到未來。

### KDJ · 隨機指標（technical-kdj）

- 分類：technical
- 公式：

```text
KDJ = 3 * k_value - 2 * d_value
```

- 輸入：
  - `k_value`：K 值（number）
  - `d_value`：D 值（number）

- 計算邏輯：以 J = 3K − 2D 計算 J 線。

- 邊界條件：K、D 通常介於 0 到 100；J 可超出此範圍。

### Keltner · 肯特納通道（technical-keltner）

- 分類：technical
- 公式：

```text
Keltner = 2 * multiplier * atr
```

- 輸入：
  - `multiplier`：ATR 倍數（number）
  - `atr`：ATR（currency）

- 計算邏輯：以 2 倍 ATR 倍數乘 ATR，得到上下軌距離。

- 邊界條件：ATR 需與通道期間一致；倍數通常大於零。

### KST · 確立指標（technical-kst）

- 分類：technical
- 公式：

```text
KST = roc_1 + 2 * roc_2 + 3 * roc_3 + 4 * roc_4
```

- 輸入：
  - `roc_1`：ROC 1（percent）
  - `roc_2`：ROC 2（percent）
  - `roc_3`：ROC 3（percent）
  - `roc_4`：ROC 4（percent）

- 計算邏輯：將四個 ROC 按固定權重加總。

- 邊界條件：四個 ROC 需使用同一價格序列與一致期間；權重為標準 1/2/3/4。

### 均線乖離率 · MA deviation（technical-ma-deviation）

- 分類：technical
- 公式：

```text
MA deviation = (price - moving_average) / moving_average * 100
```

- 輸入：
  - `price`：價格（currency）
  - `moving_average`：移動平均（currency）

- 計算邏輯：以價格減去移動平均，除以移動平均，再乘以 100。

- 邊界條件：移動平均不可為零；乖離過大可能代表趨勢強勁，也可能代表短線過度延伸。

### MACD · 指數平滑異同移動平均（technical-macd）

- 分類：technical
- 公式：

```text
MACD = fast_ema - slow_ema
```

- 輸入：
  - `fast_ema`：快線 EMA（currency）
  - `slow_ema`：慢線 EMA（currency）

- 計算邏輯：以快線 EMA 減去慢線 EMA，得到 MACD 線。

- 邊界條件：快線與慢線需使用相同價格與復權方式；期間通常以 12 與 26 日為例，亦可自行調整。

### MACD 柱狀圖 · MACD histogram（technical-macd-histogram）

- 分類：technical
- 公式：

```text
MACD hist. = macd_line - signal_line
```

- 輸入：
  - `macd_line`：MACD 線（currency）
  - `signal_line`：訊號線（currency）

- 計算邏輯：以 MACD 線減去訊號線，得到柱狀圖數值。

- 邊界條件：MACD 線與訊號線需使用同一價格與期間設定；柱狀圖的正負變化通常比單一水平更受關注。

### Market Facilitation Index · 市場促進指數（technical-market-facilitation-index）

- 分類：technical
- 公式：

```text
MFI = (high - low) / volume
```

- 輸入：
  - `high`：最高價（currency）
  - `low`：最低價（currency）
  - `volume`：成交量（number）

- 計算邏輯：以最高價減最低價，再除以成交量。

- 邊界條件：成交量不可為零；絕對值不宜單獨解讀，應看變化。

### Mass Index · 質量指數（technical-mass-index）

- 分類：technical
- 公式：

```text
Mass Index = average_range_ratio * period
```

- 輸入：
  - `average_range_ratio`：EMA 區間比率的平均值（number）
  - `period`：累積期間（number）

- 計算邏輯：以平均區間比率乘以累積期間。

- 邊界條件：此卡以平均比率近似加總；實際計算需逐期比率；期間通常為 25。

### MFI · 資金流量指數（technical-mfi）

- 分類：technical
- 公式：

```text
MFI = 100 - 100 / (1 + positive_money_flow / negative_money_flow)
```

- 輸入：
  - `positive_money_flow`：正資金流（currency）
  - `negative_money_flow`：負資金流（currency）

- 計算邏輯：以正資金流除以負資金流，代入 100 − 100/(1 + 比值)。

- 邊界條件：負資金流不可為零；資金流需使用同一期間。

### MOM · 動量指標（technical-mom）

- 分類：technical
- 公式：

```text
MOM = price - price_n
```

- 輸入：
  - `price`：本期價格（currency）
  - `price_n`：N 期前價格（currency）

- 計算邏輯：以本期價格減去 N 期前價格。

- 邊界條件：N 期前價格需使用同一價格序列；時間間隔需一致。

### NATR · 標準化 ATR（technical-natr）

- 分類：technical
- 公式：

```text
NATR = atr / close * 100
```

- 輸入：
  - `atr`：ATR（currency）
  - `close`：收盤價（currency）

- 計算邏輯：以 ATR 除以收盤價，再乘以 100。

- 邊界條件：收盤價不可為零；ATR 需與收盤價同一期間。

### OBV · 能量潮（technical-obv）

- 分類：technical
- 公式：

```text
OBV = previous_obv + price_direction * volume
```

- 輸入：
  - `previous_obv`：前期 OBV（number）
  - `volume`：本期成交量（number）
  - `price_direction`：價格方向（+1／−1）（number）

- 計算邏輯：以此前期 OBV 加上價格方向乘成交量。

- 邊界條件：價格方向通常為 +1、−1 或 0；成交量需使用同一期間。

### Pivot Points · 樞軸點（technical-pivot-points）

- 分類：technical
- 公式：

```text
Pivot = (high + low + close) / 3
```

- 輸入：
  - `high`：前高（currency）
  - `low`：前低（currency）
  - `close`：前收（currency）

- 計算邏輯：以高、低、收盤的算術平均計算樞軸點。

- 邊界條件：不適用於缺前一日資料的標的；不同時段需重新計算。

### Psychological Line · 心理線（technical-psychological-line）

- 分類：technical
- 公式：

```text
PSL = advancing_days / total_days * 100
```

- 輸入：
  - `advancing_days`：上漲天數（number）
  - `total_days`：總交易天數（number）

- 計算邏輯：以上漲天數除總天數，再乘以 100。

- 邊界條件：總天數不可為零；需使用同一期間。

### ROC · 價格變化率（technical-roc）

- 分類：technical
- 公式：

```text
ROC = (current_price - prior_price) / prior_price * 100
```

- 輸入：
  - `current_price`：當期價格（currency）
  - `prior_price`：前期價格（currency）

- 計算邏輯：以當期價格減去前期價格，除以前期價格，再乘以 100。

- 邊界條件：前期價格不可為零；前後價格需使用同一復權方式與期間設定。

### RSI · 相對強弱指數（technical-rsi）

- 分類：technical
- 公式：

```text
RSI = 100 * average_gain / (average_gain + average_loss)
```

- 輸入：
  - `average_gain`：平均上漲幅度（currency）
  - `average_loss`：平均下跌幅度（currency）

- 計算邏輯：以平均上漲幅度除以平均上漲與平均下跌幅度之和，再乘以 100。

- 邊界條件：平均上漲與平均下跌幅度不可同時為零；常用期間為 14 日，需使用同一價格與頻率。

### RVI · 相對波動率指數（technical-rvi）

- 分類：technical
- 公式：

```text
RVI = 100 * up_volatility / (up_volatility + down_volatility)
```

- 輸入：
  - `up_volatility`：上漲波動率（percent）
  - `down_volatility`：下跌波動率（percent）

- 計算邏輯：以上漲波動率除以兩者之和，再乘以 100。

- 邊界條件：上漲與下跌波動率不可同時為零；需使用同一期間。

### SAR · 拋物轉向系統（technical-sar）

- 分類：technical
- 公式：

```text
SAR = previous_sar + acceleration_factor * (extreme_point - previous_sar)
```

- 輸入：
  - `previous_sar`：前期 SAR（currency）
  - `extreme_point`：極值點（currency）
  - `acceleration_factor`：加速因子（number）

- 計算邏輯：以前期 SAR 為起點，將極值點與前期 SAR 的差距乘以加速因子後加回。

- 邊界條件：加速因子通常小於 1；極值點需隨趨勢更新。

### SMA · 簡單移動平均（technical-sma）

- 分類：technical
- 公式：

```text
SMA = sum_of_closes / period
```

- 輸入：
  - `sum_of_closes`：期間收盤價總和（currency）
  - `period`：期間數（number）

- 計算邏輯：把期間收盤價加總後除以期間數，得到該期間的簡單移動平均。

- 邊界條件：期間數必須大於零；股價除權除息、復權方式與停牌日會影響平均值。

### 隨機指標 %K · Stochastic %K（technical-stochastic-k）

- 分類：technical
- 公式：

```text
%K = (close - lowest_low) / (highest_high - lowest_low) * 100
```

- 輸入：
  - `close`：收盤價（currency）
  - `lowest_low`：期間最低價（currency）
  - `highest_high`：期間最高價（currency）

- 計算邏輯：以收盤價減去期間最低價，除以期間最高價與最低價之差，再乘以 100。

- 邊界條件：期間最高價與最低價不可相同；需使用同一期間與同一價格序列。

### Stochastic RSI · 隨機相對強弱（technical-stochastic-rsi）

- 分類：technical
- 公式：

```text
Stoch RSI = (rsi_current - rsi_low) / (rsi_high - rsi_low)
```

- 輸入：
  - `rsi_current`：目前 RSI（number）
  - `rsi_low`：期間最低 RSI（number）
  - `rsi_high`：期間最高 RSI（number）

- 計算邏輯：以目前 RSI 減期間最低 RSI，除以最高與最低之差。

- 邊界條件：RSI 高低差不可為零；期間需一致。

### SuperTrend · 超級趨勢（technical-supertrend）

- 分類：technical
- 公式：

```text
SuperTrend = midpoint - multiplier * atr
```

- 輸入：
  - `midpoint`：中間價（currency）
  - `atr`：ATR（currency）
  - `multiplier`：ATR 倍數（number）

- 計算邏輯：此卡計算上升趨勢的下方止損線：中間價減去 ATR 倍數。

- 邊界條件：ATR 與中間價需使用同一期間；ATR 為零時線會失去區分能力。

### TRIX · 三重指數平滑移動平均（technical-trix）

- 分類：technical
- 公式：

```text
TRIX = (triple_ema_current / triple_ema_previous - 1) * 100
```

- 輸入：
  - `triple_ema_current`：本期三重 EMA（currency）
  - `triple_ema_previous`：前期三重 EMA（currency）

- 計算邏輯：以本期三重 EMA 除以前期三重 EMA，減一後乘以 100。

- 邊界條件：前期三重 EMA 不可為零；平滑期間需一致。

### Ultimate Oscillator · 終極震盪器（technical-ultimate-oscillator）

- 分類：technical
- 公式：

```text
Ultimate = 100 * (4 * avg_7 + 2 * avg_14 + avg_28) / 7
```

- 輸入：
  - `avg_7`：7 期平均值（percent）
  - `avg_14`：14 期平均值（percent）
  - `avg_28`：28 期平均值（percent）

- 計算邏輯：以 4:2:1 權重加總三個平均並乘以 100／7。

- 邊界條件：三個平均需使用同一價格序列；權重為標準 4/2/1。

### VMA · 變異移動平均（technical-vma）

- 分類：technical
- 公式：

```text
VMA = price * smoothing_factor / 100 + previous_vma * (1 - smoothing_factor / 100)
```

- 輸入：
  - `price`：本期價格（currency）
  - `smoothing_factor`：平滑因子（percent）
  - `previous_vma`：前期 VMA（currency）

- 計算邏輯：以本期價格與前期 VMA 按平滑因子加權平均。

- 邊界條件：平滑因子通常介於 0 與 100；需使用正確的變動平滑因子。

### 年化波動率 · Annualised volatility（technical-volatility）

- 分類：technical
- 公式：

```text
Volatility = daily_stddev * sqrt(trading_days)
```

- 輸入：
  - `daily_stddev`：日收益率標準差（percent）
  - `trading_days`：每年交易日數（number）

- 計算邏輯：以日收益率標準差乘以交易日數的平方根。日收益率通常以百分點輸入。

- 邊界條件：日收益率標準差與交易日數需為同一標的與期間；不同市場的交易日數可能不同。

### VO · 成交量震盪指標（technical-volume-oscillator）

- 分類：technical
- 公式：

```text
VO = (short_volume_ma - long_volume_ma) / long_volume_ma * 100
```

- 輸入：
  - `short_volume_ma`：短期成交量均線（number）
  - `long_volume_ma`：長期成交量均線（number）

- 計算邏輯：以短期均量減長期均量，除以長期均量，再乘以 100。

- 邊界條件：長期均量不可為零；均線期間需一致。

### Volume Profile · 成交量分佈（technical-volume-profile）

- 分類：technical
- 公式：

```text
VP = (current_price - poc_price) / poc_price * 100
```

- 輸入：
  - `current_price`：現價（currency）
  - `poc_price`：高成交量節點價格（currency）

- 計算邏輯：以現價減 POC 價格，除以 POC 價格，再乘以 100。

- 邊界條件：POC 價格不可為零；需使用同一交易時段與價格範圍。

### 量比 · Volume ratio（technical-volume-ratio）

- 分類：technical
- 公式：

```text
Volume ratio = current_volume / average_volume
```

- 輸入：
  - `current_volume`：當期成交量（number）
  - `average_volume`：平均成交量（number）

- 計算邏輯：以當期成交量除以平均成交量。

- 邊界條件：平均成交量不可為零；成交量口徑需區分股數與手數，且需同一交易時段。

### Vortex · 渦流指標（technical-vortex）

- 分類：technical
- 公式：

```text
Vortex = (plus_vm - minus_vm) / true_range
```

- 輸入：
  - `plus_vm`：+VM 累加（currency）
  - `minus_vm`：−VM 累加（currency）
  - `true_range`：真實波幅累加（currency）

- 計算邏輯：以正、負 VM 累加的差，除以真實波幅累加。

- 邊界條件：真實波幅累加不可為零；正負 VM 需使用同一期間。

### VPT · 價量趨勢（technical-vpt）

- 分類：technical
- 公式：

```text
VPT = previous_vpt + volume * price_change_pct / 100
```

- 輸入：
  - `previous_vpt`：前期 VPT（number）
  - `volume`：本期成交量（number）
  - `price_change_pct`：價格變化率（percent）

- 計算邏輯：以前期 VPT 加上成交量乘價格變化率（以小數計）。

- 邊界條件：成交量與價格變化需同一期間；價格變化率以百分點輸入。

### VWAP · 成交量加權平均價（technical-vwap）

- 分類：technical
- 公式：

```text
VWAP = price_volume_sum / volume_sum
```

- 輸入：
  - `price_volume_sum`：價格×成交量總和（number）
  - `volume_sum`：成交量總和（number）

- 計算邏輯：以價格乘成交量的總和除以成交量總和。

- 邊界條件：成交量總和不可為零；價格與成交量需使用同一時段。

### VWMA · 成交量加權移動平均（technical-vwma）

- 分類：technical
- 公式：

```text
VWMA = price_volume_sum / volume_sum
```

- 輸入：
  - `price_volume_sum`：視窗內價格×成交量總和（number）
  - `volume_sum`：視窗內成交量總和（number）

- 計算邏輯：以視窗內的價格乘成交量總和除以成交量總和。

- 邊界條件：成交量總和不可為零；視窗需一致。

### Williams %R · 威廉指標（technical-williams-r）

- 分類：technical
- 公式：

```text
Williams %R = (highest_high - close) / (highest_high - lowest_low) * -100
```

- 輸入：
  - `highest_high`：期間最高價（currency）
  - `lowest_low`：期間最低價（currency）
  - `close`：收盤價（currency）

- 計算邏輯：以最高價減收盤，除以高低區間，再乘以 −100。

- 邊界條件：最高價必須高於最低價；期間需一致。

### WMA · 加權移動平均（technical-wma）

- 分類：technical
- 公式：

```text
WMA = weighted_price_sum / weight_sum
```

- 輸入：
  - `weighted_price_sum`：價格×權重總和（number）
  - `weight_sum`：權重總和（number）

- 計算邏輯：以價格乘權重的總和，除以權重總和。

- 邊界條件：權重總和不可為零；權重與價格需使用同一期間。

### ZigZag · 之字轉向（technical-zigzag）

- 分類：technical
- 公式：

```text
ZigZag = (current_pivot - previous_pivot) / previous_pivot * 100
```

- 輸入：
  - `current_pivot`：本期轉折價（currency）
  - `previous_pivot`：前期轉折價（currency）

- 計算邏輯：以本期轉折價減前期轉折價，除以前期轉折價，再乘以 100。

- 邊界條件：前期轉折價不可為零；轉折需按設定百分比確認。

## 二、模型演算法與偽代碼

### Morningstar 量化經濟護城河評級（model-morningstar-quantitative-economic-moat）

- 類別：經濟護城河
- 提供者：Morningstar
- 方法論：以可觀察的財務與市場特徵估計企業被分析師評為 Wide Moat 的機率。官方文件把 Narrow 定義為 Wide 機率大於 70% 且小於 99%；Wide 為高於 99%；None 為低於 70%。實際門檻以最新方法論文件為準。
- 評分／輸出邏輯：這是量化預測，不是分析師本人評級；Wide、Narrow、None 的分類會隨模型、資料與產業調整。
- 訓練標籤要求：若用於自建模型，需先固定 Wide／Narrow／None 標籤與資料時點，避免使用未來分析師評級或未來股價。

#### 偽代碼（中文註解）

```text
# 示意性演算法；實際特徵、係數與門檻以 Morningstar 最新方法論為準
features = [profitability, capital_return, scale, market_share, ...]
score = b0
for f in features:
    score += beta[f] * zscore(f)
p_wide = sigmoid(score)
if p_wide >= 0.99:
    rating = "Wide"
elif p_wide >= 0.70:
    rating = "Narrow"
else:
    rating = "None"
```

#### Pseudocode (English comments)

```text
# Illustrative algorithm; use Morningstar's latest methodology for exact features, weights, and cut-offs
features = [profitability, capital_return, scale, market_share, ...]
score = b0
for f in features:
    score += beta[f] * zscore(f)
p_wide = sigmoid(score)
if p_wide >= 0.99:
    rating = "Wide"
elif p_wide >= 0.70:
    rating = "Narrow"
else:
    rating = "None"
```

### S&P 經濟護城河指數（model-sp-economic-moat-index）

- 類別：經濟護城河指數
- 提供者：S&P Dow Jones Indices
- 方法論：從 S&P 500 中排除 Real Estate 後，以多個互補的量化指標篩選：持續高毛利率、持續投入資本回報率、市場份額分數等；選出目標 50 檔並等權重。這是純量化選股指數，不是分析師個股評級。
- 評分／輸出邏輯：這是策略指數，不是個股評分；成分與權重依指數方法定期調整，不能直接當成公司護城河評級。
- 訓練標籤要求：若用來建立特徵或基準，需固定回溯期、財報口徑與成分股生效日，避免用未來成分或未來財報。

#### 偽代碼（中文註解）

```text
# 示意性選股流程；實際指標與權重以 S&P 方法論為準
universe = SP500 - RealEstate
for stock in universe:
    gm_score = persistent_score(gross_margin, years)
    roic_score = persistent_score(ROIC, years)
    share_score = market_share_score(stock)
    moat_score = weighted_avg(gm_score, roic_score, share_score)
selected = top_n(universe, 50, key=moat_score)
weights = equal_weight(selected)
```

#### Pseudocode (English comments)

```text
# Illustrative selection flow; use the S&P methodology for exact metrics and weights
universe = SP500 - RealEstate
for stock in universe:
    gm_score = persistent_score(gross_margin, years)
    roic_score = persistent_score(ROIC, years)
    share_score = market_share_score(stock)
    moat_score = weighted_avg(gm_score, roic_score, share_score)
selected = top_n(universe, 50, key=moat_score)
weights = equal_weight(selected)
```

### 國聯民生「競爭壁壘分析框架」（model-guolian-competitive-barrier-framework）

- 類別：競爭壁壘
- 提供者：國聯民生金工
- 方法論：在「壁壘護盾型」行業，聚焦能長期維持市場領導地位的唯一主導企業；在非護盾行業，聚焦管理效率、費用控制與運營表現優異的高效運營企業。框架把競爭環境與戰略因素納入價值量化選股。
- 評分／輸出邏輯：券商框架通常不是單一公開分數；本頁整理其分類邏輯，不提供官方評分或回測績效。
- 訓練標籤要求：若用來訓練，先固定行業分類、壁壘標籤與管理效率標籤，避免用未來的選股結果反推。

#### 偽代碼（中文註解）

```text
# 示意性框架；原始研究的行業分類與權重可能未公開
for industry in industries:
    regime = classify_industry(industry)   # barrier_shield / non_shield
    if regime == "barrier_shield":
        candidates = firms_with_persistent_leadership(industry)
        score = leadership_score(firm)
    else:
        candidates = firms_with_better_efficiency(industry)
        score = weighted_avg(management_score, expense_control_score, operating_score)
selected = select_top(candidates, score)
```

#### Pseudocode (English comments)

```text
# Illustrative framework; the original study may not publish all industry rules and weights
for industry in industries:
    regime = classify_industry(industry)   # barrier_shield / non_shield
    if regime == "barrier_shield":
        candidates = firms_with_persistent_leadership(industry)
        score = leadership_score(firm)
    else:
        candidates = firms_with_better_efficiency(industry)
        score = weighted_avg(management_score, expense_control_score, operating_score)
selected = select_top(candidates, score)
```

### 波特五力量化（model-porter-five-forces-quantitative）

- 類別：產業競爭結構
- 提供者：學術量化框架
- 方法論：五個維度為供應商議價力、買方議價力、新進入者威脅、替代品威脅與現有競爭者對抗；每個維度設計多個可量化指標，標準化後加權，輸出各力強度與綜合競爭力。權重與指標選擇需依研究設定。
- 評分／輸出邏輯：目前文獻多為研究型框架，沒有單一官方分數；本頁不指定固定權重，避免把產業差異強行合併。
- 訓練標籤要求：若用於訓練，先固定五力指標、標準化方式與權重；標籤應在訓練期可得，不可用未來產業結構結果。

#### 偽代碼（中文註解）

```text
# 五力分數；指標與權重需由研究者事先固定
forces = [supplier_power, buyer_power, new_entrants, substitutes, rivalry]
for force in forces:
    features = select_features(force)
    force_score[force] = weighted_avg(normalize(features), weights[force])
competitiveness = weighted_avg(force_score, force_weights)
```

#### Pseudocode (English comments)

```text
# Five-force scores; indicators and weights must be fixed in advance
forces = [supplier_power, buyer_power, new_entrants, substitutes, rivalry]
for force in forces:
    features = select_features(force)
    force_score[force] = weighted_avg(normalize(features), weights[force])
competitiveness = weighted_avg(force_score, force_weights)
```

### 護城河／長期質量標籤模型（model-moat-long-term-quality-label）

- 類別：護城河標籤
- 提供者：本專案方法論整理
- 方法論：先以 ROIC 高於 WACC、毛利率與市佔穩定、現金流轉換、資產負債與盈利持續性建立標籤；再在訓練集上固定標籤與特徵，做樣本外驗證。標籤定義需在模型訓練前完成。
- 評分／輸出邏輯：這是模型治理規則，不是投資評級；標籤定義與特徵供應鏈會決定模型是否有效。
- 訓練標籤要求：護城河與長期質量標籤必須在訓練時就已定義；不可用未來股價、未來評級或事後結果貼標。

#### 偽代碼（中文註解）

```text
# 標籤必須在訓練時可得；避免使用未來股價、未來評級或事後結果
label = build_label(
    roic > wacc,
    persistent(gross_margin),
    stable(market_share),
    cash_conversion,
    balance_sheet,
    earnings_persistence
)
train = observations where label is available at training time
features = only information available at training time
model = fit(train, features)
validate(model, out_of_sample)
```

#### Pseudocode (English comments)

```text
# Labels must be available at training time; do not use future prices, future ratings, or retrospective outcomes
label = build_label(
    roic > wacc,
    persistent(gross_margin),
    stable(market_share),
    cash_conversion,
    balance_sheet,
    earnings_persistence
)
train = observations where label is available at training time
features = only information available at training time
model = fit(train, features)
validate(model, out_of_sample)
```

### PB-ROE 體系與殘差因子（model-valuation-pb-roe-residual）

- 類別：估值與安全邊際
- 提供者：中金公司
- 方法論：每個截面期以 PB 對 ROE 回歸，取殘差；殘差為負且幅度大，代表在同等 ROE 下 PB 系統性偏低。中金港股價值策略以 PB-ROE 篩選安全性資產；A 股實證顯示 PB 對 ROE 的線性解釋力可能只有約 1.3%，因此宜作篩選框架而非精確定價。
- 評分／輸出邏輯：這是篩選因子，不是精確定價；低殘差可能來自風險或會計扭曲。
- 訓練標籤要求：若用於訓練，殘差因子需按截面期與行業中性化；標籤只能用當時可得的 ROE 與 PB。

#### 偽代碼（中文註解）

```text
# 示意性截面回歸；實際窗口、行業中性化與權重需自行設定
for date in cross_sections:
    model = regress(PB, ROE, sample=date)
    residual = PB - predicted_PB(model)
    rank = sort(residual)
select = lowest_residual_bucket
```

#### Pseudocode (English comments)

```text
# Illustrative cross-sectional regression; set the window, industry neutrality, and weights yourself
for date in cross_sections:
    model = regress(PB, ROE, sample=date)
    residual = PB - predicted_PB(model)
    rank = sort(residual)
select = lowest_residual_bucket
```

### 歷史時序分位模型（model-valuation-historical-percentile）

- 類別：估值與安全邊際
- 提供者：華泰金工／廣發基金田文舟
- 方法論：對每檔股票取過去 3–5 年的 PE/PB 序列，計算當前值位於歷史分布的百分位。華泰金工在港股框架中強調，定價異質的市場用時序分位更能識別估值洼地；廣發基金田文舟也把歷史 PE/PB 分位作為規避周期高點的必要步驟。
- 評分／輸出邏輯：低分位可能反映基本面惡化；必須與質量、現金流與盈利趨勢結合。
- 訓練標籤要求：訓練時只能用當時可得的 rolling 窗口；不可把未來歷史分位回填到過去。

#### 偽代碼（中文註解）

```text
# 示意性時序分位
for stock in universe:
    for metric in [PE, PB]:
        window = trailing_3_to_5_years(stock, metric)
        percentile = rank(current(metric), window) / len(window)
    score = average(percentiles)
select = lowest score
```

#### Pseudocode (English comments)

```text
# Illustrative time-series percentile
for stock in universe:
    for metric in [PE, PB]:
        window = trailing_3_to_5_years(stock, metric)
        percentile = rank(current(metric), window) / len(window)
    score = average(percentiles)
select = lowest score
```

### 自由現金流估值模型（FCF/EV 與十年回本）（model-valuation-fcf-ev-payback）

- 類別：估值與安全邊際
- 提供者：廣發基金田文舟
- 方法論：計算 FCF/EV 與 EV/FCF 回本年數。田文舟的框架把估值低於 10 倍 FCF 列為第一類，10–15 倍但現金流有改善潛力列為第二類，並以十年回本作為安全邊際硬約束。
- 評分／輸出邏輯：10 倍 FCF 並非保證；周期高點 FCF 可能不可持續。
- 訓練標籤要求：FCF 與 EV 只能用當時可得的財報與市值；不可用未來現金流回填。

#### 偽代碼（中文註解）

```text
fcf_yield = fcf / ev
payback_years = ev / fcf
bucket = 1 if payback_years <= 10 else 2 if payback_years <= 15 else 3
```

#### Pseudocode (English comments)

```text
fcf_yield = fcf / ev
payback_years = ev / fcf
bucket = 1 if payback_years <= 10 else 2 if payback_years <= 15 else 3
```

### 清算價值與有形資產估值比率（model-valuation-liquidation-tangible-assets）

- 類別：估值與安全邊際
- 提供者：格雷厄姆式深度價值
- 方法論：先計算流動資產減總負債再除以市值；另以歸母淨資產扣除無形資產與商譽後作為分母，計算市值相對有形資產的倍數。兩者都是格雷厄姆式深度價值與下行保護的量化核心。
- 評分／輸出邏輯：清算價值是保守估計，實務變現可能低於帳面；清算比率大於 1 不是無風險。
- 訓練標籤要求：使用當時財報的資產負債表與市值；不可用未來出售價格或回填資產減值。

#### 偽代碼（中文註解）

```text
liquidation_ratio = (current_assets - total_liabilities) / market_value
tangible_ratio = market_value / (equity - intangibles - goodwill)
```

#### Pseudocode (English comments)

```text
liquidation_ratio = (current_assets - total_liabilities) / market_value
tangible_ratio = market_value / (equity - intangibles - goodwill)
```

### 盈利能力價值（EPV）（model-valuation-earnings-power-value）

- 類別：估值與安全邊際
- 提供者：國聯民生
- 方法論：先以多年平均或正常化營業利潤建立可持續盈利能力，再以資本成本資本化。國聯民生安全邊際組合以 EPV 作為內在價值估計，並選擇安全邊際最大的標的；若零增長下仍便宜，增長可視為期權。
- 評分／輸出邏輯：高安全邊際可能反映衰退；資本成本與正常化盈利需自行定義。
- 訓練標籤要求：正常化盈利只能使用當時可得的歷史數據；不可用未來盈利或未來股價。

#### 偽代碼（中文註解）

```text
normalized_earnings = average(normalized_operating_income)
epv = normalized_earnings / required_return
margin_of_safety = 1 - market_value / epv
```

#### Pseudocode (English comments)

```text
normalized_earnings = average(normalized_operating_income)
epv = normalized_earnings / required_return
margin_of_safety = 1 - market_value / epv
```

### 經營活動市盈率與 EV/EBITDA（model-valuation-operating-pe-ev-ebitda）

- 類別：估值與安全邊際
- 提供者：學術與實務
- 方法論：經營活動市盈率以經營利潤除以經營性淨資產市值；EV/EBITDA 以（市值＋有息負債−現金）/EBITDA 計算。兩者都嘗試把金融資產、投資收益與資本結構影響降到較低。
- 評分／輸出邏輯：沒有統一門檻；重資產、租賃與金融子公司會影響口徑。
- 訓練標籤要求：使用當時的營運資產、負債、現金與 EBITDA；不可用未來重組或剝離調整。

#### 偽代碼（中文註解）

```text
operating_pe = operating_market_value / operating_profit
ev_ebitda = (market_value + interest_bearing_debt - cash) / ebitda
```

#### Pseudocode (English comments)

```text
operating_pe = operating_market_value / operating_profit
ev_ebitda = (market_value + interest_bearing_debt - cash) / ebitda
```

### Piotroski F-Score（九信號財務品質評分）（model-quality-piotroski-f-score）

- 類別：財務質量與排雷
- 提供者：Piotroski
- 方法論：盈利信號包括 ROA>0、CFO>0、ROA 改善、CFO>ROA；槓桿與流動性包括負債下降、流動比率改善、沒有增發；運營效率包括毛利率改善、資產周轉改善。得分 0–9。
- 評分／輸出邏輯：高分不等於好投資；需與估值與商業模式一起看。
- 訓練標籤要求：每個信號只能用當時已公布的財報；不可用未來財報或重述數據。

#### 偽代碼（中文註解）

```text
signals = [roa > 0, cfo > 0, delta_roa > 0, cfo > roa,
           delta_leverage < 0, delta_current_ratio > 0,
           no_equity_issue, delta_gross_margin > 0,
           delta_asset_turnover > 0]
score = sum(signals)
```

#### Pseudocode (English comments)

```text
signals = [roa > 0, cfo > 0, delta_roa > 0, cfo > roa,
           delta_leverage < 0, delta_current_ratio > 0,
           no_equity_issue, delta_gross_margin > 0,
           delta_asset_turnover > 0]
score = sum(signals)
```

### Graham G-Score（防禦型質量評分）（model-quality-graham-g-score）

- 類別：財務質量與排雷
- 提供者：Graham
- 方法論：把格雷厄姆防禦型投資者的財務底線轉成 0–5 分；與 F-Score 互補，前者偏防禦與股息，後者偏財務改善信號。
- 評分／輸出邏輯：高分偏向防禦型資產；對高成長或無股息公司不友好。
- 訓練標籤要求：所有信號只能用當時已公布的三年歷史；不可用未來盈利或股息。

#### 偽代碼（中文註解）

```text
signals = [current_ratio >= 2,
           net_current_assets > long_term_debt,
           dividends_paid_3y,
           no_earnings_deficit_3y,
           eps_growth_3y >= 10]
score = sum(signals)
```

#### Pseudocode (English comments)

```text
signals = [current_ratio >= 2,
           net_current_assets > long_term_debt,
           dividends_paid_3y,
           no_earnings_deficit_3y,
           eps_growth_3y >= 10]
score = sum(signals)
```

### 現金牛／CFOR 分析體系（model-quality-cash-cow-cfor）

- 類別：財務質量與排雷
- 提供者：國聯民生
- 方法論：把自由現金流與營運資產、利潤與現金流轉化連結，形成現金牛組合的質量刻度；國聯民生「中證 800 現金牛組合」以 CFOR 作為核心。
- 評分／輸出邏輯：高 CFOR 可能來自資本開支不足；需看成長與再投資。
- 訓練標籤要求：使用當時的營運資產與自由現金流；不可用未來資本開支或現金流。

#### 偽代碼（中文註解）

```text
cfor = free_cash_flow / operating_assets
fcf_conversion = free_cash_flow / net_income
rank = sort(cfor, descending)
```

#### Pseudocode (English comments)

```text
cfor = free_cash_flow / operating_assets
fcf_conversion = free_cash_flow / net_income
rank = sort(cfor, descending)
```

### 毛利資產比（GP/Assets）（model-quality-gross-profit-assets）

- 類別：財務質量與排雷
- 提供者：Novy-Marx
- 方法論：Novy-Marx 提出的品質代理；毛利比淨利潤更難被費用操縱，對大盤股的預測力相對穩健。常與 F-Score、應計比率一起作 QARP 組件。
- 評分／輸出邏輯：高分不代表一定便宜；需與估值、增長與風險一起看。
- 訓練標籤要求：使用當時的營收、COGS 與總資產；不可用未來重述。

#### 偽代碼（中文註解）

```text
gp_assets = (revenue - cogs) / total_assets
```

#### Pseudocode (English comments)

```text
gp_assets = (revenue - cogs) / total_assets
```

### QARP（Quality-at-a-Reasonable-Price）（model-value-trap-qarp）

- 類別：價值陷阱規避
- 提供者：QARP 框架
- 方法論：先以 PE、PB 或 FCF/EV 篩出低估值池，再加入 ROIC、毛利率、應計比率與負債條件；常用 F-Score、GP/Assets、應計利潤作為元件。
- 評分／輸出邏輯：QARP 是流程而非單一公式；參數選擇會改變結果。
- 訓練標籤要求：所有質量信號只能用當時已公布資料；不可用未來股價或未來財務。

#### 偽代碼（中文註解）

```text
universe = low_valuation_pool
qualified = [stock for stock in universe if quality_score(stock) >= threshold]
rank = sort(qualified, by=value_and_quality)
```

#### Pseudocode (English comments)

```text
universe = low_valuation_pool
qualified = [stock for stock in universe if quality_score(stock) >= threshold]
rank = sort(qualified, by=value_and_quality)
```

### 特異度因子（Idiosyncratic Factor）（model-value-trap-idiosyncratic-factor）

- 類別：價值陷阱規避
- 提供者：南華基金黃志鋼
- 方法論：以個股報酬對市場報酬回歸，取殘差或特異度；南華基金黃志鋼在價值陷阱篩除中使用個股診斷與價量指標，並指出特異度因子可提高篩除有效性。
- 評分／輸出邏輯：特異度不是方向信號；高特異度可能代表風險，不是必然超額報酬。
- 訓練標籤要求：訓練時只能用當時可得的報酬與市場資料；不可用未來殘差。

#### 偽代碼（中文註解）

```text
for stock in universe:
    model = regress(stock_return, market_return)
    residual = stock_return - predicted(model)
    idiosyncratic = volatility(residual)
rank = sort(idiosyncratic)
```

#### Pseudocode (English comments)

```text
for stock in universe:
    model = regress(stock_return, market_return)
    residual = stock_return - predicted(model)
    idiosyncratic = volatility(residual)
rank = sort(idiosyncratic)
```

### 無形資產調整的帳面市值比（model-value-trap-intangible-adjusted-bp）

- 類別：價值陷阱規避
- 提供者：學術研究
- 方法論：把研發、品牌、軟體等無形投入資本化後加回帳面價值，或在帳面價值中調整無形資產；再除以市值。屬於價值陷阱規避中的會計口徑修正。
- 評分／輸出邏輯：調整後的 BP 更複雜，參數與行業差異大；不是單一正確答案。
- 訓練標籤要求：使用當時的研發、無形資產與帳面價值；不可用未來資本化或未來市值。

#### 偽代碼（中文註解）

```text
adjusted_book = book_equity + capitalised_intangibles
adjusted_bp = adjusted_book / market_value
```

#### Pseudocode (English comments)

```text
adjusted_book = book_equity + capitalised_intangibles
adjusted_bp = adjusted_book / market_value
```

### 紅利質量模型（紅利＋質量）（model-dividend-quality-model）

- 類別：紅利與股東回報
- 提供者：上證紅利質量指數
- 方法論：先篩高股息，再用盈利持續性、分紅穩定性、ROE 波動率與現金流質量過濾；上證紅利質量指數即以股利支付率、股息率、ROE 波動率等綜合篩選。
- 評分／輸出邏輯：靜態高股息可能是股價下跌的結果；可持續現金流才是真實回報。
- 訓練標籤要求：股息與盈利只能用當時已宣佈與已公布資料；不可用未來派息。

#### 偽代碼（中文註解）

```text
universe = high_dividend_pool
qualified = [stock for stock in universe if stable_dividends(stock) and earnings_quality(stock) and low_roe_volatility(stock)]
rank = sort(qualified, by=quality_and_yield)
```

#### Pseudocode (English comments)

```text
universe = high_dividend_pool
qualified = [stock for stock in universe if stable_dividends(stock) and earnings_quality(stock) and low_roe_volatility(stock)]
rank = sort(qualified, by=quality_and_yield)
```

### 分紅＋回購綜合回報率（model-dividend-plus-buyback-return）

- 類別：紅利與股東回報
- 提供者：廣發基金田文舟
- 方法論：以（現金分紅＋股份回購）/市值衡量股東總回報；田文舟以此檢驗企業回報股東的意願與能力。回購在低估時更具每股增厚效應。
- 評分／輸出邏輯：高回報率可能來自股價下跌或一次性特別股息；需看可持續性。
- 訓練標籤要求：只使用當時已公告的股息與回購；不可用未來回購計劃。

#### 偽代碼（中文註解）

```text
shareholder_return = (dividends + buybacks) / market_value
```

#### Pseudocode (English comments)

```text
shareholder_return = (dividends + buybacks) / market_value
```

### 股息保障倍數與現金流覆蓋（model-dividend-coverage-cash-flow）

- 類別：紅利與股東回報
- 提供者：學術與實務
- 方法論：以 FCF 或 CFO 除以現金股利；倍數越高代表股息越安全。需與資本開支、負債與派息政策一起看。
- 評分／輸出邏輯：高倍數代表安全邊際，但也可能是低派息或資本開支不足。
- 訓練標籤要求：使用當時的 FCF、CFO 與已宣派股息；不可用未來現金流。

#### 偽代碼（中文註解）

```text
fcf_coverage = free_cash_flow / dividends
cfo_coverage = operating_cash_flow / dividends
```

#### Pseudocode (English comments)

```text
fcf_coverage = free_cash_flow / dividends
cfo_coverage = operating_cash_flow / dividends
```

### 剩餘收益模型（RIM）（model-residual-income-model）

- 類別：剩餘收益與超額收益
- 提供者：Ohlson
- 方法論：V = BV + Σ[(NI − equity_discount_rate × prior_BV) / (1+equity_discount_rate)^t]。與護城河邏輯天然銜接：只有 ROE 持續高於資本成本，剩餘收益才為正。
- 評分／輸出邏輯：RIM 對帳面價值與會計政策敏感；無形資產與成長公司需調整。
- 訓練標籤要求：所有未來盈利與股權成本假設需在當時可得；不可用未來財報或未來股價。

#### 偽代碼（中文註解）

```text
value = book_value_t
for i in horizon:
    residual = net_income - equity_discount_rate * prior_book
    value += residual / (1 + equity_discount_rate) ** i
    book = prior_book + net_income - dividends
```

#### Pseudocode (English comments)

```text
value = book_value_t
for i in horizon:
    residual = net_income - equity_discount_rate * prior_book
    value += residual / (1 + equity_discount_rate) ** i
    book = prior_book + net_income - dividends
```

### 超額收益增長模型（AEG）（model-abnormal-earnings-growth-model）

- 類別：剩餘收益與超額收益
- 提供者：國聯民生
- 方法論：AEG 是盈利增長超過股權機會成本的部分；用 AEG/EP 作排序，再以股利再投資比率作第二層篩選。國聯民生報告稱該組合自 2014 年以來年化約 29.22%、夏普 1.16（報告結果，非本頁保證）。
- 評分／輸出邏輯：AEG 是模型排序，不是回報保證；報告績效可能來自特定樣本與期間。
- 訓練標籤要求：盈利與股價只能用當時可得資料；不可用未來盈利或未來報告績效。

#### 偽代碼（中文註解）

```text
aeg = earnings_t - equity_discount_rate * prior_earnings
rank = sort(aeg / price_or_ep)
second = sort(ranked, by=dividend_reinvestment_ratio)
```

#### Pseudocode (English comments)

```text
aeg = earnings_t - equity_discount_rate * prior_earnings
rank = sort(aeg / price_or_ep)
second = sort(ranked, by=dividend_reinvestment_ratio)
```

---

本檔案由設定頁的「匯出所有算法」產生。
