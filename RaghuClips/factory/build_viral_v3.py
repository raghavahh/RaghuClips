"""
RaghuClips Viral Engine v3 Flagship Builder (V3_01 - V3_05):
  - 5 Completely Unique 3D Sets (Tea Stall Street, School Classroom, Midnight Rainy Porch, Time-Bank Vault, Spotlight Arena)
  - 0.02s Instant Sub-Bass Vine Boom + Rapid 1.8s Whip-Cut Whooshes + Zero-Dead-Air 0.04s Pauses
  - Telugu Comment-Bait + Seamless Auto-Replay Loop -> Targets 75%+ Stayed-to-Watch & 110%+ AVD!
  - Exports straight into OUTPUTS VIDEOS ONLY/SHORTS/V3_VIRAL_TOP5/ + UPLOAD_TITLES_TELUGU.txt
"""
import asyncio
import json
import shutil
import subprocess
import sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile

ROOT = Path(r"C:\PROJECTS\SHORTS PAGE")
RAW = ROOT / "VIDEOS RENDER" / "VIDEOS RAW"
OUT_V3 = ROOT / "VIDEOS RENDER" / "OUTPUTS VIDEOS ONLY" / "SHORTS" / "V3_VIRAL_TOP5"
RENDER_CWD = RAW / "VASA_WARSHIP" / "render"
ENGINE_AUDIO = ROOT / "RaghuClips" / "engine" / "audio"
sys.path.insert(0, str(ENGINE_AUDIO))
import expressive_telugu_dub as DUB
import sfx_gen as S
import dsp as D

