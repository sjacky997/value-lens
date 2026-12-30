const COMPANY_NAME_EN = {
  "中電控股": "CLP Holdings",
  "匯豐控股": "HSBC Holdings",
  "電能實業": "Power Assets Holdings",
  "新鴻基地產": "Sun Hung Kai Properties",
  "港鐵公司": "MTR Corporation",
  "東方海外國際": "Orient Overseas (International)",
  "香港交易所": "HKEX",
  "浙江滬杭甬": "Zhejiang Expressway",
  "騰訊控股": "Tencent Holdings",
  "中國海洋石油": "CNOOC",
  "中國移動": "China Mobile",
  "新天綠色能源": "China Suntien Green Energy",
  "中芯國際": "SMIC",
  "長江基建集團": "CK Infrastructure Holdings",
  "中國神華": "China Shenhua Energy",
  "比亞迪股份": "BYD Company",
  "小米集團-W": "Xiaomi Corporation",
  "中遠海控": "COSCO Shipping Holdings",
  "中國人壽": "China Life Insurance",
  "紫金礦業": "Zijin Mining",
  "Global X 恒指成份股備兌認購期權主動型 ETF": "Global X HSI Components Covered Call Active ETF",
  "兗煤澳大利亞": "Yancoal Australia",
  "香港電訊-SS": "HKT Trust and HKT",
  "阿里巴巴-W": "Alibaba Group",
  "北大荒": "Beidahuang",
  "魚躍醫療": "Yuwell Medical",
};

const MARKET_NAME_EN = {
  "恒生指數": "Hang Seng Index",
  "上證綜合指數": "Shanghai Composite Index",
};

export function companyDisplayName(company, lang) {
  if (!company) return "";
  if (lang === "en") return COMPANY_NAME_EN[company.name] ?? company.name;
  return company.name;
}

export function marketDisplayName(item, lang) {
  if (!item) return "";
  if (lang === "en") return MARKET_NAME_EN[item.name] ?? item.name;
  return item.name;
}
