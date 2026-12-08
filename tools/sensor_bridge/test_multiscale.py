from multiscale import find_singularities
from orb_live import parse_singularities

J = lambda la, lo, d: {"delay_min": d, "lat": la, "lon": lo}

def test_local_singularity_vs_busy_background():
    one = [J(53.4364, 9.9248, 25)]
    got = find_singularities(one, complete=True)
    assert len(got) == 1 and got[0]["status"] == "LOCAL_SINGULARITY" and got[0]["macro_background_min"] == 0
    # рядом (в том же макро-гексагоне) много других пробок -> фон не спокоен -> не сингулярность
    busy = one + [J(53.4364 + 0.004 * k, 9.9248, 12) for k in range(1, 4)]
    assert find_singularities(busy, complete=True) == []

def test_incomplete_and_missing_data_say_nothing():
    assert find_singularities([J(53.4, 9.9, 30)], complete=False) == []
    assert find_singularities([{"delay_min": None, "lat": 53.4, "lon": 9.9}, {"delay_min": 30}], complete=True) == []
    assert parse_singularities({"sources_ok": 3, "sources_total": 4, "jams": [J(53.4, 9.9, 30)]}) == []
