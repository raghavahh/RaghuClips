"""
Compiles all 14 Season 2 Cinema Action v2 "ఈ ఊర్లో..." Telugu 3D Shorts into a single
16:9 (1920x1080) mid-roll-eligible YouTube Long-Form compilation ("Vol 4") inside OUTPUTS VIDEOS ONLY/LONG VIDEOS/.
"""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(r"C:\PROJECTS\SHORTS PAGE")
OUT_SHORTS = ROOT / "VIDEOS RENDER" / "OUTPUTS VIDEOS ONLY" / "SHORTS"
OUT_LONG = ROOT / "VIDEOS RENDER" / "OUTPUTS VIDEOS ONLY" / "LONG VIDEOS"
RAW = ROOT / "VIDEOS RENDER" / "VIDEOS RAW"
COMPILER = ROOT / "RaghuClips" / "engine" / "compile_longform.py"
FACTORY = ROOT / "RaghuClips" / "factory"
sys.path.insert(0, str(FACTORY))
from build_season2_action import SEASON2

if __name__ == "__main__":
    out_filename = "14 Ee Oorlo In This Town Telugu 3D Action Stories Vol 4 #TeluguStories #RaghuClips.mp4"
    assert len(out_filename) <= 100, f"Filename >100 chars: {len(out_filename)}"
    work_dir = RAW / "LONGFORM_EE_OORLO_VOL4_S2"
    work_dir.mkdir(parents=True, exist_ok=True)
    OUT_LONG.mkdir(parents=True, exist_ok=True)

    chapters = []
    for ep_id, spec in SEASON2.items():
        p = OUT_SHORTS / spec["out_name"]
        if not p.exists():
            raise FileNotFoundError(f"Missing Season 2 Short [{ep_id}]: {p}")
        chapters.append({"path": str(p), "title_te": spec["title_te"], "title_en": spec["title_en"]})

    cfg_path = work_dir / "compilation.json"
    cfg_path.write_text(json.dumps({"card_duration_sec": 2.2, "end_screen_sec": 6.0, "chapters": chapters}, ensure_ascii=False, indent=2), encoding="utf-8")
    out_mp4 = OUT_LONG / out_filename
    chapters_txt = work_dir / "chapters_timestamps.txt"

    subprocess.run(
        ["python", str(COMPILER), "--config", str(cfg_path), "--out", str(out_mp4), "--chapters-out", str(chapters_txt)],
        check=True,
    )
    mb = out_mp4.stat().st_size / (1024 * 1024)
    print(f"[LONGFORM VOL 4 READY] {out_filename} ({mb:.1f} MB, len={len(out_filename)})", flush=True)
