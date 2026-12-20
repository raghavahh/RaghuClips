"""
Season 2 — 14 Brand-New High-Action "ఈ ఊర్లో..." ("Ee Oorlo...") Telugu 3D Reels Builder!
Powered by Cinema Action Engine v2 (EeOorloActionShort.tsx):
  - Full moving characters (walkAlongPath, runAlongPath, poseJump, poseSneak, poseDoubleTake, poseCollapseDefeat)
  - 6 living reacting townspeople crowd + grounded moving contact shadows
  - 6-angle locked 35mm/50mm prime camera + impact kicks
  - Real voice_rms.json frame-accurate lip-sync + live head-tracking overhead badges

Usage:
  python build_season2_action.py              # builds all 14 dubs + SFX + Remotion scaffolds
  python build_season2_action.py S2_01 S2_02  # builds specific episodes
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
OUT_SHORTS = ROOT / "VIDEOS RENDER" / "OUTPUTS VIDEOS ONLY" / "SHORTS"
RENDER_CWD = RAW / "VASA_WARSHIP" / "render"
ENGINE_AUDIO = ROOT / "RaghuClips" / "engine" / "audio"
sys.path.insert(0, str(ENGINE_AUDIO))
import expressive_telugu_dub as DUB
import sfx_gen as S
import dsp as D

SEASON2 = {
    "S2_01": {
        "folder": "S2_01_TINY_HERO_TUNNEL",
        "out_name": "Ee Oorlo Height Is Respect 3 Feet Hero Rescue Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "title_te": "ఎత్తు బట్టి గౌరవం - 3 అడుగుల హీరో",
        "title_en": "Height Is Respect - 3ft Hero",
        "sfx": "impact",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ఎవరు పొడుగ్గా ఉంటే వాళ్ళే రాజు! కానీ హీరో చింటూ మాత్రం కేవలం మూడు అడుగులే!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "పది అడుగుల బుల్లీ రాజా చింటూని చూసి, 'అరే చిన్నోడా, నువ్వు మా కాలి గోటికి కూడా రావురా!' అని అందరి ముందు నవ్వాడు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "అప్పుడే పెద్ద భూకంపం వచ్చింది! బుల్లీ రాజా సహా పది మంది ఓ ఇరుకైన సొరంగం కింద ఇరుక్కుపోయారు!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.14, "text": "పొడవుగా ఉన్న వాళ్ళెవరూ లోపలికి వెళ్ళలేకపోయారు! కానీ చింటూ ఒక్కడే ఆ చిన్న రంధ్రంలోకి దూరి రాళ్ళు పక్కకి తొలగించాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "చింటూ అందరినీ ప్రాణాలతో బయటికి తీసుకొచ్చాడు! పది అడుగుల రాజా తల వంచి, 'మనిషి ఎత్తు కాదు, ధైర్యమే గొప్పది!' అన్నాడు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "ఈ చిన్న హీరో నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి! ఎందుకంటే,"},
        ],
    },
    "S2_02": {
        "folder": "S2_02_BATTERY_HEAD_2PCT",
        "out_name": "Ee Oorlo Phone Battery Above Head 2 Percent Hero Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "title_te": "తల పైన బ్యాటరీ - 2% హీరో",
        "title_en": "2 Percent Battery Hero Twist",
        "sfx": "electric",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ప్రతి మనిషి తల పైన ఫోన్ బ్యాటరీ పర్సంటేజ్ ఉంటుంది! సున్నా అయితే అక్కడే స్విచ్ ఆఫ్!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "రిచ్ పిల్లలంతా వంద శాతం పవర్‌బ్యాంక్ కొనుక్కుని తిరుగుతారు! కానీ పేద హీరో కార్తీక్ తల పైన ఎప్పుడూ రెండు శాతమే!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "ఒకరోజు రాత్రి ఊరంతా పవర్ కట్! రిచ్ వాళ్ళ హై-పవర్ బ్యాటరీలన్నీ ఒక్క సెకనులో డ్రైన్ అయి పడిపోయాయి!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.14, "text": "కానీ కార్తీక్? చిన్నప్పటి నుండి రెండు శాతంతో బతకడం అలవాటై, అతని బాడీ ఆటోమేటిక్‌గా అల్ట్రా సేవర్ మోడ్‌లో పనిచేసింది!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "కార్తీక్ ఒక్కడే మేల్కొని ఊరి మెయిన్ జనరేటర్ ఆన్ చేసి అందరి ప్రాణాలు కాపాడాడు! తక్కువలో బతికిన వాడే అసలు బాస్!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "కార్తీక్ పవర్ నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేయండి! ఎందుకంటే,"},
        ],
    },
    "S2_03": {
        "folder": "S2_03_SMILING_ILLEGAL",
        "out_name": "Ee Oorlo Smiling Is Illegal Laughing Cures Town Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "title_te": "నవ్వితే జైలు - రంగుల ఊరు",
        "title_en": "Smiling Is Illegal Rainbow Twist",
        "sfx": "sparkle",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ఏడిస్తే గిఫ్ట్ ఇస్తారు… కానీ ఒక్కసారి నవ్వితే నేరుగా జైల్లో వేస్తారు!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "రోడ్లన్నీ బూడిద రంగులో ఉంటాయి! టీచర్, పోలీస్, అందరూ ఏడుపు మొహాలు పెట్టుకునే తిరుగుతారు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "కానీ హీరో బన్నీ ఒకరోజు స్ట్రిక్ట్ పోలీస్ జారిపడటం చూసి ఆగలేక, 'హాహాహా!' అని గట్టిగా నవ్వేశాడు!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.14, "text": "పోలీస్ అరెస్ట్ చేయబోతుంటే బన్నీ నవ్వు గాలిలో ఇంద్రధనస్సులా పాకింది! బూడిద రంగు ఇళ్ళన్నీ రంగుల్లోకి మారిపోయాయి!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఆ ఊరికి పట్టిన శాపం విరిగిపోయింది! అరెస్ట్ చేయడానికి వచ్చిన పోలీస్ కూడా బన్నీతో కలిసి పగలబడి నవ్వాడు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "మీరు కూడా చిన్న స్మైల్ ఇచ్చి లైక్ అండ్ సబ్‌స్క్రైబ్ కొట్టండి! ఎందుకంటే,"},
        ],
    },
    "S2_04": {
        "folder": "S2_04_PRICELESS_FRIEND",
        "out_name": "Ee Oorlo Friend Price Tag Zero Means Priceless Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "title_te": "ఫ్రెండ్ విలువ సున్నా అంటే అమూల్యం",
        "title_en": "Zero Price Tag Means Priceless",
        "sfx": "warm",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో నీ ఫ్రెండ్ విలువ ఎంత అనేది వాడి తల పైన రూపాయల్లో మెరుస్తుంది!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "రాజు చుట్టూ ఉన్న రిచ్ ఫ్రెండ్స్ తల పైన పది లక్షలు అని ఉంది! కానీ చిన్నప్పటి ఫ్రెండ్ చందు తల పైన మాత్రం జీరో రూపాయలు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "ఒకరోజు రాజు పెద్ద ఆపదలో పడ్డాడు! పది లక్షల ఫ్రెండ్స్ అందరూ డబ్బు తీసుకుని పారిపోయారు!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.14, "text": "కానీ జీరో ట్యాగ్ ఉన్న చందు ఒక్కడే పరుగెత్తుకొచ్చి రాజుకి అడ్డుగా నిలబడి అతన్ని కాపాడాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "అప్పుడే చందు తల పైన జీరో కాస్తా 'ప్రైస్‌లెస్' అని బంగారంలా మెరిసింది! జీరో అంటే విలువ లేదని కాదు, డబ్బుతో కొనలేని ఫ్రెండ్ అని!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "మీ బెస్ట్ ఫ్రెండ్ కోసం లైక్ కొట్టి సబ్‌స్క్రైబ్ చేయండి! ఎందుకంటే,"},
        ],
    },
    "S2_05": {
        "folder": "S2_05_100_PER_STEP",
        "out_name": "Ee Oorlo Every Step Costs 100 Rupees Runner Hero Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "title_te": "ప్రతి అడుగుకు 100 రూపాయలు",
        "title_en": "100 Rupees Per Step Runner Hero",
        "sfx": "impact",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో నువ్వు నేల మీద వేసే ప్రతి అడుగుకి వంద రూపాయలు ట్యాక్స్ కట్టాలి!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "అందుకే ధనవంతులంతా ఎగిరే కుర్చీల్లోనే తిరుగుతారు! కానీ పేద కుర్రాడు విక్రమ్ రోజూ కష్టపడి పరుగెడుతూనే ట్రైనింగ్ చేశాడు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "ఒకరోజు పెద్ద తుఫాను వచ్చి వరద ఊర్లోకి దూసుకొచ్చింది! కరెంట్ పోయి రిచ్ వాళ్ళ ఎగిరే కుర్చీలన్నీ ఆగిపోయాయి!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.14, "text": "నడవడం మర్చిపోయిన వాళ్ళంతా ఒక్క అడుగు కూడా వేయలేక అరిచారు! అప్పుడు విక్రమ్ చిరుతలా పరుగెత్తి కొండ పైకి ఎక్కాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "విక్రమ్ రెస్క్యూ బెల్ మోగించి ఊరందరినీ కాపాడాడు! మరుసటి రోజే ఆ చెత్త అడుగుల ట్యాక్స్‌ని రద్దు చేశారు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "కష్టపడే విక్రమ్ నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి! ఎందుకంటే,"},
        ],
    },
    "S2_06": {
        "folder": "S2_06_LIE_SIREN_MAYOR",
        "out_name": "Ee Oorlo Lying Triggers 1000dB Siren Mayor Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "title_te": "అబద్ధం చెప్తే 1000dB సైరన్",
        "title_en": "1000dB Lie Siren Mayor Twist",
        "sfx": "siren",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ఎవరు అబద్ధం చెప్పినా వాళ్ళ తల పైన వెయ్యి డెసిబెల్స్ సైరన్ మోగుతుంది!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "ఊరి మేయర్ కోటి రూపాయలు కొట్టేసి, అమాయకపు టీ కొట్టు అబ్బాయి రవి మీద దొంగతనం కేసు పెట్టాడు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "రవి ధైర్యంగా స్టేజ్ ఎక్కి, 'నేను ఒక్క రూపాయి కూడా దొంగతనం చేయలేదు!' అన్నాడు! సైరన్ అస్సలు మోగలేదు!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.14, "text": "అప్పుడు రవి మేయర్ కళ్ళలోకి చూసి, 'సార్, ఆ డబ్బు మీ ఇంట్లో లేదా?' అని అడిగాడు! మేయర్ 'లేదు!' అనగానే—"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "మేయర్ తల పైన సైరన్ బాంబులా పేలి ఊరంతా దద్దరిల్లింది! దొంగ మేయర్ అక్కడే దొరికిపోయి జైలుకి వెళ్ళాడు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "నిజం గెలిచిన ఈ ట్విస్ట్ నచ్చితే లైక్ అండ్ సబ్‌స్క్రైబ్ కొట్టండి! ఎందుకంటే,"},
        ],
    },
    "S2_07": {
        "folder": "S2_07_COPY_PASTE_TOWN",
        "out_name": "Ee Oorlo Everyone Must Be Copy Paste Artist Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "title_te": "కాపీ పేస్ట్ ఊరు - రెడ్ పెయింట్",
        "title_en": "Copy-Paste Town Red Paint Twist",
        "sfx": "sparkle",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో అందరూ రోబోల్లా ఒకేలా నడవాలి! డిఫరెంట్‌గా ఆలోచిస్తే వెంటనే ఊరి నుండి బ్యాన్!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "అందరికీ ఒకే బూడిద రంగు బట్టలు, ఒకే నడక! కానీ ఆర్టిస్ట్ సిద్ధూకి మాత్రం రంగులు అంటే పిచ్చి!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "ఒకరోజు అర్ధరాత్రి సిద్ధూ దొంగతనంగా మెయిన్ రోడ్ గోడ మీద పెద్ద ఎర్రటి సూర్యుడి బొమ్మ గీశాడు!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.14, "text": "ఉదయం ఆఫీసర్ సిద్ధూని పట్టుకోబోయాడు! కానీ ఆ ఎర్రటి రంగుని చూడగానే రోడ్డు మీద నడుస్తున్న జనం ఒక్కసారిగా ఆగిపోయారు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఆ ఒక్క బొమ్మ వాళ్ళందరికీ వాళ్ళ పాత కలల్ని గుర్తు చేసింది! ఆఫీసర్ కూడా యూనిఫాం విప్పేసి సిద్ధూతో కలిసి పెయింటింగ్ స్టార్ట్ చేశాడు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "మీరూ డిఫరెంట్‌గా ఆలోచించే వాళ్ళైతే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేయండి! ఎందుకంటే,"},
        ],
    },
    "S2_08": {
        "folder": "S2_08_10_SEC_MEMORY",
        "out_name": "Ee Oorlo Memory Resets Every 10 Seconds Scam Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "title_te": "10 సెకన్ల మెమరీ - స్కామ్ ట్విస్ట్",
        "title_en": "10-Second Memory Scam Exposed",
        "sfx": "siren",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ప్రతి పది సెకన్లకి అందరి మెమరీ రీసెట్ అయిపోతుంది! నిన్నేం జరిగిందో ఎవరికీ గుర్తుండదు!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "ఆ వీక్నెస్ వాడుకుని ఒక మోసగాడు రోజూ జనాల దగ్గర రెండుసార్లు డబ్బులు వసూలు చేసి నవ్వుకుంటున్నాడు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "కానీ తెలివైన హీరో తేజ ప్రతి తొమ్మిది సెకన్లకి తన చేతి మీద పెన్నుతో అసలు నిజం రాసుకుంటూ వచ్చాడు!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.14, "text": "మోసగాడు మళ్ళీ డబ్బు అడగగానే తేజ తన చేతి మీద ఉన్న నోట్స్ అందరికీ చూపించి లైవ్‌లో పట్టుకున్నాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "మోసగాడు నోరెళ్ళబెట్టి అక్కడే కూలిపోయాడు! ఊరంతా తేజని తమ మెమరీ కీపర్‌గా సన్మానించారు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "పది సెకన్లు దాటకముందే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి! ఎందుకంటే,"},
        ],
    },
    "S2_09": {
        "folder": "S2_09_LOOK_FREEZE_MIRROR",
        "out_name": "Ee Oorlo You Freeze When Looked At Mirror Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "title_te": "చూస్తే విగ్రహం - అద్దం ట్రిక్",
        "title_en": "Freeze When Looked At Mirror",
        "sfx": "electric",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో నిన్ను ఎవరైనా కళ్ళతో చూస్తుంటే… నువ్వు అక్కడే విగ్రహంలా ఫ్రీజ్ అయిపోతావ్!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "స్కూల్ రేసులో బుల్లీ రోహిత్, హీరో సన్నీ వైపే కళ్ళార్పకుండా చూస్తూ సన్నీని ఒక్క అడుగు కూడా వేయనివ్వలేదు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "సన్నీ ఓడిపోబోతున్నాడని అందరూ అనుకున్నారు! కానీ సన్నీ మెల్లగా తన జేబులో నుండి మిర్రర్ కళ్ళద్దాలు తీసి పెట్టుకున్నాడు!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.14, "text": "బుల్లీ రోహిత్ మళ్ళీ సన్నీ వైపు చూశాడు! కానీ ఆ చూపు అద్దంలో తగిలి తిరిగి రోహిత్ మీదే పడింది!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "బుల్లీ రోహిత్ అక్కడే విగ్రహంలా గడ్డకట్టుకుపోయాడు! సన్నీ నవ్వుకుంటూ ఫినిష్ లైన్ దాటి ట్రోఫీ గెలిచాడు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "సన్నీ బ్రెయిన్ నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేయండి! ఎందుకంటే,"},
        ],
    },
    "S2_10": {
        "folder": "S2_10_REVERSE_AGE_SCHOOL",
        "out_name": "Ee Oorlo 75 Year Old Goes To School Kids Are Bosses Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "title_te": "75 ఏళ్ళ స్టూడెంట్ - 10 ఏళ్ళ బాస్",
        "title_en": "75yo Student Saves Kid Bosses",
        "sfx": "warm",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో డెబ్బై ఐదేళ్ళ ముసలివాళ్ళు స్కూల్‌కి వెళ్తారు… పదేళ్ళ పిల్లలు వాళ్ళకి బాసులుగా ఉంటారు!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "పదేళ్ళ బాస్, డెబ్బై ఐదేళ్ళ స్టూడెంట్ తాతయ్యని చూసి, 'ముసలోడా, నీకు ఏమీ రాదు!' అని అవమానించాడు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "అప్పుడే బిల్డింగ్‌లో పెద్ద మంటలు చెలరేగాయి! పదేళ్ళ బాసులందరూ ఏం చేయాలో తెలియక భయంతో ఏడ్చారు!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.14, "text": "తాతయ్య ఒక్క క్షణం కూడా భయపడకుండా తన అనుభవంతో సీక్రెట్ సేఫ్ ఎగ్జిట్ తెరిచి అందరినీ బయటికి నడిపించాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "పదేళ్ళ బాస్ తాతయ్య కాళ్ళ మీద పడి, 'వయసు కాదు, అనుభవమే నిజమైన పవర్!' అని క్షమాపణ చెప్పాడు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "పెద్దల గౌరవం కోసం లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి! ఎందుకంటే,"},
        ],
    },
    "S2_11": {
        "folder": "S2_11_SILENT_VS_SONIC",
        "out_name": "Ee Oorlo Loudest Scream Is Superpower Silent Hero Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "title_te": "అరుపు సూపర్ పవర్ - నిశ్శబ్ద హీరో",
        "title_en": "Loudness Power vs Silent Hero",
        "sfx": "impact",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ఎవరు ఎంత గట్టిగా అరిస్తే వాళ్ళకి అంత పెద్ద సూపర్ పవర్ వస్తుంది!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "బుల్లీలు నూట ఇరవై డెసిబెల్స్ అరుపులతో గోడలు పగలగొడతారు! కానీ నిఖిల్ గొంతు మాత్రం కేవలం ఒక్క డెసిబెల్!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "ఒకరోజు రాత్రి కేవలం శబ్దాన్ని మాత్రమే వేటాడే భయంకరమైన సోనిక్ రాక్షసుడు ఊర్లోకి వచ్చాడు!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.14, "text": "గట్టిగా అరిచిన బుల్లీలందరినీ ఆ రాక్షసుడు తరిమికొట్టాడు! కానీ ఒక్క శబ్దం చేయని నిఖిల్ మెల్లగా దాని వెనకాలే నడిచాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "రాక్షసుడికి నిఖిల్ అస్సలు వినిపించలేదు! నిఖిల్ సైలెంట్‌గా బోను మూసి ఊరిని కాపాడాడు! నిశ్శబ్దమే అతి పెద్ద బలం!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "సైలెంట్ హీరో నిఖిల్ కోసం లైక్ అండ్ సబ్‌స్క్రైబ్ కొట్టండి! ఎందుకంటే,"},
        ],
    },
    "S2_12": {
        "folder": "S2_12_1HP_ULTRA_DODGE",
        "out_name": "Ee Oorlo Everyone Has 1000 HP Only I Have 1 HP Hero Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "title_te": "అందరికీ 1000 HP - నాకు 1 HP",
        "title_en": "1 HP Hero Dodges Boss Meteor",
        "sfx": "impact",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ప్రతి ఒక్కరికీ వెయ్యి హెచ్‌పీ హెల్త్ ఉంది… కానీ హీరో అర్జున్‌కి మాత్రం కేవలం ఒక్క హెచ్‌పీ!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "వెయ్యి హెచ్‌పీ ఉన్న వాళ్ళంతా అజాగ్రత్తగా ఆడుతూ, 'అరే అర్జున్, గాలి తగిలినా నువ్వు ఔట్!' అని నవ్వేవాళ్ళు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "కానీ ఒక్క హెచ్‌పీ కాబట్టి అర్జున్ చిన్నప్పటి నుండి ప్రతి దెబ్బని తప్పించుకునే అల్ట్రా డాడ్జ్ స్కిల్ నేర్చుకున్నాడు!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.14, "text": "ఒకరోజు తొమ్మిది వందల తొంభై తొమ్మిది హెచ్‌పీ తీసేసే పెద్ద ఉల్క ఆకాశం నుండి పడింది! అందరూ భయంతో కూలిపోయారు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "కానీ అర్జున్ గాల్లో ఎగిరి ఒక్క స్క్రాచ్ కూడా లేకుండా దాన్ని తప్పించుకుని ఊరి షీల్డ్ బటన్ నొక్కాడు! ఒక్క హెచ్‌పీ కింగ్ గెలిచాడు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "అర్జున్ డాడ్జ్ నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేయండి! ఎందుకంటే,"},
        ],
    },
    "S2_13": {
        "folder": "S2_13_HIGH_FIVE_SPEED",
        "out_name": "Ee Oorlo High Five Gives Speed 20x Lightning Relay Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "title_te": "హై-ఫైవ్ ఇస్తే మెరుపు వేగం",
        "title_en": "20x High-Five Lightning Hero",
        "sfx": "electric",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో నువ్వు ఎవరికైనా హై-ఫైవ్ ఇస్తే… వాళ్ళ స్పీడ్ మొత్తం నీ కాళ్ళలోకి వస్తుంది!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "ఊరిలో అందరికంటే స్లోగా నడిచే డెలివరీ బాయ్ సాయికి ఎవరూ హై-ఫైవ్ ఇచ్చేవాళ్ళు కాదు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "ఒకరోజు ట్రాఫిక్‌లో అంబులెన్స్ ఇరుక్కుపోయింది! ఐదు నిమిషాల్లో మందు అందకపోతే పెద్ద ప్రమాదం!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.14, "text": "సాయి ఆ మందు పట్టుకుని పరుగెత్తాడు! అది చూసిన ఊరి పిల్లలంతా లైన్‌లో నిలబడి వరుసగా ఇరవై హై-ఫైవ్స్ ఇచ్చారు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఇరవై రెట్లు స్పీడ్‌తో సాయి మెరుపులా దూసుకెళ్ళి ఐదు సెకన్లలో మందు అందించి ప్రాణం కాపాడాడు! టీమ్ వర్క్ అంటే ఇదే!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "సాయి కోసం ఒక వర్చువల్ హై-ఫైవ్ లాగా లైక్ అండ్ సబ్‌స్క్రైబ్ కొట్టండి! ఎందుకంటే,"},
        ],
    },
    "S2_14": {
        "folder": "S2_14_INVISIBLE_BRIDGE",
        "out_name": "Ee Oorlo Invisible Bridge Only Brave Can Cross Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "title_te": "కనపడని బ్రిడ్జ్ - ధైర్యం పరీక్ష",
        "title_en": "Invisible Golden Bridge Test",
        "sfx": "sparkle",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊరి నది దాటాలంటే కనపడని బ్రిడ్జ్ మీద నడవాలి! నిజమైన ధైర్యం ఉన్నవాళ్ళకే నేల కనిపిస్తుంది!"},
            {"shot": 2, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "గర్వంతో వచ్చిన బిలియనీర్లు ఒక్క అడుగు వేయగానే, 'అమ్మో!' అంటూ టప్‌మని నీళ్ళల్లో పడిపోయారు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "ఊరిలో ఆకలితో ఉన్న ప్రజల కోసం నిధి తేవడానికి పేద అబ్బాయి వరుణ్ నది అంచున నిలబడ్డాడు!"},
            {"shot": 4, "voice": "narrator", "style": "suspense", "pauseAfter": 0.14, "text": "వరుణ్ కళ్ళు మూసుకుని అమ్మ మాట గుర్తుచేసుకుని ఒక్క అడుగు ముందుకు వేశాడు! వెంటనే అతని కాలి కింద బంగారు బ్రిడ్జ్ మెరిసింది!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "వరుణ్ భయం లేకుండా ఆ బంగారు వంతెన దాటి ఊరందరి కోసం నిధి గేటు తెరిచాడు! నమ్మకం ఉంటే అసాధ్యం ఏదీ లేదు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "వరుణ్ ధైర్యం నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి! ఎందుకంటే,"},
        ],
    },
}


def build_action_sfx(ep_dir: Path, total_frames: int, shot_bounds: list[dict], kind: str, seed: int):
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

    # Sync whooshes & Foley hits cleanly to exact shot transitions & action climax!
    s2_t = shot_bounds[1]["a"] / 30.0
    s3_t = shot_bounds[2]["a"] / 30.0
    s4_mid = ((shot_bounds[3]["a"] + shot_bounds[3]["b"]) * 0.5) / 30.0
    s5_t = shot_bounds[4]["a"] / 30.0
    s6_t = shot_bounds[5]["a"] / 30.0

    add_s(S.whoosh(0.35, R), 0.25, 0.24)
    add_s(S.whoosh(0.32, R), s2_t, 0.18)
    add_s(S.whoosh(0.42, R), s3_t, 0.25)

    if kind == "siren":
        t = np.linspace(0, 1.4, int(1.4 * SR), endpoint=False)
        siren = np.sin(2 * np.pi * (680 + 260 * np.sin(2 * np.pi * 3.5 * t)) * t) * np.exp(-t * 0.6)
        add_s(siren, s4_mid, 0.30)
    elif kind == "electric":
        add_s(S.whoosh(0.35, R), s4_mid, 0.30)
        t = np.linspace(0, 0.8, int(0.8 * SR), endpoint=False)
        zap = np.sin(2 * np.pi * (920 - 500 * t) * t) * np.exp(-t * 3.2)
        add_s(zap, s4_mid + 0.15, 0.28)
    elif kind == "impact":
        add_s(S.hammer_hit(R, big=0.95), s4_mid, 0.34)
    else:
        add_s(S.clink(R), s4_mid, 0.26)

    # Emotional triumph shimmer + warm crowd cheer on Twist & Finale!
    t_ch = np.linspace(0, 1.9, int(1.9 * SR), endpoint=False)
    chord = (np.sin(2 * np.pi * 523.25 * t_ch) + 0.7 * np.sin(2 * np.pi * 659.25 * t_ch) + 0.5 * np.sin(2 * np.pi * 783.99 * t_ch)) * np.exp(-t_ch * 1.35)
    add_s(chord, s5_t, 0.28)
    add_s(S.applause(5.0, R), s6_t, 0.22)
    add_s(S.clink(R), max(0.5, (total_frames / 30.0) - 2.2), 0.20)

    audio_dir = ep_dir / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)
    raw = audio_dir / "mix_raw.wav"
    out = audio_dir / "mix_nomusic.wav"
    D.write_wav(str(raw), voice_st * 0.92 + sfx * 0.56)
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", str(raw), "-af", "highpass=f=75,acompressor=threshold=-18dB:ratio=2.2:attack=8:release=110,loudnorm=I=-14.1:TP=-1.0:LRA=6", "-ar", "48000", "-ac", "2", "-c:a", "pcm_s24le", str(out)],
        check=True,
    )


async def build_dubs(ids):
    for idx, ep_id in enumerate(ids):
        spec = SEASON2[ep_id]
        if len(spec["out_name"]) > 100:
            raise ValueError(f"Filename >100 chars ({len(spec['out_name'])}): {spec['out_name']}")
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

        build_action_sfx(ep_dir, total_frames, shot_bounds, spec["sfx"], 4000 + idx * 17)

        (src_dir / "config.json").write_text(
            json.dumps({"epId": ep_id, "totalFrames": total_frames, "shots": shot_bounds}, indent=2),
            encoding="utf-8",
        )
        (src_dir / "Short.tsx").write_text(
            f"""import React from "react";