V3_EPISODES = {
    "V3_01": {
        "folder": "V3_01_DEATH_TIMER_5SEC",
        "out_name": "V3_01 Ee Oorlo 5 Seconds Left On Head Timer Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "yt_title": "ఈ ఊర్లో తల పైన 5 సెకన్లే మిగిలాయి! 😱 చివరి సెకనులో ఏం జరిగిందంటే… #telugushorts #raghuclips",
        "kind": "countdown",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.04, "text": "ఈ ఊర్లో నువ్వు ఎప్పుడు చనిపోతావో తల పైన టైమర్ కనిపిస్తుంది! కానీ నాకు కేవలం ఐదు సెకన్లే మిగిలాయి!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.04, "text": "టీ కొట్టు దగ్గర ఉన్న రిచ్ అబ్బాయి తల పైన తొంభై తొమ్మిది ఏళ్ళు అని మెరుస్తోంది! వాడు నన్ను చూసి నవ్వాడు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.04, "text": "నాలుగు… మూడు… రెండు… అప్పుడే ఓ వేగంగా వస్తున్న ఆటో ఓ చిన్న బాబు వైపు దూసుకొచ్చింది!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.04, "text": "నేను ఎలాగూ చనిపోతాను కదా అని ఆ బాబుని పక్కకి తోసేశాను! నా టైమర్ సరిగ్గా జీరో అయింది!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.04, "text": "కానీ మరుసటి క్షణం నా టైమర్ బంగారంలా మెరిసి ఎనభై ఏళ్ళకి రీసెట్ అయింది! ఒక ప్రాణం కాపాడితే టైమ్ మళ్ళీ పెరుగుతుంది!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.03, "text": "మీ తల పైన ఐదు సెకన్లు ఉంటే మీరు ఏం చేస్తారు? కామెంట్ చేసి సబ్‌స్క్రైబ్ చేయండి! ఎందుకంటే,"},
        ],
    },
    "V3_02": {
        "folder": "V3_02_CLASSROOM_LIES_REAL",
        "out_name": "V3_02 Ee Oorlo Every Lie Becomes Real Exam Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "yt_title": "ఈ ఊర్లో నువ్వు ఏది అబద్ధం చెప్తే అది నిజమైపోతుంది! 🤯 ఎగ్జామ్ లో మాస్టర్ ట్విస్ట్ #telugushorts",
        "kind": "comedy",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.04, "text": "ఈ ఊర్లో నువ్వు ఏది అబద్ధం చెప్తే అది మరుసటి సెకనులోనే నిజమైపోతుంది!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.04, "text": "క్లాస్‌లో స్ట్రిక్ట్ టీచర్ నన్ను చూసి, 'నువ్వు ఫెయిల్ అవుతావ్ రా!' అన్నాడు! నాకు ఒక్క ఆన్సర్ కూడా తెలీదు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.04, "text": "అందరూ గబగబా ఎగ్జామ్ రాస్తుంటే నేను మాత్రం పేపర్ మీద ఒక్క అబద్ధం రాసి గట్టిగా చదివాను!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.04, "text": "'నా పేపర్లో రాసినవన్నీ నూటికి నూరు శాతం కరెక్ట్ ఆన్సర్లే!' అని టీచర్ ముందే అబద్ధం చెప్పేశాను!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.04, "text": "మరుసటి క్షణమే నా ఖాళీ పేపర్ మీద వందకి వంద మార్కులు గోల్డ్‌లో మెరిశాయి! స్ట్రిక్ట్ టీచర్ షాక్ అయి చప్పట్లు కొట్టాడు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.03, "text": "మీకు ఈ పవర్ వస్తే మీరు చెప్పే మొదటి అబద్ధం ఏంటి? కామెంట్ చేసి సబ్‌స్క్రైబ్ కొట్టండి! ఎందుకంటే,"},
        ],
    },
    "V3_03": {
        "folder": "V3_03_MIDNIGHT_TWIN_KNOCK",
        "out_name": "V3_03 Ee Oorlo Your Twin Knocks At 12 AM Horror Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "yt_title": "ఈ ఊర్లో రాత్రి 12కి నీలాగే ఉండేవాడు తలుపు తడతాడు! 💀 తలుపు తీయొద్దు! #telugushorts #horror",
        "kind": "horror",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.04, "text": "ఈ ఊర్లో రాత్రి పన్నెండు గంటలకి అచ్చం నీలాగే ఉండే మనిషి తలుపు తడతాడు! అస్సలు కళ్ళు తెరవకూడదు!"},
            {"shot": 2, "voice": "male_deep", "style": "suspense", "pauseAfter": 0.04, "text": "వర్షం పడుతున్న రాత్రి సరిగ్గా పన్నెండు గంటలకి తలుపు మీద రెండుసార్లు శబ్దం వినిపించింది! టక్… టక్!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.04, "text": "బయట నుండి అచ్చం నా గొంతుతోనే, 'తలుపు తీయ్ రా, చలిగా ఉంది!' అని పిలుపు వినిపించింది!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.04, "text": "నేను భయంతో గట్టిగా కళ్ళు మూసుకుని దాక్కున్నాను! రెండు నిమిషాల తర్వాత బయట అంతా నిశ్శబ్దం అయిపోయింది!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.04, "text": "హమ్మయ్య వెళ్ళిపోయింది అనుకుని కళ్ళు తెరిచాను! కానీ నా బెడ్‌రూమ్ అద్దంలో వాడు ఇంకా నవ్వుతూ నన్నే చూస్తున్నాడు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.03, "text": "మీరు అయితే తలుపు తీసేవాళ్ళా? ఎస్ ఆర్ నో కామెంట్ చేసి సబ్‌స్క్రైబ్ చేయండి! ఎందుకంటే,"},
        ],
    },
    "V3_04": {
        "folder": "V3_04_SLEEP_CURRENCY_MOM",
        "out_name": "V3_04 Ee Oorlo Sleep Hours Are Money 72Hr Hero Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "yt_title": "ఈ ఊర్లో నీ నిద్ర గంటలే డబ్బులు! 😭 అమ్మ కోసం 3 రోజులు పడుకోకుండా… #telugushorts #emotional",
        "kind": "emotional",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.04, "text": "ఈ ఊర్లో డబ్బులు లేవు! నీ నిద్ర గంటలే కరెన్సీ! నేను అమ్మ కోసం మూడు రోజులు పడుకోకుండా ఏం కొన్నానో చూడండి!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.04, "text": "రిచ్ పిల్లల బ్యాంక్ వాల్ట్‌లో వెయ్యి గంటల నిద్ర ఉంది! వాళ్ళంతా హాయిగా నిద్రపోతూ లగ్జరీ కార్లు కొంటారు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.04, "text": "కానీ మా అమ్మ హాస్పిటల్ మందులకి సరిగ్గా డెబ్బై రెండు గంటల నిద్ర కట్టాలి! నా అకౌంట్ ఖాళీ!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.04, "text": "నేను ఒక్క క్షణం కూడా కళ్ళు మూయకుండా డెబ్బై రెండు గంటలు మేల్కొని ఆ నిద్ర మొత్తం బ్యాంకులో అమ్మేశాను!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.04, "text": "నేను అక్కడే అలసిపోయి పడిపోయే లోపే మా అమ్మ మందులు చేతికి వచ్చాయి! అమ్మ నవ్వు చూసి నా కళ్ళల్లో నీళ్ళు తిరిగాయి!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.03, "text": "అమ్మ కోసం ఒక్క లైక్ కొట్టి, మీరు రోజుకి ఎన్ని గంటలు నిద్రపోతారో కామెంట్ చేయండి! ఎందుకంటే,"},
        ],
    },
    "V3_05": {
        "folder": "V3_05_ZERO_SCORE_BOSS",
        "out_name": "V3_05 Ee Oorlo Secret Score Zero Becomes Boss Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "yt_title": "ఈ ఊర్లో జీరో స్కోర్ ఉన్న అబ్బాయి అందరికీ షాక్ ఇచ్చాడు! 🔥 సీక్రెట్ బాస్ #telugushorts #raghuclips",
        "kind": "boss",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.04, "text": "ఈ ఊర్లో ప్రతి ఒక్కరి తల పైన సీక్రెట్ స్కోర్ ఉంటుంది! కానీ నా తల పైన మాత్రం పెద్ద సున్నా!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.04, "text": "తొమ్మిది వందల తొంభై తొమ్మిది స్కోర్ ఉన్న బాస్ నన్ను స్టేజ్ మీద నుండి గెంటేసి, 'జీరో గాడికి ఇక్కడ చోటు లేదు!' అన్నాడు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.04, "text": "కానీ అప్పుడే ఆ అరీనా స్కానర్ లైట్ నా మీద పడి గట్టిగా సైరన్ మోగించింది! అందరూ నోరెళ్ళబెట్టారు!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.04, "text": "నా తల పైన ఉన్న జీరో ఒక్కసారిగా గ్లిచ్ అయి అడ్డంగా తిరిగి అనంతం సింబల్‌లా బంగారంలా మెరిసింది!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.04, "text": "అసలు ఆ సిస్టమ్ నా పవర్‌ని లెక్కించలేక జీరో చూపించింది! తొమ్మిది వందల బాస్ నా ముందు మోకాళ్ళ మీద కూలిపోయాడు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.03, "text": "మీ తల పైన ఎంత స్కోర్ ఉండేదో కామెంట్ చేసి సబ్‌స్క్రైబ్ చేసుకోండి! ఎందుకంటే,"},
        ],
    },
}


