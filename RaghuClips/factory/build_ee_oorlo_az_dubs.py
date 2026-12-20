"""
Complete 22-Episode Remaining A-Z "ఈ ఊర్లో..." ("Ee Oorlo...") Expressive 3-Voice Telugu Dub + Custom SFX Builder.
Covers every single remaining letter of the 26-episode A-Z master list (C, E, L, M are already rendered & exported!):
  Wave A: A, B, D, F, G, H
  Wave B: I, J, K, N, O, P
  Wave C: Q, R, S, T, U
  Wave D: V, W, X, Y, Z

Usage:
  python build_ee_oorlo_az_dubs.py A B D F G H
"""
import asyncio
import json
import os
import subprocess
import sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile

ROOT = Path(r"C:\PROJECTS\SHORTS PAGE")
RAW = ROOT / "VIDEOS RENDER" / "VIDEOS RAW"
ENGINE_AUDIO = ROOT / "RaghuClips" / "engine" / "audio"
sys.path.insert(0, str(ENGINE_AUDIO))
import expressive_telugu_dub as DUB
import sfx_gen as S
import dsp as D

EPISODES = {
    "A": {
        "folder": "EE_A_AGE_FREEZE",
        "out_name": "Ee Oorlo Nobody Turns 13 Age Freeze Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "clock_gate",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ఎవరూ పదమూడు ఏళ్ళు దాటరు! పన్నెండవ పుట్టినరోజు రాత్రి మాయమైపోతారు!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "ఇక్కడ టీచర్లు, షాప్ ఓనర్లు, పోలీసులు అందరూ పన్నెండు ఏళ్ళ లోపు పిల్లలే! పెద్దవాళ్ళు ఒక్కరూ కనిపించరు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "హీరో బన్నీకి రేపే పదమూడవ బర్త్‌డే! రాత్రి పదకొండు యాభై ఐదుకి ఊరి గేటు బయట పెద్ద నీడలు కదిలాయి!"},
            {"shot": 4, "voice": "male_deep", "style": "suspense", "pauseAfter": 0.14, "text": "అందరూ దాక్కోమన్నారు, కానీ బన్నీ భయపడకుండా క్యాలెండర్ చింపేసి ధైర్యంగా ఆ గేటు దగ్గరకు వెళ్ళాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "గేటు తెరిచి చూస్తే అక్కడ దెయ్యం లేదు! పెద్దవాళ్ళంతా ఆనందంతో ఏడుస్తూ నిలబడి ఉన్నారు! ఈ ఊరే ఒక సేఫ్ బబుల్, పదమూడు రాగానే రియల్ వరల్డ్‌లోకి వెళ్తారు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "ఈ నిజం చెప్పడానికి తిరిగి వెళ్దామంటే గేటు మూసుకుపోయింది! ఈ ట్విస్ట్ నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "B": {
        "folder": "EE_B_MIDNIGHT_BUS",
        "out_name": "Ee Oorlo Midnight Bus Only Stops For Lost Things Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "bus_eerie",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో అర్ధరాత్రి పన్నెండు గంటల బస్సు మనుషుల కోసం ఆగదు… పోగొట్టుకున్న వాటి కోసమే ఆగుతుంది!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "ఆ పసుపు బస్సు సీట్లలో ఎప్పుడూ పాత ఫోన్లు, తాళాలు, చిన్నప్పటి బొమ్మలే కనిపిస్తాయి! మనుషులు ఎక్కలేరు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "కానీ ఒక రోజు రాత్రి హీరో చింటూ బస్ స్టాప్ దగ్గర నిలబడి ఉంటే, ఆ మిడ్‌నైట్ బస్సు సడెన్‌గా అతని ముందే ఆగి డోర్ తీసింది!"},
            {"shot": 4, "voice": "male_deep", "style": "suspense", "pauseAfter": 0.14, "text": "నేనేం పోగొట్టుకోలేదే సార్ అని చింటూ అంటే… ఆ డ్రైవర్ నవ్వకుండా బస్సు అద్దం వైపు చూపించాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "అద్దంలో చూస్తే చింటూ షాక్! మూడేళ్ళ క్రితం తప్పిపోయిన మిస్సింగ్ పోస్టర్‌లో ఉన్న అబ్బాయి… చింటూ తనే!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "అసలు నేను ఎవరికి దొరకాలో నాకే తెలీదు! ఈ మిస్టరీ ట్విస్ట్ గూస్‌బంప్స్ తెప్పిస్తే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "D": {
        "folder": "EE_D_DARK_CURFEW",
        "out_name": "Ee Oorlo Never Go Outside After 6 PM Curfew Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "siren_horror",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో సాయంత్రం ఆరు తర్వాత ఒక్కడు కూడా బయట కనిపించడు! కనిపిస్తే ఉదయానికి వాళ్ళ ఇల్లు ఖాళీ!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "ఐదు యాభై ఎనిమిది అవ్వగానే పెద్ద సైరన్ మోగుతుంది! అందరూ తలుపులు, కిటికీలు గట్టిగా లాక్ చేసుకుంటారు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "కానీ రాహుల్ పెంపుడు కుక్కపిల్ల ఐదు యాభై తొమ్మిదికి గేటు బయటకు పరుగెత్తింది! దాన్ని పట్టడానికి రాహుల్ బయటకు రాగానే లైట్లన్నీ ఆరిపోయాయి!"},
            {"shot": 4, "voice": "male_deep", "style": "suspense", "pauseAfter": 0.14, "text": "చిమ్మచీకట్లో ఒక భారీ నీడ రాహుల్ వైపు నడిచి వచ్చింది! రాహుల్ భయంతో కళ్ళు మూసుకున్నాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "కానీ ఆ నీడ కుక్కపిల్లని రాహుల్ చేతిలో పెట్టి చెవిలో అంది… నీ ఇంట్లో ఉన్నది నీ ఫ్యామిలీ కాదు, ఆరు లోపల బయటికి రా!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "ఇప్పుడు ఇంట్లోకి వెళ్ళాలో బయటే ఉండాలో అర్థం కావట్లేదు! ఈ ట్విస్ట్ షాక్ ఇస్తే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "F": {
        "folder": "EE_F_FAMOUS_TOWN",
        "out_name": "Ee Oorlo Everyone Has 1 Million Followers Except Me Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "ding_explosion",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ప్రతి ఒక్కరికీ ఒక మిలియన్ ఫాలోవర్స్ ఉన్నారు… ఒక్క నాకు తప్ప, నా తలపై మాత్రం సున్నా!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "మా కాలేజీ క్యాంటీన్ ఆంటీ సమోసాలకి ఆటోగ్రాఫ్ ఇస్తోంది! పక్కింటి తాతయ్య ఫ్యాషన్ బ్రాండ్ నడుపుతున్నాడు! అందరి తలపై మిలియన్ మెరుస్తోంది!"},
            {"shot": 3, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "నా తలపై మాత్రం పెద్ద సున్నా ఉంది కాబట్టి ఎవరూ నాతో మాట్లాడరు! నన్ను జీరో ఫాలోవర్ లూజర్ అని నవ్వారు!"},
            {"shot": 4, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "కానీ ఒక రోజు ఊరి టాప్ ఇన్‌ఫ్లుయెన్సర్ లైవ్ స్ట్రీమ్ చేస్తూ, ఈ జీరో అబ్బాయిని చూడండి అని కెమెరా నా వైపు తిప్పింది!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "మరుసటి క్షణమే నా సున్నా ఒక్కసారిగా పది మిలియన్లకి పేలిపోయింది! ఎందుకంటే ఈ ఫేక్ ఊర్లో నేనొక్కడినే నిజమైన మనిషిని!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "నిన్న నవ్విన వాళ్ళంతా ఇప్పుడు నా వెనకాలే పడుతున్నారు! రియల్‌గా ఉండే హీరో మీరే అయితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "G": {
        "folder": "EE_G_GRAVITY_FLIPS",
        "out_name": "Ee Oorlo Gravity Flips Every Hour Upside Down City Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "gravity_whoosh",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ప్రతి గంటకి గ్రావిటీ తలకిందులవుతుంది! అలారం మోగితే మీరు నేరుగా ఆకాశంలో పడిపోతారు!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "గంట అవ్వడానికి పది సెకన్ల ముందే అందరూ సేఫ్టీ బెల్టులు కట్టుకుని సీలింగ్ కింద గట్టిగా పట్టుకుని నిలబడతారు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "కానీ సాయి ఆ రోజు ఎగ్జామ్‌కి లేట్ అయి పరుగెడుతూ టైమ్ మర్చిపోయాడు! ఓపెన్ గ్రౌండ్ మధ్యలో ఉండగానే అలారం మోగింది!"},
            {"shot": 4, "voice": "male_deep", "style": "suspense", "pauseAfter": 0.14, "text": "అంతే! కార్లు, బెంచీలతో పాటు సాయి కూడా నేరుగా ఆకాశంలోకి ఎగిరిపోయాడు! ఇక అంతా అయిపోయింది అనుకున్నాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "కానీ పైకి వెళ్ళి తల ఎత్తి చూస్తే షాక్! మేఘాల పైన ఇంకో అందమైన తలకిందుల ఊరు ఉంది, అక్కడి జనం మనల్ని చూసి నవ్వుతున్నారు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "అసలు నిజమైన నేల ఎక్కడుందో నాకు అప్పుడే తెలిసింది! ఈ మైండ్-బ్లోయింగ్ ట్విస్ట్ నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "H": {
        "folder": "EE_H_HUSS_ILLEGAL",
        "out_name": "Ee Oorlo Hard Work HUSS Is Illegal Secret Gym Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "siren_huss",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో కష్టపడటం బ్యాన్! నువ్వు హస్స్ అని ఒక్కసారి అన్నా పోలీసులు జైల్లో వేస్తారు!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "జిమ్‌లన్నీ సీజ్ చేశారు! పుస్తకాలు చదివితే ఫైన్! అందరూ రోజంతా సోఫాలో పడుకుని ఫోన్ స్క్రోల్ చేయాల్సిందే!"},
            {"shot": 3, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "కానీ హీరో రాజు మాత్రం రాత్రి రెండు గంటలకి బేస్‌మెంట్‌లో సీక్రెట్‌గా పుషప్స్ చేస్తాడు! హస్స్… హస్స్… హస్స్!"},
            {"shot": 4, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "ఒక రాత్రి పోలీస్ డ్రోన్ ఆ హస్స్ సౌండ్ పట్టుకుంది! వెంటనే పోలీస్ సైరన్లు మోగుతూ తలుపు పగలగొట్టి లోపలికి వచ్చారు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "కానీ పోలీస్ ఆఫీసర్ రాజుని అరెస్ట్ చేయలేదు! షర్ట్ విప్పి రాజు పక్కనే పుషప్స్ స్టార్ట్ చేసి, భయ్యా నన్ను కూడా జాయిన్ చేసుకో అన్నాడు! హస్స్! హస్స్!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "ఇప్పుడు పోలీస్ స్టేషన్ మొత్తం సీక్రెట్ జిమ్ అయిపోయింది! కష్టపడే హస్స్ హీరో మీరే అయితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "I": {
        "folder": "EE_I_INVISIBLE_BOY",
        "out_name": "Ee Oorlo Nobody Can See Me Mirror Suspect Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "mystery_mirror",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో నన్ను ఎవరూ చూడలేరు! నేను వాళ్ళ ముఖం ముందు చేయి ఊపినా గాలిలా వెళ్ళిపోతారు!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "టీచర్ నా పేరు పిలవదు, షాప్‌లో బిల్ అడగరు! మొదట్లో ఫ్రీగా ఐస్ క్రీమ్ తింటూ నేను ఫుల్ ఎంజాయ్ చేశాను!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "కానీ ఒక రోజు కొత్తగా వచ్చిన అమ్మాయి నేరుగా నా కళ్ళలోకి చూసి, ఏయ్ నువ్వు నా సీట్లో కూర్చున్నావ్ అంది!"},
            {"shot": 4, "voice": "male_deep", "style": "suspense", "pauseAfter": 0.14, "text": "నన్ను ఎలా చూశావ్ అని నేను షాక్ అయి అడిగితే, ఆమె అంది… నువ్వు ఇన్విజిబుల్ కాదు, నీ తల మీద ఏముందో అద్దంలో చూసుకో!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "అద్దంలో చూస్తే నా గుండె ఆగిపోయినంత పనైంది! నా తలపై ఎర్ర అక్షరాల్లో సస్పెక్ట్ నంబర్ వన్ అని రాసి ఉంది! అందరూ కావాలనే నన్ను ఇగ్నోర్ చేస్తున్నారు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "నేనేం చేశానో నాకే గుర్తులేదు! పార్ట్ టూ కావాలంటే ఇప్పుడే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "J": {
        "folder": "EE_J_FOREHEAD_JOB",
        "out_name": "Ee Oorlo Job Written On Forehead Failure Fixer Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "glitch_hero",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో పుట్టగానే నీ నుదుటి మీద నీ జాబ్ ఏంటో రాసి ఉంటుంది! దాన్ని ఎవరూ మార్చలేరు!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "కొందరికి డాక్టర్, కొందరికి బిలియనీర్ అని బంగారు అక్షరాల్లో మెరుస్తుంది! కానీ విక్కీ నుదుటి మీద మాత్రం ఫెయిల్యూర్ అని రాసి ఉంది!"},
            {"shot": 3, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "అందరూ విక్కీని చూసి నవ్వారు, ఏ పనికీ రానివ్వలేదు! కానీ పద్దెనిమిది ఏళ్ళు రాగానే ఊరి పెద్ద బ్రిడ్జ్ కూలిపోబోయింది!"},
            {"shot": 4, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "పెద్ద పెద్ద ఇంజనీర్లు అందరూ చేతులెత్తేశారు! అప్పుడే విక్కీ ధైర్యంగా ముందుకెళ్ళి ఆ కంట్రోల్ సిస్టమ్ పట్టుకున్నాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఒక్కసారిగా విక్కీ తలపై అక్షరాలు గ్లిచ్ అయ్యాయి! అది ఫెయిల్యూర్ కాదు… ఫెయిల్యూర్ ఫిక్సర్! చిన్నప్పుడు సగమే లోడ్ అయింది! బ్రిడ్జ్ సేవ్ అయింది!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "సగం చూసి ఎవరినీ జడ్జ్ చేయొద్దు! లూజర్ హీరోగా గెలిచిన ఈ కథ నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "K": {
        "folder": "EE_K_KNOCK_TWICE",
        "out_name": "Ee Oorlo Never Open If They Knock Twice Horror Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "knock_horror",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ఎవరైనా తలుపు మూడుసార్లు తడితేనే తీయాలి… రెండుసార్లు తడితే అస్సలు తీయకూడదు!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "రెండు నాక్స్ అంటే బయట ఉన్నది మనిషి కాదు… నీ వాళ్ళ గొంతు కాపీ చేసే భయంకరమైన మిమిక్!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "ఒక రాత్రి జోరు వానలో వాళ్ళ అమ్మ గొంతులో, బాబు కీస్ మర్చిపోయా తలుపు తీయ్ అని రెండుసార్లు శబ్దం వచ్చింది! టక్… టక్!"},
            {"shot": 4, "voice": "male_deep", "style": "suspense", "pauseAfter": 0.14, "text": "హీరో గుండె వేగంగా కొట్టుకుంది! కానీ రూల్ గుర్తొచ్చి భయంతో ఆ తలుపు అస్సలు తీయలేదు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఐదు నిమిషాలకి అమ్మ ఫోన్ చేసి, నేను ఇంకా బజార్లోనే ఉన్నా అంది! అప్పుడే తన బెడ్‌రూమ్ బీరువా లోపల నుండి సౌండ్ వచ్చింది… టక్… టక్!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "బయట ఉన్నదాన్ని ఆపాను, కానీ లోపల ఉన్నదాన్ని మర్చిపోయా! గూస్‌బంప్స్ వస్తే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "N": {
        "folder": "EE_N_NOBODY_LOCKED_IN",
        "out_name": "Ee Oorlo Nobody Is Locked In Except Me Dam Hero Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "snore_hero",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ఒక్కడు కూడా సీరియస్‌గా లేడు… ఒక్క నేను తప్ప!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "మా పక్కింటాయన రెండేళ్ళుగా నిద్రపోతూనే ఉన్నాడు! ట్రాఫిక్ పోలీస్ రోడ్డు మధ్యలో ఫోన్ చూస్తున్నాడు! ప్రిన్సిపల్ చైర్‌లో తిరుగుతూ ఆడుకుంటున్నాడు!"},
            {"shot": 3, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "నేనొక్కడినే ఉదయం ఐదు గంటలకి లేచి ట్రైనింగ్, కోడింగ్, ప్రాక్టీస్ అంతా చేస్తా! హస్స్… హస్స్!"},
            {"shot": 4, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "ఒక రోజు ఊరి డ్యామ్ పగిలిపోయి స్కూల్ బస్సు కొట్టుకుపోబోయింది! అందరూ దాన్ని కూడా వీడియో తీస్తూ కూర్చున్నారు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "నేను ఒక్కడినే చిరుతలా పరిగెత్తి రెడ్ డ్యామ్ లీవర్ లాగి ఊరు మొత్తాన్ని కాపాడాను! అందరూ చప్పట్లు కొట్టి మళ్ళీ ఐదు సెకన్లలో నిద్రపోయారు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "ఈ ఊరిని నేనొక్కడినే మోయాలి! అందరికంటే సీరియస్‌గా కష్టపడే హీరో మీరే అయితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "O": {
        "folder": "EE_O_ONE_BITE_POWERS",
        "out_name": "Ee Oorlo One Bite Gives You Powers Chapati Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "boing_power",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో నువ్వు ఏది తింటే… దాని పవర్ నీకు పది నిమిషాలు వస్తుంది!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "మిరపకాయ తింటే నోటిలో నుండి మంటలు వస్తాయి! ఐస్ క్రీమ్ తింటే అన్నీ ఫ్రీజ్ అయిపోతాయి!"},
            {"shot": 3, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "స్కూల్ బుల్లీ రోజూ ఎనర్జీ డ్రింక్ తాగి సూపర్ స్పీడ్‌తో అందరినీ కొట్టేవాడు! పేద చిన్నూ లంచ్ బాక్స్‌లో మాత్రం గట్టి రబ్బరు చపాతీ మాత్రమే ఉంది!"},
            {"shot": 4, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "బుల్లీ కొట్టడానికి రాగానే చిన్నూ అమ్మ చేసిన ఆ రబ్బరు చపాతీ ఒక్క ముక్క కొరికాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "అంతే! చిన్నూ బాడీ మొత్తం ఎలాస్టిక్ రబ్బరులా మారిపోయింది! బుల్లీ పంచ్ తిరిగి బౌన్స్ అయి బుల్లీకే తగిలి ఎగిరిపడ్డాడు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "అమ్మ చేసిన చపాతీని ఇంకెప్పుడూ తిట్టను! ఈ ఫన్నీ హీరో విక్టరీ నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "P": {
        "folder": "EE_P_PAY_FOR_LUCK",
        "out_name": "Ee Oorlo You Have To Buy Luck Zero Luck Hero Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "slip_cash",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో అదృష్టాన్ని కూడా షాప్‌లో డబ్బులు పెట్టి కొనుక్కోవాలి!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "ధనవంతులు తొంభై తొమ్మిది పర్సెంట్ లక్ కొనుక్కుని చదవకుండానే టాప్ వస్తారు, లాటరీ గెలుస్తారు!"},
            {"shot": 3, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "పేద వంశీ దగ్గర డబ్బుల్లేవు, అతని లక్ సున్నా! నడిస్తే జారి పడతాడు, వర్షం కూడా వాడి మీదే పడుతుంది!"},
            {"shot": 4, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "కానీ ఒక రోజు లక్ షాప్‌లో దొంగతనం చేసి పారిపోతున్న దొంగ వంశీని ఢీకొట్టాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "వంశీ జీరో లక్ వల్ల తన చెప్పు ఊడిపోయి సరిగ్గా దొంగ కాళ్ళ మధ్యలో పడి దొంగ పట్టుబడ్డాడు! పోలీసులు వంశీకి పది లక్షల రివార్డ్ ఇచ్చారు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "కొన్నిసార్లు బ్యాడ్ లక్కే బెస్ట్ లక్ అవుతుంది! ఈ ట్విస్ట్ నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "Q": {
        "folder": "EE_Q_QUOTA_SISTER",
        "out_name": "Ee Oorlo 100 Words Limit Sister Rescue Infinity Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "tire_chime",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో రోజుకి వంద మాటలే మాట్లాడాలి! నూట ఒకటో మాట అంటే నీ గొంతు శాశ్వతంగా పోతుంది!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "అందుకే అందరూ ఒక్కో మాట దాచుకుని బతుకుతారు! కానీ అఖిల్ ఆ రోజు ఫ్రెండ్స్‌తో గొడవపడి తొంభై ఎనిమిది మాటలు వాడేశాడు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "ఇంకా రెండు మాటలే మిగిలాయి! సరిగ్గా అప్పుడే తన చిన్న చెల్లెలికి వేగంగా వస్తున్న కారు కనిపించలేదు!"},
            {"shot": 4, "voice": "male_deep", "style": "suspense", "pauseAfter": 0.14, "text": "తన గొంతు పోతుందని తెలిసినా, అఖిల్ ఒక్క క్షణం ఆలోచించకుండా మూడు మాటలు గట్టిగా అరిచాడు… చెల్లీ పక్కకి జరుగు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "చెల్లెలు బతికింది, అఖిల్ నంబర్ సున్నా అయింది! కానీ ఉదయం లేచి చూస్తే అది బంగారు ఇన్ఫినిటీగా మారింది! స్వార్థం లేని ప్రేమ ముందు రూల్ ఓడిపోయింది!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "చెల్లెలి కోసం ప్రాణమైనా ఇచ్చే అన్నయ్యలందరూ ఒక్క లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "R": {
        "folder": "EE_R_OWN_RULE",
        "out_name": "Ee Oorlo Everyone Makes Their Own Rule Genius Loophole Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "magic_pizza",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ప్రతి ఒక్కరూ తమ కోసం ఒక రూల్ పెట్టుకోవచ్చు! ఆ రూల్ ఊరంతా పాటించాల్సిందే!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "టీచర్ నా క్లాస్‌లో నిద్రపోతే ఎగిరిపోతారు అని రూల్ పెట్టింది! మా ఫ్రెండ్ నాకు రోజూ ఫ్రీ పిజ్జా ఇవ్వాలి అని రూల్ పెట్టాడు!"},
            {"shot": 3, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "అందరూ ఏదో పెద్ద పవర్ అడిగితే, సైలెంట్‌గా ఉన్న సన్నీ వంతు వచ్చినప్పుడు అందరూ నవ్వుతూ చూశారు!"},
            {"shot": 4, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "సన్నీ గోల్డెన్ స్క్రోల్ మీద ఒక్కటే లైన్ రాశాడు… ఎవరైనా రూల్ పెడితే, అది ముందు నాకు కూడా పని చేయాలి!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "అంతే! మరుసటి రోజు నుండి ఫ్రీ పిజ్జాలు, ఫ్రీ డబ్బు, సూపర్ పవర్స్ అన్నీ నేరుగా సన్నీ ఇంట్లోకే ఎగురుకుంటూ వచ్చాయి!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "ఒక్క తెలివైన ఐడియాతో ఊరంతా నా కంట్రోల్‌లోకి వచ్చింది! ఈ జీనియస్ ట్విస్ట్ నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "S": {
        "folder": "EE_S_SHADOW_TWIN",
        "out_name": "Ee Oorlo Never Look Back At Your Shadow Horror Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "shadow_horror",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ఎవరూ ఒంటరిగా నడవరు! నీ వెనకాలే నీ నీడ మనిషిలా నడుస్తుంది… దాన్ని అస్సలు వెనక్కి తిరిగి చూడకూడదు!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "రూల్ సింపుల్: నీడని తాకొద్దు, దాంతో మాట్లాడొద్దు, ఏం జరిగినా వెనక్కి తిరిగి చూడొద్దు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "కానీ ఒక రోజు రాత్రి తేజ నడుస్తుంటే, తన నీడ నేల మీద నుండి లేచి అచ్చం తన గొంతుతోనే తేజ అని పిలిచింది!"},
            {"shot": 4, "voice": "male_deep", "style": "suspense", "pauseAfter": 0.14, "text": "తేజ ఆగలేక ఒక్కసారి వెనక్కి తిరిగి చూశాడు! కానీ ఆ నీడ నవ్వలేదు… భయంతో వణుకుతూ అంది!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "నేను నీ నీడని కాను… నువ్వే నా నీడవి! నీ టైమ్ అయిపోయింది, నా ప్లేస్ నాకిచ్చేయ్ అని తేజని తన షేప్‌లోకి లాగేసింది!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "ఇప్పుడు నేల మీద నడుస్తున్నది నేను కాదు! ఈ హారర్ ట్విస్ట్ షాక్ ఇస్తే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "T": {
        "folder": "EE_T_TRAIN_TOWN",
        "out_name": "Ee Oorlo We Live On An Endless Train Circle Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "train_loop",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ఇళ్ళు లేవు! మేమంతా ఆగకుండా నడిచే ఒక పెద్ద ట్రైన్‌లోనే పుట్టి బతుకుతాం!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "ముందు బోగీల్లో ధనవంతులు, మధ్యలో స్కూళ్ళు, చివరి బోగీలో మా ఫ్యామిలీ! ఎవరూ ఇంజిన్ రూమ్ వైపు వెళ్ళకూడదు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "కానీ మనం అసలు ఎక్కడికి వెళ్తున్నామో తెలుసుకోవాలని వరుణ్ ధైర్యం చేసి ఇంజిన్ డోర్ తీసి లోపలికి వెళ్ళాడు!"},
            {"shot": 4, "voice": "male_deep", "style": "suspense", "pauseAfter": 0.14, "text": "లోపల చూస్తే డ్రైవర్ సీట్ ఖాళీగా ఉంది! అసలు ఈ ట్రైన్‌ని ఎవరూ నడపట్లేదు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ముందు అద్దంలో నుండి చూస్తే వరుణ్ షాక్! పట్టాలు గుండ్రంగా తిరిగి మళ్ళీ మా చివరి బోగీ వెనకాలే కలిసి ఉన్నాయి! యాభై ఏళ్ళుగా ఒకే సర్కిల్‌లో తిరుగుతున్నాం!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "బయట ప్రపంచం ఎలా ఉందో ఎవ్వరికీ తెలీదు! ఈ మిస్టరీ నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "U": {
        "folder": "EE_U_UPSIDE_PRICES",
        "out_name": "Ee Oorlo Gold Is 10 Rupees Trash Is 1 Crore Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "trash_rich",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో బంగారం పది రూపాయలకే దొరుకుతుంది… కానీ పాత ప్లాస్టిక్ కవర్ కోటి రూపాయలు!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "ధనవంతులంతా చిరిగిన చెప్పులు, ఖాళీ వాటర్ బాటిల్స్ లాకర్లలో దాచుకుంటారు! పెళ్ళిళ్ళలో తుప్పు పట్టిన డబ్బాలు గిఫ్ట్ ఇస్తారు!"},
            {"shot": 3, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "పేద గోపి ఇంట్లో అంతా బంగారు గిన్నెలే ఉన్నాయి! వాడి దగ్గర ఒక్క చెత్త ముక్క కూడా లేదని అందరూ నవ్వారు!"},
            {"shot": 4, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "కానీ ఒక రోజు గోపి బంగారు బకెట్ పట్టుకుని పాత డంపింగ్ యార్డ్ దగ్గర భూమి తవ్వాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "అక్కడ వందేళ్ళ నాటి ఫుల్ చెత్త గోడౌన్ దొరికింది! రాత్రికి రాత్రే బంగారు పేదవాడైన గోపి ఊరిలో నంబర్ వన్ బిలియనీర్ అయిపోయాడు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "ఇప్పుడు బంగారు కారులో కాదు, చెత్త బండిలో తిరుగుతున్నా! ఈ ఫన్నీ ట్విస్ట్ నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "V": {
        "folder": "EE_V_VOICE_3AM",
        "out_name": "Ee Oorlo Never Answer Your Name At 3 AM Horror Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "clock_3am",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో రాత్రి మూడు గంటలకి ఎవరు నీ పేరు పిలిచినా అస్సలు ఓయ్ అని పలకకూడదు!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "నువ్వు పలికితే అది నీ గొంతు దొంగిలించి, మరుసటి రోజు నీ ఫ్రెండ్స్‌ని నీ గొంతుతోనే పిలుస్తుంది!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "ఆ రాత్రి సరిగ్గా మూడు గంటలకి అర్జున్ కిటికీ బయట తన బెస్ట్ ఫ్రెండ్ గొంతులో, అర్జున్ హెల్ప్ రా అని వినిపించింది!"},
            {"shot": 4, "voice": "male_deep", "style": "suspense", "pauseAfter": 0.14, "text": "అర్జున్ భయంతో నోరు మూసుకుని ఒక్క మాట కూడా పలకకుండా సైలెంట్‌గా ఉండిపోయాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఉదయం ఆ ఫ్రెండ్ ఇంటికి వెళ్ళి చూస్తే షాక్! తన ఫ్రెండ్‌కి గొంతు పోయింది! రాత్రి నిజంగానే హెల్ప్ అడిగింది ఫ్రెండే, దెయ్యం వాడి గొంతు తీసుకెళ్ళిపోయింది!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "ఇప్పుడు వాడి గొంతుతో నన్ను ప్రతి రాత్రి పిలుస్తోంది! ఈ హారర్ ట్విస్ట్ షాక్ ఇస్తే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "W": {
        "folder": "EE_W_WALK_ALONE",
        "out_name": "Ee Oorlo Walking Alone Is Deadly Ghost Hand Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "fog_countdown",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ఒక్క అడుగు కూడా ఒంటరిగా నడవకూడదు! పక్కన ఎవరూ లేకపోతే పది సెకన్లలో మాయమైపోతావ్!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "అందుకే ఇక్కడ స్కూల్ అయినా, షాప్ అయినా అందరూ జంటలుగా, గుంపులుగానే నడుస్తారు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "కానీ ఒక రోజు కిరణ్ ఫ్రెండ్ షూ లేస్ కట్టుకోవడానికి ఆగిపోయాడు! కిరణ్ చూసుకోకుండా మలుపు తిరిగి ఒంటరిగా మిగిలిపోయాడు!"},
            {"shot": 4, "voice": "male_deep", "style": "suspense", "pauseAfter": 0.14, "text": "చుట్టూ తెల్ల పొగమంచు కమ్మేసింది! తలపై కౌంట్‌డౌన్ స్టార్ట్ అయింది… మూడు… రెండు… ఒకటి! కిరణ్ భయంతో కళ్ళు మూసుకున్నాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "కానీ ఏమీ జరగలేదు! కళ్ళు తెరిచి చూస్తే తన భుజం మీద ఒక బంగారు అదృశ్య చెయ్యి పట్టుకుని ఉంది! అది పుట్టినప్పటి నుండి కిరణ్‌తోనే నడుస్తోంది!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "ఇన్ని రోజులు నేను ఒంటరిగా ఉన్నా అనుకున్నా, కానీ ఎవరో నన్ను కాపాడుతున్నారు! ఈ ట్విస్ట్ నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "X": {
        "folder": "EE_X_XRAY_THOUGHTS",
        "out_name": "Ee Oorlo Your Thoughts Float Above Head Biryani Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "pop_romance",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో నువ్వు మనసులో ఏం ఆలోచిస్తున్నావో… అది నీ తల పైన పెద్ద బోర్డులా అందరికీ కనిపిస్తుంది!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "క్లాస్‌లో టీచర్ అర్థమైందా అంటే, నా తల పైన లంచ్ ఎప్పుడు పెడతారు అని మెరుస్తుంది! అందరూ పగలబడి నవ్వారు!"},
            {"shot": 3, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "రోహిత్ తన క్రష్ ముందుకి వెళ్ళేసరికి తన మనసులో మాట కనిపిస్తుందేమో అని ఫుల్ టెన్షన్ పడ్డాడు!"},
            {"shot": 4, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "మైండ్ బ్లాంక్ చేయడానికి రోహిత్ మనసులో బిర్యానీ, బిర్యానీ, బిర్యానీ అని జపిస్తూ నడిచాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "అది చూసి తన క్రష్ నవ్వింది! కానీ ఆమె తల పైన వచ్చిన బోర్డు చూసి రోహిత్ షాక్… వీడు కూడా నాలాగే బిర్యానీ పిచ్చోడు, ప్రపోజ్ చేసేద్దామా!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "అలా బిర్యానీ నా లైఫ్ సెట్ చేసింది! బిర్యానీ లవర్స్ అంతా ఒక్క లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "Y": {
        "folder": "EE_Y_YESTERDAY_REPEATS",
        "out_name": "Ee Oorlo Same Tuesday Repeats For 5 Years Tea Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "rewind_cup",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో ఐదేళ్ళుగా ప్రతిరోజూ మంగళవారమే వస్తుంది… కానీ అది నాకు తప్ప ఎవ్వరికీ గుర్తుండదు!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "ప్రతిరోజూ ఉదయం ఎనిమిది పదిహేనుకి కుక్క మొరుగుతుంది! ఎనిమిది ఇరవైకి టీ కొట్టు దగ్గర టీ గ్లాస్ కింద పడి పగిలిపోతుంది!"},
            {"shot": 3, "voice": "male_deep", "style": "funny", "pauseAfter": 0.14, "text": "పద్దెనిమిది వందల సార్లు అదే రోజు చూసి బోర్ కొట్టి, ఈ రోజు ఎనిమిది ఇరవైకి ఆ టీ గ్లాస్ పడకుండా కరెక్ట్‌గా క్యాచ్ పట్టాను!"},
            {"shot": 4, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "గ్లాస్ పట్టుకోగానే చుట్టూ అంతా సైలెంట్ అయిపోయింది! టీ అమ్ముతున్న అంకుల్ నవ్వు ఆపేసి సీరియస్‌గా నా వైపు చూశాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "అంకుల్ గట్టిగా నన్ను హగ్ చేసుకుని అన్నాడు… ఫైనల్‌గా ఇంకొకడు దొరికాడు రా! నలభై ఏళ్ళ నుండి నేను ఒక్కడినే ఇరుక్కుపోయాను!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "ఇప్పుడు మేమిద్దరం కలిసి బుధవారం కోసం వెతుకుతున్నాం! ఈ మైండ్-బ్లోయింగ్ ట్విస్ట్ నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
    "Z": {
        "folder": "EE_Z_ZERO_SLEEP",
        "out_name": "Ee Oorlo First To Sleep Disappears Paradise Twist Telugu #Shorts #TeluguStories #RaghuClips.mp4",
        "sfx_kind": "yawn_sunrise",
        "lines": [
            {"shot": 1, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "ఈ ఊర్లో రాత్రిపూట ఎవరు ముందు నిద్రపోతారో… వాళ్ళు ఉదయానికి మాయమైపోతారు!"},
            {"shot": 2, "voice": "narrator", "style": "calm", "pauseAfter": 0.14, "text": "అందుకే రాత్రి పదకొండు అవ్వగానే అందరూ కాఫీలు తాగుతూ లైట్లు వేసుకుని భయంతో మెలకువగా ఉంటారు!"},
            {"shot": 3, "voice": "female_young", "style": "shock", "pauseAfter": 0.14, "text": "సిద్ధూ మూడు రోజులుగా నిద్రలేక కళ్ళు మూసుకుపోతున్నాయి! అప్పుడే రాత్రి రెండు గంటలకి పక్కన ఒక చిన్న బాబు ఆకలితో నిద్రపోబోతున్నాడు!"},
            {"shot": 4, "voice": "male_deep", "style": "suspense", "pauseAfter": 0.14, "text": "ఆ చిన్న బాబుని కాపాడటానికి సిద్ధూ కావాలనే తన లైట్ ఆఫ్ చేసి అందరికంటే ముందు నిద్రపోయాడు!"},
            {"shot": 5, "voice": "narrator", "style": "hook", "pauseAfter": 0.14, "text": "కళ్ళు తెరిచి చూస్తే షాక్! మాయమైన వాళ్ళంతా ఒక అందమైన, బంగారు, ప్రశాంతమైన కొత్త ఊర్లో హాయిగా ఉన్నారు! భయపడి మేల్కొని ఉన్నవాళ్ళే అసలు శిక్షలో ఉన్నారు!"},
            {"shot": 6, "voice": "narrator", "style": "warm", "pauseAfter": 0.10, "text": "మంచి మనసుతో చేసిన త్యాగం ఎప్పుడూ స్వర్గాన్నే ఇస్తుంది! ఈ ఎమోషనల్ ట్విస్ట్ నచ్చితే లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి… అందుకే,"},
        ],
    },
}


def build_sfx(ep_dir: Path, total_frames: int, kind: str, seed: int):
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

    dur_s = total_frames / 30.0
    # Crisp rhythmic beat cues synced to the 6-shot story arc!
    add_s(S.whoosh(0.38, R), 0.35, 0.22)
    add_s(S.clink(R), dur_s * 0.18, 0.20)
    add_s(S.whoosh(0.42, R), dur_s * 0.38, 0.24)
    if "horror" in kind or "3am" in kind or "fog" in kind:
        # Eerie low sub-bass thump + double wood knock!
        for k_t in [dur_s * 0.48, dur_s * 0.50, dur_s * 0.74, dur_s * 0.76]:
            t = np.linspace(0, 0.16, int(0.16 * SR), endpoint=False)
            add_s(np.sin(2 * np.pi * 115 * t) * np.exp(-t * 32), k_t, 0.32)
        t_sub = np.linspace(0, 2.2, int(2.2 * SR), endpoint=False)
        add_s(np.sin(2 * np.pi * 55 * t_sub) * np.exp(-t_sub * 1.1), dur_s * 0.72, 0.30)
    elif "huss" in kind or "boing" in kind or "pizza" in kind or "trash" in kind or "pop" in kind:
        add_s(S.hammer_hit(R, big=0.8), dur_s * 0.56, 0.28)
        add_s(S.clink(R), dur_s * 0.72, 0.28)
        add_s(S.applause(5.2, R), dur_s * 0.76, 0.20)
    else:
        add_s(S.whoosh(0.50, R), dur_s * 0.62, 0.28)
        t_ch = np.linspace(0, 1.8, int(1.8 * SR), endpoint=False)
        chord = (np.sin(2 * np.pi * 523.25 * t_ch) + 0.7 * np.sin(2 * np.pi * 659.25 * t_ch)) * np.exp(-t_ch * 1.4)
        add_s(chord, dur_s * 0.72, 0.28)
        add_s(S.applause(4.5, R), dur_s * 0.78, 0.18)

    add_s(S.clink(R), dur_s - 2.4, 0.20)

    audio_dir = ep_dir / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)
    raw = audio_dir / "mix_raw.wav"
    out = audio_dir / "mix_nomusic.wav"
    D.write_wav(str(raw), voice_st * 0.92 + sfx * 0.56)
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", str(raw), "-af", "highpass=f=75,acompressor=threshold=-18dB:ratio=2.2:attack=8:release=110,loudnorm=I=-14.1:TP=-1.0:LRA=6", "-ar", "48000", "-ac", "2", "-c:a", "pcm_s24le", str(out)],
        check=True,
    )


async def run_letters(letters):
    manifest = {}
    for idx, ch in enumerate(letters):
        spec = EPISODES[ch]
        ep_dir = RAW / spec["folder"]
        src_dir = ep_dir / "render" / "src"
        src_dir.mkdir(parents=True, exist_ok=True)
        script_path = ep_dir / "dub_script.json"
        script_path.write_text(json.dumps(spec["lines"], ensure_ascii=False, indent=2), encoding="utf-8")

        await DUB.build_dub(ep_dir, script_path, src_dir)
        timings = json.loads((ep_dir / "voice" / "line_timings.json").read_text(encoding="utf-8"))
        rms_arr = json.loads((ep_dir / "voice" / "voice_rms.json").read_text(encoding="utf-8"))
        total_frames = len(rms_arr)
        build_sfx(ep_dir, total_frames, spec["sfx_kind"], 2000 + ord(ch))

        # Write tiny Remotion entry files wired to our bespoke A-Z 3D World!
        shot_bounds = []
        for i, ln in enumerate(timings):
            a = 0 if i == 0 else int(ln["startFrame"])
            b = total_frames if i == len(timings) - 1 else int(timings[i + 1]["startFrame"])
            shot_bounds.append({"id": i + 1, "a": a, "b": b})

        (src_dir / "config.json").write_text(
            json.dumps({"letter": ch, "totalFrames": total_frames, "shots": shot_bounds}, indent=2),
            encoding="utf-8",
        )
        (src_dir / "Short.tsx").write_text(
            f"""import React from "react";
import {{ EeOorloAlphabetShort }} from "../../../../../RaghuClips/engine/cinema/EeOorloAlphabetShort";
import cfg from "./config.json";
import wordsRaw from "./words.json";
export const FRAMES = cfg.totalFrames;
export const Short: React.FC = () => <EeOorloAlphabetShort letter="{ch}" shots={{cfg.shots}} words={{wordsRaw as any}} />;
""",
            encoding="utf-8",
        )
        (src_dir / "Root.tsx").write_text(
            """import React from "react";
import { Composition } from "remotion";
import { FRAMES, Short } from "./Short";
export const RemotionRoot: React.FC = () => (
  <Composition id="EeAZShort" component={Short} durationInFrames={FRAMES} fps={30} width={1440} height={2560} />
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
        manifest[ch] = {"dir": str(ep_dir), "out": spec["out_name"], "frames": total_frames}
        print(f"[READY {ch}] {spec['folder']} -> {total_frames}f ({total_frames/30:.1f}s)")
    return manifest


if __name__ == "__main__":
    letters = [a.upper() for a in sys.argv[1:]] or list(EPISODES.keys())
    asyncio.run(run_letters(letters))
