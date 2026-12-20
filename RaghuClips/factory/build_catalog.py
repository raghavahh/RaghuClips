# -*- coding: utf-8 -*-
"""Compile & audit all 100 Telugu episodes (Ep #7 - #106 = 3.5 months of daily 7 PM videos)."""
import csv
import datetime
import json
from pathlib import Path

from catalog_part1 import PART1
from catalog_part2 import PART2
from catalog_part3 import PART3
from catalog_part4 import PART4

ROOT = Path(__file__).resolve().parent
OUT_JSON = ROOT / "catalog_100_telugu.json"
OUT_CSV = Path(r"C:\PROJECTS\SHORTS PAGE\VIDEOS RENDER\UPLOAD_SCHEDULE_3_MONTHS.csv")

ALL = PART1 + PART2 + PART3 + PART4
assert len(ALL) == 100, f"Expected 100 episodes, got {len(ALL)}"

seen_ids = set()
seen_nos = set()
start_date = datetime.date(2026, 12, 24)  # Ep #7 starts 24 Dec (21=Odyssey, 22=Shani, 23=Building90)

rows = []
for idx, ep in enumerate(ALL):
    ep_no = ep["epNo"]
    ep_id = ep["id"]
    assert ep_no not in seen_nos, f"Duplicate epNo {ep_no}"
    assert ep_id not in seen_ids, f"Duplicate id {ep_id}"
    assert len(ep["beatsTe"]) == 6, f"{ep_id} needs 6 beats"
    assert len(ep["shots"]) == 6, f"{ep_id} needs 6 shots"
    assert len(ep["uploadTitle100"]) <= 100, f"{ep_id} title > 100 chars"
    seen_nos.add(ep_no)
    seen_ids.add(ep_id)

    sched_date = start_date + datetime.timedelta(days=idx)
    ep["scheduleDateIST"] = f"{sched_date.isoformat()} 19:00 IST"
    rows.append({
        "EpNo": ep_no,
        "ScheduleIST": ep["scheduleDateIST"],
        "Category": ep["category"],
        "ID": ep_id,
        "UploadTitle100": ep["uploadTitle100"],
        "EnglishTitle": ep["titleEn"],
        "VideoPath": f"VIDEOS RENDER/VIDEOS RAW/EP{ep_no:03d}_{ep_id.upper()}/final/final.mp4",
    })

OUT_JSON.write_text(json.dumps(ALL, ensure_ascii=False, indent=2), encoding="utf-8")
OUT_CSV.parent.mkdir(parents=True, exist_ok=True)
with OUT_CSV.open("w", encoding="utf-8-sig", newline="") as cf:
    w = csv.DictWriter(cf, fieldnames=list(rows[0].keys()))
    w.writeheader()
    w.writerows(rows)

print(f"CATALOG AUDIT PASS: {len(ALL)} unique Telugu episodes (Ep #{ALL[0]['epNo']}..#{ALL[-1]['epNo']})")
print(f"Date coverage: {ALL[0]['scheduleDateIST']} -> {ALL[-1]['scheduleDateIST']} (100 consecutive days!)")
print(f"Saved JSON: {OUT_JSON}")
print(f"Saved Schedule CSV: {OUT_CSV}")