def build_viral_sfx(ep_dir: Path, total_frames: int, shot_bounds: list[dict], kind: str, seed: int):
    sr, v_raw = wavfile.read(ep_dir / "voice" / "voice.wav")
    v = v_raw.astype(np.float64) / 32768.0
    if v.ndim > 1:
        v = v.mean(axis=1)
    SR = 48000
    N = int(round((total_frames / 30.0) * SR))
    vm = np.zeros(N)
    vm[: min(N, len(v))] = v[: min(N, len(v))]
    voice_st = np.stack([vm, vm], axis=0)
    sfx = np.zeros((2, N))
    R = np.random.default_rng(seed)

    def add_s(sig, t_sec, gain=0.42, pan=0.0):
        arr = np.asarray(sig[0] if isinstance(sig, tuple) else sig, dtype=np.float64)
        arr = arr / (float(np.max(np.abs(arr))) + 1e-9)
        st = np.stack([arr * gain * np.sqrt(0.5 * (1 - pan)), arr * gain * np.sqrt(0.5 * (1 + pan))], axis=0) if arr.ndim == 1 else arr * gain
        i0 = int(round(t_sec * SR))
        ln = min(st.shape[1], max(0, N - i0))
        if ln > 0:
            sfx[:, i0 : i0 + ln] += st[:, :ln]

    # 1. FRAME-0 INSTANT SUB-BASS VINE BOOM (0.02s!) — freezes scrollers immediately!
    tb = np.linspace(0, 0.75, int(0.75 * SR), endpoint=False)
    vine_boom = np.sin(2 * np.pi * (95 * np.exp(-tb * 4.5) + 38) * tb) * np.exp(-tb * 4.2)
    add_s(vine_boom, 0.02, 0.48)

    # 2. Rapid 1.8s whip-cut whooshes across the timeline!
    dur_s = total_frames / 30.0
    for c_t in np.arange(1.8, dur_s - 2.0, 3.6):
        add_s(S.whoosh(0.24, R), float(c_t), 0.16)

    # 3. Story-specific climax SFX
    s4_mid = ((shot_bounds[3]["a"] + shot_bounds[3]["b"]) * 0.5) / 30.0
    s5_t = shot_bounds[4]["a"] / 30.0
    s6_t = shot_bounds[5]["a"] / 30.0

    if kind == "horror":
        # Double hollow wood knock + deep eerie bass!
        for kt in [shot_bounds[1]["a"] / 30.0 + 1.5, shot_bounds[1]["a"] / 30.0 + 1.85, s5_t, s5_t + 0.35]:
            tk = np.linspace(0, 0.16, int(0.16 * SR), endpoint=False)
            add_s(np.sin(2 * np.pi * 112 * tk) * np.exp(-tk * 34), kt, 0.38)
        add_s(vine_boom, s5_t, 0.45)
    elif kind == "countdown":
        # Urgent clock ticks into twist boom!
        for tt in np.arange(shot_bounds[2]["a"] / 30.0, s5_t, 0.5):
            tk = np.linspace(0, 0.06, int(0.06 * SR), endpoint=False)
            add_s(np.sin(2 * np.pi * 1150 * tk) * np.exp(-tk * 65), float(tt), 0.24)
        add_s(vine_boom, s5_t, 0.42)
        add_s(S.applause(4.2, R), s6_t, 0.20)
    else:
        add_s(S.hammer_hit(R, big=0.9), s4_mid, 0.32)
        add_s(vine_boom, s5_t, 0.38)
        t_ch = np.linspace(0, 1.8, int(1.8 * SR), endpoint=False)
        chord = (np.sin(2 * np.pi * 523.25 * t_ch) + 0.7 * np.sin(2 * np.pi * 659.25 * t_ch)) * np.exp(-t_ch * 1.4)
        add_s(chord, s5_t + 0.1, 0.28)
        add_s(S.applause(4.2, R), s6_t, 0.20)

    audio_dir = ep_dir / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)
    raw = audio_dir / "mix_raw.wav"
    out = audio_dir / "mix_nomusic.wav"
    D.write_wav(str(raw), voice_st * 0.94 + sfx * 0.58)
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", str(raw), "-af", "highpass=f=75,acompressor=threshold=-17dB:ratio=2.4:attack=6:release=95,loudnorm=I=-14.1:TP=-1.0:LRA=6", "-ar", "48000", "-ac", "2", "-c:a", "pcm_s24le", str(out)],
        check=True,
    )


