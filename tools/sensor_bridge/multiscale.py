"""20. Межмасштабный разрыв: микро-гексагон h3 против родительского макро-гексагона.

Пробки (id, lat, lon, delay_min) -> сетка h3 разрешения 9 (микро) и 7 (макро).
LOCAL_SINGULARITY: в микро-ячейке задержка >= micro_min, а остальные пробки в том же макро-гексагоне
вместе дают не больше calm_max минут: на крупной сетке «всё спокойно», внутри узла уже нет.
Нет данных != 0: если источники прочитаны не все (complete=False), ничего не утверждаем.
"""
from __future__ import annotations
from collections import defaultdict
import h3

def find_singularities(items: list[dict], complete: bool, micro_res: int = 9, macro_res: int = 7,
                       micro_min: float = 15, calm_max: float = 5) -> list[dict]:
    if not complete:
        return []
    micro = defaultdict(float)  # ячейка res 9 -> самая большая задержка
    for i in items:
        d, la, lo = i.get("delay_min"), i.get("lat"), i.get("lon")
        if d is None or la is None or lo is None:
            continue  # нет координат или задержки: не угадываем
        c = h3.latlng_to_cell(la, lo, micro_res)
        micro[c] = max(micro[c], float(d))
    macro_total = defaultdict(float)
    for c, d in micro.items():
        macro_total[h3.cell_to_parent(c, macro_res)] += d
    out = []
    for c, d in micro.items():
        parent = h3.cell_to_parent(c, macro_res)
        background = macro_total[parent] - d  # остальные пробки в том же макро-гексагоне
        if d >= micro_min and background <= calm_max:
            out.append({"status": "LOCAL_SINGULARITY", "h3_micro": c, "h3_macro": parent,
                        "micro_delay_min": d, "macro_background_min": round(background, 1),
                        "gradient_min": round(d - background, 1),
                        "meaning": "В одном узле тяжело, вокруг спокойно: усреднённая картина это скрывает."})
    return sorted(out, key=lambda x: -x["gradient_min"])
