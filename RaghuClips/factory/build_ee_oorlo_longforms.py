"""
Compiles all 26 A-Z "ఈ ఊర్లో..." ("Ee Oorlo...") Telugu 3D Shorts into TWO 10-minute 16:9 (1920x1080)
YouTube Long-Form compilations (mid-roll ad eligible, 4,000 watch-hour accelerators!) + YouTube chapter timestamps:
  - Vol 2 (A-M, 13 episodes): 13 Ee Oorlo In This Town Telugu 3D Stories A to M Vol 2 #TeluguStories #RaghuClips.mp4
  - Vol 3 (N-Z, 13 episodes): 13 Ee Oorlo In This Town Telugu 3D Stories N to Z Vol 3 #TeluguStories #RaghuClips.mp4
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
from build_ee_oorlo_az_dubs import EPISODES

EXISTING_4 = {
    "C": "Ee Oorlo Walk Only On Your Color Gold Shoes Telugu #Shorts #TeluguStories #RaghuClips.mp4",
    "E": "Ee Oorlo Everybody Parties Except Me HUSS Telugu #Shorts #TeluguStories #RaghuClips.mp4",
    "L": "Ee Oorlo Lying Turns Off Streetlights Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
    "M": "Ee Oorlo Minutes in Bank Grandma Love Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
}

TITLES = {
    "A": ("13 ఏళ్ళు దాటని ఊరు", "Age Freeze - Nobody Turns 13"),
    "B": ("అర్ధరాత్రి 12 గంటల బస్సు", "Midnight Bus For Lost Things"),
    "C": ("కలర్ టైల్స్ మీదే నడవాలి", "Walk Only On Your Color"),
    "D": ("సాయంత్రం 6 తర్వాత కర్ఫ్యూ", "Never Go Outside After 6 PM"),
    "E": ("అందరూ పార్టీల్లో ఒక్క నేను తప్ప", "Everybody Parties Except Me HUSS"),
    "F": ("అందరికీ 1 మిలియన్ ఫాలోవర్స్", "Everyone Famous Except Me"),
    "G": ("ప్రతి గంటకు గ్రావిటీ తలకిందులు", "Gravity Flips Every Hour"),
    "H": ("హస్స్ చేయడం ఇల్లీగల్", "Hard Work HUSS Is Illegal"),
    "I": ("నన్ను ఎవరూ చూడలేరు", "Invisible Boy Suspect Twist"),
    "J": ("నుదుటి మీద జాబ్ రాసి ఉంటుంది", "Job Written On Forehead"),
    "K": ("రెండుసార్లు తడితే తలుపు తీయొద్దు", "Never Open On Two Knocks"),
    "L": ("అబద్ధం చెప్తే లైట్లు ఆరిపోతాయి", "Lying Turns Off Streetlights"),
    "M": ("బ్యాంక్ లో బతికే నిమిషాలు", "Minutes In The Bank Grandma"),
    "N": ("ఒక్కడు కూడా సీరియస్ కాదు", "Nobody Locked In Except Me"),
    "O": ("ఒక్క ముక్క తింటే పవర్స్", "One Bite Gives You Powers"),
    "P": ("అదృష్టాన్ని డబ్బుతో కొనాలి", "This Town Makes You Pay For Luck"),
    "Q": ("రోజుకు 100 మాటలే కోటా", "100 Words Per Day Quota"),
    "R": ("నీ రూల్ నువ్వే పెట్టుకో", "Everyone Gets Their Own Rule"),
    "S": ("నీడను వెనక్కి తిరిగి చూడొద్దు", "Never Look At Your Shadow"),
    "T": ("ఆగకుండా నడిచే ట్రైన్ ఊరు", "We Live On An Endless Train"),
    "U": ("బంగారం 10 రూపాయలు చెత్త కోటి", "Trash Worth Millions Gold Cheap"),
    "V": ("రాత్రి 3 గంటలకు పలకొద్దు", "Never Answer Your Name At 3 AM"),
    "W": ("ఒంటరిగా నడిస్తే 10 సెకన్లు", "Walking Alone Is Deadly"),
    "X": ("ఆలోచనలు తల పైన కనిపిస్తాయి", "Thoughts Float Above Head"),
    "Y": ("ఐదేళ్ళుగా అదే మంగళవారం", "Same Tuesday For 5 Years"),
    "Z": ("ముందు నిద్రపోతే మాయమైపోతారు", "First To Fall Asleep Disappears"),
}


def mp4_for(letter: str) -> Path:
    name = EXISTING_4[letter] if letter in EXISTING_4 else EPISODES[letter]["out_name"]
    return OUT_SHORTS / name


def build_vol(vol_name: str, letters: list[str], out_filename: str):
    assert len(out_filename) <= 100, f"Filename too long ({len(out_filename)}): {out_filename}"
    work_dir = RAW / vol_name
    work_dir.mkdir(parents=True, exist_ok=True)
    chapters = []
    for ch in letters:
        p = mp4_for(ch)
        if not p.exists():
            raise FileNotFoundError(f"Missing Short [{ch}]: {p}")
        te, en = TITLES[ch]
        chapters.append({"path": str(p), "title_te": te, "title_en": en})

    cfg_path = work_dir / "compilation.json"
    cfg_path.write_text(json.dumps({"card_duration_sec": 2.2, "end_screen_sec": 6.0, "chapters": chapters}, ensure_ascii=False, indent=2), encoding="utf-8")
    OUT_LONG.mkdir(parents=True, exist_ok=True)
    out_mp4 = OUT_LONG / out_filename
    chapters_txt = work_dir / "chapters_timestamps.txt"

    subprocess.run(
        ["python", str(COMPILER), "--config", str(cfg_path), "--out", str(out_mp4), "--chapters-out", str(chapters_txt)],
        check=True,
    )
    mb = out_mp4.stat().st_size / (1024 * 1024)
    print(f"[LONGFORM READY] {out_filename} ({mb:.1f} MB, len={len(out_filename)})", flush=True)


if __name__ == "__main__":
    build_vol(
        "LONGFORM_EE_OORLO_VOL2_AM",
        list("ABCDEFGHIJKLM"),
        "13 Ee Oorlo In This Town Telugu 3D Stories A to M Vol 2 #TeluguStories #RaghuClips.mp4",
    )
    build_vol(
        "LONGFORM_EE_OORLO_VOL3_NZ",
        list("NOPQRSTUVWXYZ"),
        "13 Ee Oorlo In This Town Telugu 3D Stories N to Z Vol 3 #TeluguStories #RaghuClips.mp4",
    )