import {{ EeOorloActionShort }} from "../../../../../RaghuClips/engine/cinema/EeOorloActionShort";
import cfg from "./config.json";
import wordsRaw from "./words.json";
import rmsRaw from "./voice_rms.json";
export const FRAMES = cfg.totalFrames;
export const Short: React.FC = () => <EeOorloActionShort epId="{ep_id}" shots={{cfg.shots}} words={{wordsRaw as any}} rms={{rmsRaw as number[]}} />;
""",
            encoding="utf-8",
        )
        (src_dir / "Root.tsx").write_text(
            """import React from "react";
import { Composition } from "remotion";
import { FRAMES, Short } from "./Short";
export const RemotionRoot: React.FC = () => (
  <Composition id="EeActionShort" component={Short} durationInFrames={FRAMES} fps={30} width={1440} height={2560} />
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
        print(f"[READY {ep_id}] {spec['folder']} -> {total_frames}f ({total_frames/30:.1f}s) | name_len={len(spec['out_name'])}", flush=True)


def render_export(ids):
    OUT_SHORTS.mkdir(parents=True, exist_ok=True)
    for ep_id in ids:
        spec = SEASON2[ep_id]
        ep_dir = RAW / spec["folder"]
        frames_dir = ep_dir / "out" / "frames_1080p"
        audio_wav = ep_dir / "audio" / "mix_nomusic.wav"
        local_mp4 = ep_dir / "out" / "final_1080p.mp4"
        dest_mp4 = OUT_SHORTS / spec["out_name"]

        if frames_dir.exists():
            shutil.rmtree(frames_dir)
        frames_dir.mkdir(parents=True, exist_ok=True)

        print(f"\n=== [{ep_id}] RENDERING {spec['folder']} (Action v2 1080x1920 @ 30fps) ===", flush=True)
        subprocess.run(
            ["node", "render_episode.mjs", str(ep_dir), "EeActionShort", "frames"],
            cwd=str(RENDER_CWD),
            check=True,
        )
        sample = sorted(frames_dir.glob("element-*.jpeg"))
        if not sample:
            raise FileNotFoundError(f"No frames in {frames_dir}")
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
        shutil.rmtree(frames_dir, ignore_errors=True)


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "dubs"
    ids = [a.upper() for a in sys.argv[2:]] or list(SEASON2.keys())
    if mode == "dubs":
        asyncio.run(build_dubs(ids))
    elif mode == "render":
        render_export(ids)
    else:
        print("Usage: python build_season2_action.py <dubs|render> [S2_01 ...]")
        sys.exit(1)
