import pytest

from app.scoring import DIMENSIONS, WEIGHTS, compute_total_score


def test_weights_sum_to_100():
    assert sum(WEIGHTS.values()) == 100
    assert set(WEIGHTS) == set(DIMENSIONS)


def test_total_score_matches_manual_calculation():
    scores = {dimension: 80 for dimension in DIMENSIONS}
    scores["valuation"] = 60
    # 八個維度共 90 分權重、估值 10 分權重
    assert compute_total_score(scores) == 78.0


def test_missing_dimension_is_rejected():
    scores = {dimension: 80 for dimension in DIMENSIONS if dimension != "moat"}
    with pytest.raises(ValueError, match="missing|缺少"):
        compute_total_score(scores)


def test_out_of_range_is_rejected():
    scores = {dimension: 80 for dimension in DIMENSIONS}
    scores["risk"] = 120
    with pytest.raises(ValueError):
        compute_total_score(scores)
