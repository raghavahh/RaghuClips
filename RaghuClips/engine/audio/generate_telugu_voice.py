# RaghuClips · Native Telugu Studio Voiceover + Exact Word-Boundary Generator
# Generates natural conversational Telugu voiceover (te-IN-MohanNeural or te-IN-ShrutiNeural)
# AND saves exact Telugu Unicode word-level timestamps into voice/words_tts.json!
#
# Usage:
#   python generate_telugu_voice.py <episode_dir> "<telugu_script_text_or_txt_file>" [voice] [rate]
# Example:
#   python generate_telugu_voice.py "VIDEOS RENDER/VIDEOS RAW/MY_SHORT" script_te.txt te-IN-MohanNeural +10%
import asyncio
import json
import os
import sys
import edge_tts

DEFAULT_VOICE = "te-IN-MohanNeural"  # Energetic male Telugu narrator (alt: te-IN-ShrutiNeural)
DEFAULT_RATE = "+8%"                 # Crisp 35-40s Shorts pacing


async def synth(text: str, mp3_path: str, words_path: str, voice: str, rate: str) -> None:
    comm = edge_tts.Communicate(text=text, voice=voice, rate=rate, boundary="WordBoundary")
    words = []
    with open(mp3_path, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start_s = chunk["offset"] / 10_000_000.0
                dur_s = chunk["duration"] / 10_000_000.0
                tok = str(chunk["text"]).strip()
                if tok:
                    words.append({
                        "w": tok,
                        "t": round(start_s, 3),
                        "e": round(start_s + max(0.06, dur_s), 3),
                    })
    with open(words_path, "w", encoding="utf-8") as wf:
        json.dump(words, wf, ensure_ascii=False, indent=2)
    print(f"TELUGU VOICE SAVED: {mp3_path} ({len(words)} Telugu words -> {words_path})")


def main() -> None:
    if len(sys.argv) < 3:
        print("Usage: python generate_telugu_voice.py <episode_dir> <text_or_file.txt> [voice] [rate]")
        sys.exit(1)

    ep_dir = sys.argv[1]
    text_arg = sys.argv[2]
    voice = sys.argv[3] if len(sys.argv) > 3 else DEFAULT_VOICE
    rate = sys.argv[4] if len(sys.argv) > 4 else DEFAULT_RATE

    if os.path.isfile(text_arg):
        with open(text_arg, "r", encoding="utf-8") as tf:
            text = tf.read().strip()
    else:
        text = text_arg.strip()

    v_dir = os.path.join(ep_dir, "voice")
    os.makedirs(v_dir, exist_ok=True)
    mp3_path = os.path.join(v_dir, "voice_raw.mp3")
    words_path = os.path.join(v_dir, "words_tts.json")

    asyncio.run(synth(text, mp3_path, words_path, voice, rate))


if __name__ == "__main__":
    main()
