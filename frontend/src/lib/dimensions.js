export const DIMENSIONS = [
  { key: "profitability", label: "盈利能力" },
  { key: "growth", label: "增長質量" },
  { key: "cashflow", label: "現金流" },
  { key: "balance_sheet", label: "資產負債" },
  { key: "moat", label: "護城河" },
  { key: "management", label: "管理層" },
  { key: "valuation", label: "估值" },
  { key: "transparency", label: "財報透明度" },
  { key: "risk", label: "風險韌性" },
];

export const DIMENSION_KEYS = DIMENSIONS.map((dimension) => dimension.key);

export const SCORE_WEIGHTS = {
  profitability: 15,
  growth: 15,
  cashflow: 15,
  balance_sheet: 10,
  moat: 15,
  management: 10,
  valuation: 10,
  transparency: 5,
  risk: 5,
};
