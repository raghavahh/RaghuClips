# -*- coding: utf-8 -*-
"""Generate crisp High-CTR 1280x720 YouTube Thumbnails for ALL Long-Form Compilations (Vol 02 - Vol 11)."""
import json
import os
import subprocess
import tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

RAW_DIR = Path(r"C:\PROJECTS\SHORTS PAGE\VIDEOS RENDER\VIDEOS RAW")
AVATAR = Path(r"C:\Users\ragha\.gemini\antigravity\brain\cd7b4759-012e-45d4-9718-c16a923a4522\raghu_clips_avatar_v3_1797701302184.jpg")

W, H = 1280, 720
INK = (18, 12, 10, 255)

VOL_SUBTITLES = {
    2: "KODINHI TWINS • -67°C VILLAGE • BURNING TOWN",
    3: "KAILASA TEMPLE • LEPAKSHI • MAGNETIC HILL",
    4: "VOLCANO ISLAND • HAMPI PILLARS • GREAT WALL",
    5: "MOLASSES FLOOD • EIFFEL SCAM • TITANIC KEY",
    6: "EMU WAR • HOOVER DAM • CABBAGE CART ARMY",
    7: "DB COOPER • BANK TUNNEL • LOTTERY SCAM",
    8: "FREE FLIGHTS • ZERO FIR • MONA LISA HEIST",
    9: "IMEI TRACKING • CHEQUE LAW • PINK PRISON",
    10: "SPACE TOILET • LIGHTNING JET • BRAIN ZONE",
    11: "INDUS SEWERS • PAINKILLERS • SARAGARHI 21",
}


def load_font(size: int):
    for p in (r"C:\Windows\Fonts\seguibl.ttf", r"C:\Windows\Fonts\ariblk.ttf", r"C:\Windows\Fonts\impact.ttf"):
        if os.path.exists(p):
            return ImageFont.truetype(p, size=size)
    return ImageFont.load_default()


def crop_fill(im: Image.Image, tw: int, th: int, y_bias: float = 0.5) -> Image.Image:
    iw, ih = im.size
    scale = max(tw / iw, th / ih)
    nw, nh = int(iw * scale), int(ih * scale)
    r = im.resize((nw, nh), Image.Resampling.LANCZOS)
    x0 = (nw - tw) // 2
    y0 = int((nh - th) * y_bias)
    return r.crop((x0, y0, x0 + tw, y0 + th))


def extract_frame(mp4: Path, out_jpg: Path, t_sec: float = 4.0) -> None:
    subprocess.run(
        [
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-ss", f"{t_sec:.1f}", "-i", str(mp4), "-frames:v", "1", str(out_jpg),
        ],
        check=True,
    )


def build_thumb(vol_no: int, cfg_path: Path, out_png: Path) -> None:
    cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
    chapters = cfg["chapters"]
    left_mp4 = Path(chapters[0]["path"])
    right_mp4 = Path(chapters[min(2, len(chapters) - 1)]["path"])
    count = len(chapters)

    with tempfile.TemporaryDirectory() as tmp:
        l_jpg = Path(tmp) / "l.jpg"
        r_jpg = Path(tmp) / "r.jpg"
        extract_frame(left_mp4, l_jpg, 4.0)
        extract_frame(right_mp4, r_jpg, 4.0)

        canvas = Image.new("RGBA", (W, H), (14, 28, 48, 255))
        canvas.paste(crop_fill(Image.open(l_jpg).convert("RGBA"), 640, H, 0.48), (0, 0))
        canvas.paste(crop_fill(Image.open(r_jpg).convert("RGBA"), 640, H, 0.48), (640, 0))

        # True alpha-composited bottom scrim
        scrim = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        sd = ImageDraw.Draw(scrim)
        for y in range(440, H):
            a = int(230 * (((y - 440) / (H - 440)) ** 1.25))
            sd.line([(0, y), (W, y)], fill=(8, 14, 28, a))
        canvas = Image.alpha_composite(canvas, scrim)
        draw = ImageDraw.Draw(canvas, "RGBA")

        # Center gold divider + outer border
        draw.rectangle([634, 0, 646, H], fill=(246, 200, 81, 255))
        draw.line([(634, 0), (634, H)], fill=INK, width=4)
        draw.line([(646, 0), (646, H)], fill=INK, width=4)
        draw.rectangle([0, 0, W - 1, H - 1], outline=(246, 200, 81, 255), width=14)

        # Top-left badge
        f_badge = load_font(32)
        badge_txt = f"TELUGU 3D  •  VOL {vol_no}"
        draw.rounded_rectangle([28, 26, 405, 86], radius=16, fill=(220, 38, 38, 255), outline=INK, width=5)
        draw.text((48, 36), badge_txt, font=f_badge, fill=(255, 252, 240, 255), stroke_width=3, stroke_fill=INK)

        # Top-right circular RaghuClips avatar
        if AVATAR.exists():
            av = Image.open(AVATAR).convert("RGBA").resize((126, 126), Image.Resampling.LANCZOS)
            mask = Image.new("L", (126, 126), 0)
            ImageDraw.Draw(mask).ellipse([0, 0, 126, 126], fill=255)
            draw.ellipse([W - 168, 22, W - 22, 168], fill=INK)
            draw.ellipse([W - 161, 29, W - 29, 161], fill=(246, 200, 81, 255))
            canvas.paste(av, (W - 158, 32), mask)

        # Main CTR headline + subtitle
        f_big = load_font(90)
        f_sub = load_font(34)
        line1 = f"{count} CRAZY TRUE STORIES!"
        b1 = draw.textbbox((0, 0), line1, font=f_big, stroke_width=8)
        w1 = b1[2] - b1[0]
        draw.text(((W - w1) // 2, 518), line1, font=f_big, fill=INK, stroke_width=10, stroke_fill=INK)
        draw.text(((W - w1) // 2, 510), line1, font=f_big, fill=(255, 214, 72, 255), stroke_width=8, stroke_fill=INK)

        line2 = VOL_SUBTITLES.get(vol_no, "TRUE HISTORY • MYSTERIES • 3D IN TELUGU")
        b2 = draw.textbbox((0, 0), line2, font=f_sub, stroke_width=4)
        w2 = b2[2] - b2[0]
        draw.text(((W - w2) // 2, 628), line2, font=f_sub, fill=(255, 252, 244, 255), stroke_width=4, stroke_fill=INK)

        canvas.convert("RGB").save(out_png, "PNG", optimize=True)
        print(f"THUMBNAIL SAVED: {out_png} ({out_png.stat().st_size / 1024:.0f} KB)")


def main() -> None:
    for v in range(2, 12):
        vol_dir = RAW_DIR / f"LONGFORM_VOL{v:02d}_TELUGU"
        cfg = vol_dir / "config.json"
        if cfg.exists():
            build_thumb(v, cfg, vol_dir / f"thumbnail_vol{v:02d}_1280x720.png")


if __name__ == "__main__":
    main()