async def build_dubs(ids):
    for idx, ep_id in enumerate(ids):
        spec = V3_EPISODES[ep_id]
        assert len(spec["out_name"]) <= 100
        ep_dir = RAW / spec["folder"]
        src_dir = ep_dir / "render" / "src"
        src_dir.mkdir(parents=True, exist_ok=True)
        script_path = ep_dir / "dub_script.json"
        script_path.write_text(json.dumps(spec["lines"], ensure_ascii=False, indent=2), encoding="utf-8")

        await DUB.build_dub(ep_dir, script_path, src_dir)
        timings = json.loads((ep_dir / "voice" / "line_timings.json").read_text(encoding="utf-8"))
        rms_arr = json.loads((ep_dir / "voice" / "voice_rms.json").read_text(encoding="utf-8"))
        total_frames = len(rms_arr)

        shot_bounds = []
        for i, ln in enumerate(timings):
            a = 0 if i == 0 else int(ln["startFrame"])
            b = total_frames if i == len(timings) - 1 else int(timings[i + 1]["startFrame"])
            shot_bounds.append({"id": i + 1, "a": a, "b": b})

        build_viral_sfx(ep_dir, total_frames, shot_bounds, spec["kind"], 8000 + idx * 31)

        (src_dir / "config.json").write_text(
            json.dumps({"epId": ep_id, "totalFrames": total_frames, "shots": shot_bounds}, indent=2),
            encoding="utf-8",
        )
        (src_dir / "Short.tsx").write_text(
            f"""import React from "react";
import {{ EeOorloViralV3Short }} from "../../../../../RaghuClips/engine/cinema/EeOorloViralV3Short";
import cfg from "./config.json";
import wordsRaw from "./words.json";
import rmsRaw from "./voice_rms.json";
export const FRAMES = cfg.totalFrames;
export const Short: React.FC = () => <EeOorloViralV3Short epId="{ep_id}" shots={{cfg.shots}} words={{wordsRaw as any}} rms={{rmsRaw as number[]}} />;
""",
            encoding="utf-8",
        )
        (src_dir / "Root.tsx").write_text(
            """import React from "react";
import { Composition } from "remotion";
import { FRAMES, Short } from "./Short";
export const RemotionRoot: React.FC = () => (
  <Composition id="EeV3Short" component={Short} durationInFrames={FRAMES} fps={30} width={1440} height={2560} />
);
""",
            encoding="utf-8",
        )
        (src_dir / "index.ts").write_text(
            """import { registerRoot } from "remotion";
import { RemotionRoot } from "./Root";
registerRoot(RemotionRoot);
""",
            encoding="utf-8",
        )
        print(f"[V3 READY {ep_id}] {spec['folder']} -> {total_frames}f ({total_frames/30:.1f}s)", flush=True)


