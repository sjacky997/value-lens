"""評分維度與總分計算。

九大維度皆為 0–100，分數越高代表該維度表現越好。
其中 `risk` 代表「風險韌性」：分數越高，代表風險越低、財務與營運韌性越強。

權重來自 docs/plan.md 附錄 17.1，合計 100。
"""

from __future__ import annotations

from typing import Mapping

DIMENSIONS: tuple[str, ...] = (
    "profitability",
    "growth",
    "cashflow",
    "balance_sheet",
    "moat",
    "management",
    "valuation",
    "transparency",
    "risk",
)

WEIGHTS: dict[str, float] = {
    "profitability": 15,
    "growth": 15,
    "cashflow": 15,
    "balance_sheet": 10,
    "moat": 15,
    "management": 10,
    "valuation": 10,
    "transparency": 5,
    "risk": 5,
}

DIMENSION_LABELS: dict[str, str] = {
    "profitability": "盈利能力",
    "growth": "增長質量",
    "cashflow": "現金流",
    "balance_sheet": "資產負債",
    "moat": "護城河",
    "management": "管理層",
    "valuation": "估值",
    "transparency": "財報透明度",
    "risk": "風險韌性",
}

CONCLUSIONS: tuple[str, ...] = ("strong_buy", "buy", "hold", "avoid")


def compute_total_score(scores: Mapping[str, float]) -> float:
    """依固定權重計算總分（0–100，四捨五入至小數一位）。"""
    missing = [d for d in DIMENSIONS if d not in scores]
    if missing:
        raise ValueError(f"缺少評分維度: {', '.join(missing)}")

    weighted = 0.0
    for dimension in DIMENSIONS:
        value = float(scores[dimension])
        if not 0 <= value <= 100:
            raise ValueError(f"{dimension} 必須介於 0–100，收到 {value}")
        weighted += value * WEIGHTS[dimension]

    return round(weighted / sum(WEIGHTS.values()), 1)
