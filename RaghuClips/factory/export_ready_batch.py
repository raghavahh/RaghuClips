# -*- coding: utf-8 -*-
"""
Export User-Approved Videos into 'VIDEOS RENDER/OUTPUTS VIDEOS ONLY/'
with clean Windows-safe <=100-character Telugu upload filenames!
ONLY run after explicit user approval per project rules.
"""
import argparse
import json
import re
import shutil
from pathlib import Path

ROOT = Path(r"C:\PROJECTS\SHORTS PAGE")
CATALOG = ROOT / "RaghuClips" / "factory" / "catalog_100_telugu.json"
RAW_DIR = ROOT / "VIDEOS RENDER" / "VIDEOS RAW"
OUT_DIR = ROOT / "VIDEOS RENDER" / "OUTPUTS VIDEOS ONLY"


def safe_filename(title: str, max_len: int = 96) -> str:
    # Remove Windows forbidden filename chars & emojis that break FAT/NTFS tools if needed
    cleaned = re.sub(r'[<>:"/\\|?*]+', "", title).strip()
    cleaned = re.sub(r"\s+", " ", cleaned)
    if len(cleaned) > max_len:
        cleaned = cleaned[:max_len].rstrip()
    return cleaned + ".mp4"


def main() -> None:
    parser = argparse.ArgumentParser(description="Move/copy approved videos to OUTPUTS VIDEOS ONLY/")
    parser.add_argument("--start", type=int, default=7)
    parser.add_argument("--end", type=int, default=106)
    parser.add_argument("--include-handcrafted", action="store_true", help="Include Shani, Building90 & LongForm Vol 1")
    parser.add_argument("--include-longforms", action="store_true", help="Include compiled 16:9 LongForm Vol MP4s")
    args = parser.parse_args()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    copied = 0

    if args.include_handcrafted:
        hc = [
            (
                RAW_DIR / "SHANI_SHINGNAPUR_TELUGU_1MIN" / "final" / "final.mp4",
                "3000 ఇళ్ళు ఒక్క తలుపూ లేదు శని సింగనాపూర్ #telugushorts #raghuclips",
            ),
            (
                RAW_DIR / "BUILDING_TURNED_90_TELUGU_1MIN" / "final" / "final.mp4",
                "లోపల 600 మంది ఉండగానే బిల్డింగ్ 90 డిగ్రీలు తిప్పేశారు #telugushorts #raghuclips",
            ),
            (
                RAW_DIR / "LONGFORM_VOL1_TELUGU" / "final" / "final_longform_1080p.mp4",
                "ఎవరూ నమ్మని 6 నిజమైన అద్భుత కథలు 3D Telugu Vol 1 #raghuclips",
            ),
        ]
        for src, title in hc:
            if src.exists():
                dst = OUT_DIR / safe_filename(title)
                shutil.copy2(src, dst)
                print(f"EXPORTED: {dst.name} ({src.stat().st_size / 1e6:.1f} MB)")
                copied += 1

    catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
    for ep in catalog:
        if not (args.start <= ep["epNo"] <= args.end):
            continue
        src = RAW_DIR / f"EP{ep['epNo']:03d}_{ep['id'].upper()}" / "final" / "final.mp4"
        if src.exists() and src.stat().st_size > 1_000_000:
            dst = OUT_DIR / safe_filename(ep["uploadTitle100"])
            shutil.copy2(src, dst)
            print(f"EXPORTED EP{ep['epNo']:03d}: {dst.name} ({src.stat().st_size / 1e6:.1f} MB)")
            copied += 1

    if args.include_longforms:
        for lf in sorted(RAW_DIR.glob("LONGFORM_VOL*_TELUGU/final/vol*_longform_1080p.mp4")):
            m = re.search(r"vol(\d+)", lf.name)
            vno = int(m.group(1)) if m else 2
            dst = OUT_DIR / safe_filename(f"ఎవరూ నమ్మని 8 నిజమైన అద్భుత కథలు 3D Telugu Vol {vno} #raghuclips")
            shutil.copy2(lf, dst)
            print(f"EXPORTED LONGFORM VOL {vno:02d}: {dst.name} ({lf.stat().st_size / 1e6:.1f} MB)")
            copied += 1

    print(f"\nTOTAL EXPORTED TO OUTPUTS VIDEOS ONLY: {copied} video(s)")


if __name__ == "__main__":
    main()