def render_export(ids):
    OUT_V3.mkdir(parents=True, exist_ok=True)
    title_lines = ["=== READY-TO-PASTE NATIVE TELUGU YOUTUBE TITLES (VIRAL ENGINE v3 TOP 5) ===\n"]
    for ep_id in ids:
        spec = V3_EPISODES[ep_id]
        ep_dir = RAW / spec["folder"]
        frames_dir = ep_dir / "out" / "frames_1080p"
        audio_wav = ep_dir / "audio" / "mix_nomusic.wav"
        local_mp4 = ep_dir / "out" / "final_1080p.mp4"
        dest_mp4 = OUT_V3 / spec["out_name"]

        if frames_dir.exists():
            shutil.rmtree(frames_dir)
        frames_dir.mkdir(parents=True, exist_ok=True)

        print(f"\n=== [{ep_id}] RENDERING {spec['folder']} (Viral v3 1080x1920 @ 30fps) ===", flush=True)
        subprocess.run(
            ["node", "render_episode.mjs", str(ep_dir), "EeV3Short", "frames"],
            cwd=str(RENDER_CWD),
            check=True,
        )
        sample = sorted(frames_dir.glob("element-*.jpeg"))
        digits = len(sample[0].stem.split("-")[1])
        pat = str(frames_dir / f"element-%0{digits}d.jpeg")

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
        mb = dest_mp4.stat().st_size / (1024 * 1024)
        r = subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(dest_mp4)],
            capture_output=True, text=True, check=True,
        )
        print(f"[EXPORTED {ep_id}] {spec['out_name']} | {float(r.stdout.strip()):.2f}s | {mb:.1f} MB", flush=True)
        title_lines.append(f"{ep_id} ({spec['out_name']}):\n  TITLE: {spec['yt_title']}\n")
        shutil.rmtree(frames_dir, ignore_errors=True)

    (OUT_V3 / "UPLOAD_TITLES_TELUGU.txt").write_text("\n".join(title_lines), encoding="utf-8")


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "dubs"
    ids = [a.upper() for a in sys.argv[2:]] or list(V3_EPISODES.keys())
    if mode == "dubs":
        asyncio.run(build_dubs(ids))
    elif mode == "render":
        render_export(ids)
