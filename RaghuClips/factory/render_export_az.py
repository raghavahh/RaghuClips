"""
Batch 1080x1920 @ 30fps Renderer, FFmpeg Studio Muxer & Auto-Exporter for A-Z "ఈ ఊర్లో..." Reels.
Usage:
  python render_export_az.py A B D F G H
"""
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(r"C:\PROJECTS\SHORTS PAGE")
RAW = ROOT / "VIDEOS RENDER" / "VIDEOS RAW"
OUT_FINAL = ROOT / "VIDEOS RENDER" / "OUTPUTS VIDEOS ONLY" / "SHORTS"
RENDER_CWD = RAW / "VASA_WARSHIP" / "render"
FACTORY = ROOT / "RaghuClips" / "factory"
sys.path.insert(0, str(FACTORY))
from build_ee_oorlo_az_dubs import EPISODES


def probe_duration(mp4: Path) -> float:
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(mp4)],
        capture_output=True, text=True, check=True,
    )
    return float(r.stdout.strip())


def render_and_export(letters):
    OUT_FINAL.mkdir(parents=True, exist_ok=True)
    for ch in letters:
        spec = EPISODES[ch]
        out_name = spec["out_name"]
        if len(out_name) > 100:
            raise ValueError(f"Filename >100 chars ({len(out_name)}): {out_name}")

        ep_dir = RAW / spec["folder"]
        frames_dir = ep_dir / "out" / "frames_1080p"
        audio_wav = ep_dir / "audio" / "mix_nomusic.wav"
        local_mp4 = ep_dir / "out" / "final_1080p.mp4"
        dest_mp4 = OUT_FINAL / out_name

        # Clean stale frames before fresh render
        if frames_dir.exists():
            shutil.rmtree(frames_dir)
        frames_dir.mkdir(parents=True, exist_ok=True)

        print(f"\n=== [{ch}] RENDERING {spec['folder']} (1080x1920 @ 30fps) ===", flush=True)
        subprocess.run(
            ["node", "render_episode.mjs", str(ep_dir), "EeAZShort", "frames"],
            cwd=str(RENDER_CWD),
            check=True,
        )

        # Detect Remotion zero-padded frame pattern (element-0000.jpeg or element-000.jpeg)
        sample = sorted(frames_dir.glob("element-*.jpeg"))
        if not sample:
            raise FileNotFoundError(f"No frames rendered in {frames_dir}")
        digits = len(sample[0].stem.split("-")[1])
        pat = str(frames_dir / f"element-%0{digits}d.jpeg")

        print(f"=== [{ch}] MUXING {len(sample)} frames + studio audio -> {out_name} ===", flush=True)
        subprocess.run(
            [
                "ffmpeg", "-y", "-v", "error",
                "-framerate", "30", "-i", pat,
                "-i", str(audio_wav),
                "-c:v", "libx264", "-crf", "17", "-preset", "medium", "-pix_fmt", "yuv420p",
                "-c:a", "aac", "-b:a", "256k",
                "-movflags", "+faststart", "-shortest",
                str(local_mp4),
            ],
            check=True,
        )

        shutil.copy2(local_mp4, dest_mp4)
        dur = probe_duration(dest_mp4)
        mb = dest_mp4.stat().st_size / (1024 * 1024)
        print(f"[EXPORTED {ch}] {out_name} | {dur:.2f}s | {mb:.1f} MB | name_len={len(out_name)}", flush=True)

        # Remove raw JPEG frame dump to keep disk clean
        shutil.rmtree(frames_dir, ignore_errors=True)


if __name__ == "__main__":
    letters = [a.upper() for a in sys.argv[1:]]
    if not letters:
        print("Usage: python render_export_az.py A B D ...")
        sys.exit(1)
    render_and_export(letters)
