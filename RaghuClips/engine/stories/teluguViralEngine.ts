// RAGHUCLIPS · 100% TELUGU 35-40s ENDING-FIRST CIRCULAR QUESTION-CHAIN VIRAL ENGINE
// ("stories/teluguViralEngine.ts")
// Global Mandatory Language: TELUGU (తెలుగు) ONLY!
// Global Mandatory Format:
//   - 35-40 seconds MAX (1050-1200 frames @ 30fps)
//   - ENDING-FIRST CIRCULAR TWIST: Show the shocking ending at 0.0s -> rewind & explain ->
//     twist viewer expectations -> arrive RIGHT BACK at the exact opening moment!
//   - NESTED QUESTION-CHAIN LADDER:
//     Open Loop Q1 -> Answer Q1 AS Question Q2 -> Close Q2 + Open Q3 (make viewer doubt themselves!)
//     -> Close Q3 with Physics Analogy + Open Q4 -> Twist Close Q4 + Seamless Telugu Loop-Bridge into Q1!
//   - LOCKED CINEMA PRIME LENSES (35mm / 50mm / 65mm ONLY — ZERO zoom-pumping!)
import { CinemaPrimeId } from "../cinema/cinemaLenses";

export interface QuestionLoopBeat {
  beatNo: 1 | 2 | 3 | 4 | 5;
  timeWindowSec: [number, number];
  role:
    | "ENDING_FIRST_HOOK_Q1"
    | "ANSWER_Q1_AS_Q2"
    | "CLOSE_Q2_OPEN_Q3_SELF_DOUBT"
    | "CLOSE_Q3_ANALOGY_OPEN_Q4"
    | "TWIST_CLOSE_Q4_LOOP_TO_OPENING";
  lens: CinemaPrimeId;
  /** Which previous question this beat closes (null for beat 1) */
  closesQuestionId: string | null;
  /** Which new question this beat opens inside the viewer's mind */
  opensQuestionId: string;
  /** Exact spoken Telugu lines (natural conversational Telugu!) */
  teluguLine: string;
  /** Visual & physics direction (crowd watching, sinking physics, camera rail move) */
  visualPhysicsNote: string;
}

export interface TeluguCircularStory {
  id: string;
  titleTe: string;
  titleEn: string;
  uploadTitle100: string;
  targetDurationSec: number;
  showsEndingAtStart: boolean;
  returnsToOpeningShot: boolean;
  /** Final half-sentence that seamlessly feeds into Beat 1 word #1 for infinite looping! */
  loopBridgeTailTe: string;
  /** Hidden visual clue visible at 0.0s that only makes sense on rewatch! */
  rewatchTwistClue: string;
  beats: [
    QuestionLoopBeat,
    QuestionLoopBeat,
    QuestionLoopBeat,
    QuestionLoopBeat,
    QuestionLoopBeat
  ];
}

export interface TeluguAuditResult {
  id: string;
  score: number;
  pass: boolean;
  wordCount: number;
  estimatedSec: number;
  teluguRatio: number;
  questionChains: number;
  issues: string[];
}

/**
 * Automated 0-100 Viral Quality Auditor for 35-40s Telugu Ending-First Question-Chain Shorts.
 */
export function auditTeluguCircularStory(story: TeluguCircularStory): TeluguAuditResult {
  const fullText = story.beats.map((b) => b.teluguLine).join(" ");
  const words = fullText
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);
  const wordCount = words.length;
  // Conversational energetic spoken Telugu runs ~2.55 words/sec (agglutinative words are longer than English!)
  const estimatedSec = Number((wordCount / 2.55).toFixed(1));

  // Verify Telugu Unicode dominance (U+0C00..U+0C7F)
  const chars = fullText.replace(/[\s0-9.,?!—–\-:'"()]/g, "");
  const teluguChars = (chars.match(/[\u0C00-\u0C7F]/g) || []).length;
  const teluguRatio = chars.length > 0 ? teluguChars / chars.length : 0;

  const issues: string[] = [];
  let score = 100;

  if (teluguRatio < 0.88) {
    score -= 35;
    issues.push(`Telugu script ratio too low (${(teluguRatio * 100).toFixed(0)}%, need >= 88%)`);
  }
  if (story.targetDurationSec < 35 || story.targetDurationSec > 40) {
    score -= 20;
    issues.push(`Target duration ${story.targetDurationSec}s outside strict 35-40s window`);
  }
  if (estimatedSec < 28 || estimatedSec > 43) {
    score -= 15;
    issues.push(`Estimated Telugu speech runtime ${estimatedSec}s (${wordCount} words) outside 35-40s pace`);
  }
  if (!story.showsEndingAtStart || !story.returnsToOpeningShot) {
    score -= 25;
    issues.push("Must show Ending first at 0.0s AND twist back into the exact Opening shot");
  }

  // Verify Question-Chain Ladder (answers must open the next question!)
  let questionChains = 0;
  for (let i = 0; i < story.beats.length; i++) {
    const b = story.beats[i];
    if (i > 0 && b.closesQuestionId && b.opensQuestionId) questionChains++;
    if (i < 4 && !b.teluguLine.includes("?")) {
      score -= 8;
      issues.push(`Beat ${b.beatNo} missing direct viewer-provoking question mark '?'`);
    }
  }
  if (questionChains < 4) {
    score -= 20;
    issues.push(`Need 4 nested Question-Chain transitions, got ${questionChains}`);
  }
  if (!story.loopBridgeTailTe || story.loopBridgeTailTe.trim().length < 6) {
    score -= 10;
    issues.push("Missing seamless Telugu loop-bridge tail");
  }
  if (story.uploadTitle100.length > 100) {
    score -= 10;
    issues.push(`Upload title exceeds 100 chars (${story.uploadTitle100.length})`);
  }

  return {
    id: story.id,
    score: Math.max(0, score),
    pass: score >= 85 && issues.length === 0,
    wordCount,
    estimatedSec,
    teluguRatio: Number(teluguRatio.toFixed(2)),
    questionChains,
    issues,
  };
}

/**
 * 10 Production-Ready 35-40s Telugu Ending-First Circular Question-Chain Viral Scripts!
 * Every single script:
 *  - Starts with the shocking ENDING at 0.0s
 *  - Answers every question by turning it into a sharper question that makes viewers doubt themselves
 *  - Ends by twisting back into the EXACT opening shot with a seamless Telugu loop-bridge
 *  - Uses ONLY locked 35mm / 50mm / 65mm cinema prime lenses
 */
export const TELUGU_VIRAL_STORIES: TeluguCircularStory[] = [
  {
    id: "vasa_warship_te",
    titleTe: "చిన్న గాలికే మునిగిన యుద్ధనౌక!",
    titleEn: "The Warship Sunk by One Breeze (1628)",
    uploadTitle100: "చిన్న గాలికే మునిగిన యుద్ధనౌక! 😱 #telugushorts #history #facts #vasa",
    targetDurationSec: 38,
    showsEndingAtStart: true,
    returnsToOpeningShot: true,
    loopBridgeTailTe: "అందుకే ఆ రోజు...",
    rewatchTwistClue: "At 0.0s the gilded King Gustav crest is gleaming right on the stern as the ship sinks — proving he designed it himself!",
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 6],
        role: "ENDING_FIRST_HOOK_Q1",
        lens: "35mm",
        closesQuestionId: null,
        opensQuestionId: "Q1_WHY_SANK",
        teluguLine: "వెయ్యి మంది చూస్తుండగా, దేశంలోనే అతిపెద్ద యుద్ధనౌక... ఒక్క చిన్న గాలికి ఎందుకు మునిగిపోయింది? శత్రువులు బాంబు వేశారనుకుంటున్నారా?",
        visualPhysicsNote: "35mm locked wide harbor dolly: Vasa hull actively capsizing under real Archimedes physics, white foam bursts erupting, 18 dock spectators gasping & pointing in staggered shock wave!",
      },
      {
        beatNo: 2,
        timeWindowSec: [6, 13],
        role: "ANSWER_Q1_AS_Q2",
        lens: "50mm",
        closesQuestionId: "Q1_WHY_SANK",
        opensQuestionId: "Q2_WHY_ENGINEERS_SCARED",
        teluguLine: "కానే కాదు! ఒక్క బుల్లెట్ కూడా తగలలేదు. మరి మూడు నెలల ముందే ఈ ఓడ మునుగుతుందని తెలిసిన ఇంజనీర్లు... రాజుకు ఆ నిజం ఎందుకు చెప్పలేకపోయారు?",
        visualPhysicsNote: "50mm locked medium glide into sunlit Royal Palace: Blueprint board shaking in Shipwright Nils's hands as King Gustav looms with gold scepter.",
      },
      {
        beatNo: 3,
        timeWindowSec: [13, 21],
        role: "CLOSE_Q2_OPEN_Q3_SELF_DOUBT",
        lens: "65mm",
        closesQuestionId: "Q2_WHY_ENGINEERS_SCARED",
        opensQuestionId: "Q3_WHY_TOP_HEAVY",
        teluguLine: "ఎందుకంటే ఆ రాజుకు కోపం వస్తే తలలు ఎగిరిపోతాయి! అందుకే పైన అరవై నాలుగు భారీ ఫిరంగులు పెట్టించాడు. కానీ కింద బరువు లేకపోతే ఏమవుతుందో... మీరు సూపర్‌మార్కెట్ ట్రాలీలో ఎప్పుడైనా చూశారా?",
        visualPhysicsNote: "65mm portrait prime on smug King Gustav -> crisp cut to 50mm Supermarket Cereal Aisle where an overloaded cart tips over under real rigid-body gravity & spills boxes!",
      },
      {
        beatNo: 4,
        timeWindowSec: [21, 30],
        role: "CLOSE_Q3_ANALOGY_OPEN_Q4",
        lens: "50mm",
        closesQuestionId: "Q3_WHY_TOP_HEAVY",
        opensQuestionId: "Q4_WHO_PUNISHED",
        teluguLine: "పైభాగం బరువైతే, చిన్న మలుపుకే ట్రాలీలా బోల్తా పడుతుంది! సరే, కోట్ల రూపాయల యుద్ధనౌక ఇరవై నిమిషాల్లో మునిగిపోయింది... మరి కోర్టులో శిక్ష ఎవరికి పడిందో మీరు గెస్ చేయగలరా?",
        visualPhysicsNote: "50mm locked courtroom dolly: Judge Otto sweating beneath huge gilded portrait 'రాజుగారే డిజైనర్!' while crowd murmurs.",
      },
      {
        beatNo: 5,
        timeWindowSec: [30, 38],
        role: "TWIST_CLOSE_Q4_LOOP_TO_OPENING",
        lens: "35mm",
        closesQuestionId: "Q4_WHO_PUNISHED",
        opensQuestionId: "Q1_WHY_SANK",
        teluguLine: "కెప్టెన్‌కి కాదు, ఇంజనీర్లకి కాదు — ఎవరికీ పడలేదు! ఎందుకంటే డిజైన్ అప్రూవ్ చేసింది స్వయంగా రాజుగారే! సో జడ్జి కేసు క్లోజ్ చేశాడు... అందుకే ఆ రోజు...",
        visualPhysicsNote: "Judge slams 'ఎవరి తప్పూ లేదు!' stamp -> smooth match-cut right back to 35mm Opening Harbor shot of Vasa sinking before the cheering-turned-shocked crowd (exact seamless loop into 0.0s)!",
      },
    ],
  },
  {
    id: "grave_bell_te",
    titleTe: "అర్ధరాత్రి మోగిన సమాధి గంట!",
    titleEn: "What the Grave Bell Really Meant",
    uploadTitle100: "అర్ధరాత్రి మోగిన సమాధి గంట! అసలు నిజం ఏంటి? 😱 #telugushorts #facts #mystery",
    targetDurationSec: 37,
    showsEndingAtStart: true,
    returnsToOpeningShot: true,
    loopBridgeTailTe: "అందుకే మళ్ళీ ఆ రాత్రి...",
    rewatchTwistClue: "At 0.0s the string tied to the bell twitches gently from wind-blown ivy — plus a real hand inside!",
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 6],
        role: "ENDING_FIRST_HOOK_Q1",
        lens: "50mm",
        closesQuestionId: null,
        opensQuestionId: "Q1_WHY_BELL_RINGING",
        teluguLine: "అర్ధరాత్రి స్మశానంలో... ఒక సమాధి పైన ఉన్న గంట దానంతట అదే ఎందుకు మోగుతోంది? దెయ్యం అనుకుని భయపడుతున్నారా?",
        visualPhysicsNote: "50mm foggy midnight cemetery dolly: brass grave bell violently swaying on physics pendulum while watchman freezes.",
      },
      {
        beatNo: 2,
        timeWindowSec: [6, 13],
        role: "ANSWER_Q1_AS_Q2",
        lens: "65mm",
        closesQuestionId: "Q1_WHY_BELL_RINGING",
        opensQuestionId: "Q2_WHY_TIE_STRING",
        teluguLine: "దెయ్యం కాదు — లోపల ఉన్న మనిషి బతికే ఉన్నాడు! కానీ పాతకాలంలో చనిపోయిన వాళ్ళ వేలికి... ఇలాంటి గంట తాడు ఎందుకు కట్టేవాళ్ళో తెలుసా?",
        visualPhysicsNote: "65mm lantern-lit close-up on trembling watchman pulling shovel, fog drifting past gravestones.",
      },
      {
        beatNo: 3,
        timeWindowSec: [13, 21],
        role: "CLOSE_Q2_OPEN_Q3_SELF_DOUBT",
        lens: "50mm",
        closesQuestionId: "Q2_WHY_TIE_STRING",
        opensQuestionId: "Q3_HOW_OFTEN_REAL",
        teluguLine: "అప్పట్లో స్టెతస్కోప్ లేదు — కోమాలో ఉన్నవాళ్ళని కూడా పొరపాటున పూడ్చేసేవాళ్ళు! మెలకువ వస్తే తాడు లాగడానికి గంట పెట్టారు. మరి నిజంగా ఎంతమంది అలా ప్రాణాలతో బయటపడ్డారో తెలుసా?",
        visualPhysicsNote: "50mm cutaway cross-section of wooden coffin, vertical string running cleanly up to surface brass bell.",
      },
      {
        beatNo: 4,
        timeWindowSec: [21, 29],
        role: "CLOSE_Q3_ANALOGY_OPEN_Q4",
        lens: "35mm",
        closesQuestionId: "Q3_HOW_OFTEN_REAL",
        opensQuestionId: "Q4_WHY_STILL_RANG",
        teluguLine: "ఒక్కరు కూడా కాదు — రికార్డుల్లో సున్నా! ఇదేం ట్విస్ట్ అనుకుంటున్నారా? మరి మనుషులు లాగకపోతే... ఆ గంటలు రాత్రంతా ఎందుకు మోగేవో గెస్ చేయగలరా?",
        visualPhysicsNote: "35mm wide cemetery vista: 14 terrified villagers peeking over the stone wall as three bells start ringing at once!",
      },
      {
        beatNo: 5,
        timeWindowSec: [29, 37],
        role: "TWIST_CLOSE_Q4_LOOP_TO_OPENING",
        lens: "50mm",
        closesQuestionId: "Q4_WHY_STILL_RANG",
        opensQuestionId: "Q1_WHY_BELL_RINGING",
        teluguLine: "లోపల వాయువులు పెరిగి శరీరం కదలడం వల్ల... గాలి వీచిన ప్రతిసారీ గంట మోగి, వాచ్‌మెన్‌కి హార్ట్ ఎటాక్ తెప్పించేది! అందుకే మళ్ళీ ఆ రాత్రి...",
        visualPhysicsNote: "Watchman deadpan drop of shovel -> smooth physics camera glide straight back to opening swaying brass bell!",
      },
    ],
  },
  {
    id: "pink_prison_te",
    titleTe: "పింక్ గదిలో 15 నిమిషాల మ్యాజిక్!",
    titleEn: "The Pink Prison Cell Experiment",
    uploadTitle100: "పింక్ గదిలో 15 నిమిషాల్లో కోపం ఎందుకు పోయింది? 🧠 #telugushorts #psychology",
    targetDurationSec: 36,
    showsEndingAtStart: true,
    returnsToOpeningShot: true,
    loopBridgeTailTe: "అందుకే మళ్ళీ లోపలికి వెళ్ళగానే...",
    rewatchTwistClue: "At 0.0s the wall clock reads 0:15 — just before minute 30 when the opposite effect hits!",
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 6],
        role: "ENDING_FIRST_HOOK_Q1",
        lens: "50mm",
        closesQuestionId: null,
        opensQuestionId: "Q1_WHY_CALM",
        teluguLine: "భయంకరమైన కోపంతో గొడవపడే ఖైదీలు... ఈ పింక్ గదిలోకి వెళ్ళిన పదిహేను నిమిషాల్లోనే ఎందుకు సైలెంట్ అయిపోయారు? మందు ఏమైనా ఇచ్చారా?",
        visualPhysicsNote: "50mm locked dolly into bright bubble-gum pink cell: tough inmate sitting calmly while guards stare through bars.",
      },
      {
        beatNo: 2,
        timeWindowSec: [6, 13],
        role: "ANSWER_Q1_AS_Q2",
        lens: "65mm",
        closesQuestionId: "Q1_WHY_CALM",
        opensQuestionId: "Q2_HOW_COLOR_WEAKENS",
        teluguLine: "మందు లేదు, శిక్ష లేదు — కేవలం గోడ రంగు వల్లే! కానీ ఒక సాధారణ పింక్ రంగు... మనిషి కండరాల బలాన్నే ఎలా తగ్గించగలదో మీరు నమ్ముతారా?",
        visualPhysicsNote: "65mm portrait on scientist holding clipboard with pulse graph dropping fast.",
      },
      {
        beatNo: 3,
        timeWindowSec: [13, 21],
        role: "CLOSE_Q2_OPEN_Q3_SELF_DOUBT",
        lens: "50mm",
        closesQuestionId: "Q2_HOW_COLOR_WEAKENS",
        opensQuestionId: "Q3_WHY_STOPPED",
        teluguLine: "బేకర్-మిల్లర్ పింక్ అనే ఈ రంగు మెదడులో హార్ట్ రేట్ తగ్గిస్తుంది! వెంటనే దేశమంతా జైళ్ళకు పింక్ వేసేశారు. మరి ఇంత బాగా పనిచేస్తే... ఆరు నెలల్లోనే దాన్ని ఎందుకు ఆపేశారో తెలుసా?",
        visualPhysicsNote: "50mm wide prison corridor: crew frantically painting bars bright pink while inmates blink.",
      },
      {
        beatNo: 4,
        timeWindowSec: [21, 29],
        role: "CLOSE_Q3_ANALOGY_OPEN_Q4",
        lens: "35mm",
        closesQuestionId: "Q3_WHY_STOPPED",
        opensQuestionId: "Q4_WHAT_HAPPENED_30MIN",
        teluguLine: "ఎందుకంటే ఆ మ్యాజిక్ కేవలం పదిహేను నిమిషాలే పనిచేస్తుంది! మరి ముప్పై నిమిషాలు దాటాక ఆ ఖైదీలకు ఏమైందో ఊహించగలరా?",
        visualPhysicsNote: "35mm clock sweeping past 30 minutes as inmate's eyebrows slowly furrow in glowing pink room.",
      },
      {
        beatNo: 5,
        timeWindowSec: [29, 36],
        role: "TWIST_CLOSE_Q4_LOOP_TO_OPENING",
        lens: "50mm",
        closesQuestionId: "Q4_WHAT_HAPPENED_30MIN",
        opensQuestionId: "Q1_WHY_CALM",
        teluguLine: "మెదడు ఆ రంగుకు విసిగిపోయి... ముందుకంటే రెట్టింపు కోపంతో గోడల పెయింట్ గోకేశారు! అందుకే మళ్ళీ లోపలికి వెళ్ళగానే...",
        visualPhysicsNote: "Guard sheepishly closing cell door -> smooth glide back to Opening 0:15 calm pink cell shot!",
      },
    ],
  },
  {
    id: "storm_oil_te",
    titleTe: "ఒక్క డబ్బా నూనె ఆపిన తుఫాను!",
    titleEn: "Why Sailors Poured Oil Into Storms",
    uploadTitle100: "సముద్రంలో నూనె పోస్తే తుఫాను ఎందుకు ఆగింది? 🌊 #telugushorts #science #facts",
    targetDurationSec: 36,
    showsEndingAtStart: true,
    returnsToOpeningShot: true,
    loopBridgeTailTe: "అందుకే ఆ కెప్టెన్ వెంటనే...",
    rewatchTwistClue: "At 0.0s a rainbow shimmer sits across the smooth glass-like sea right next to towering storm waves!",
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 6],
        role: "ENDING_FIRST_HOOK_Q1",
        lens: "35mm",
        closesQuestionId: null,
        opensQuestionId: "Q1_WHY_POUR_OIL",
        teluguLine: "భయంకరమైన తుఫాను అలలు ఓడను ముంచేస్తుంటే... ఈ నావికులు సముద్రంలో వంట నూనె ఎందుకు పోస్తున్నారు? వాళ్ళకి పిచ్చి పట్టిందా?",
        visualPhysicsNote: "35mm locked storm deck shot: physics waves crashing, sailor tipping glowing oil barrel overboard, shimmering calm ring spreading!",
      },
      {
        beatNo: 2,
        timeWindowSec: [6, 13],
        role: "ANSWER_Q1_AS_Q2",
        lens: "50mm",
        closesQuestionId: "Q1_WHY_POUR_OIL",
        opensQuestionId: "Q2_HOW_ONE_BARREL",
        teluguLine: "పిచ్చి కాదు — ఆ ఒక్క బారెల్ నూనే వాళ్ళ ప్రాణాలు కాపాడింది! కానీ అంత పెద్ద సముద్రాన్ని... కేవలం కొన్ని లీటర్ల నూనె ఎలా ఆపగలదో తెలుసా?",
        visualPhysicsNote: "50mm medium shot: captain pointing over rail as jagged whitecaps suddenly turn smooth as glass!",
      },
      {
        beatNo: 3,
        timeWindowSec: [13, 21],
        role: "CLOSE_Q2_OPEN_Q3_SELF_DOUBT",
        lens: "50mm",
        closesQuestionId: "Q2_HOW_ONE_BARREL",
        opensQuestionId: "Q3_WHY_NOT_TODAY",
        teluguLine: "నూనె నీటిపై ఒక అణువు మందం పొరలా పరుచుకుని, గాలి పట్టును కట్ చేస్తుంది — దాంతో అలలు విరగడం ఆగిపోతుంది! మరి ఇంత అద్భుతమైన ట్రిక్... ఈ రోజుల్లో షిప్పులు ఎందుకు వాడట్లేదు?",
        visualPhysicsNote: "50mm clean physics diagram on sea surface showing wind arrows sliding off golden oil film.",
      },
      {
        beatNo: 4,
        timeWindowSec: [21, 29],
        role: "CLOSE_Q3_ANALOGY_OPEN_Q4",
        lens: "65mm",
        closesQuestionId: "Q3_WHY_NOT_TODAY",
        opensQuestionId: "Q4_WHICH_OIL",
        teluguLine: "పెట్రోల్ పోస్తే సముద్రం కలుషితమవుతుంది కాబట్టి బ్యాన్ చేశారు! కానీ ఆ రోజుల్లో వాళ్ళు వాడింది ఏ నూనెనో తెలిస్తే... మీరు షాక్ అవుతారా?",
        visualPhysicsNote: "65mm reaction on lookout sailor holding a smelly fish-oil jug with a disgusted face.",
      },
      {
        beatNo: 5,
        timeWindowSec: [29, 36],
        role: "TWIST_CLOSE_Q4_LOOP_TO_OPENING",
        lens: "35mm",
        closesQuestionId: "Q4_WHICH_OIL",
        opensQuestionId: "Q1_WHY_POUR_OIL",
        teluguLine: "చేపల నూనె, ఆలివ్ నూనె — వాసన భరించలేకపోయినా, ప్రాణం కంటే ఎక్కువ కాదు కదా! అందుకే ఆ కెప్టెన్ వెంటనే...",
        visualPhysicsNote: "Crew pinching noses while cheering -> smooth glide back to opening storm-oil barrel pour!",
      },
    ],
  },
  {
    id: "cart_stopped_army_te",
    titleTe: "ఒక్క బండి ఆపిన పది వేల సైన్యం!",
    titleEn: "How One Broken Cart Stopped an Army",
    uploadTitle100: "ఒక్క విరిగిన బండి పది వేల సైన్యాన్ని ఎలా ఆపింది? 😱 #telugushorts #history",
    targetDurationSec: 36,
    showsEndingAtStart: true,
    returnsToOpeningShot: true,
    loopBridgeTailTe: "అందుకే మళ్ళీ ఆ వంతెనపై...",
    rewatchTwistClue: "At 0.0s the farmer is calmly eating an apple right behind his wedged wheel while 20 soldiers glare!",
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 6],
        role: "ENDING_FIRST_HOOK_Q1",
        lens: "35mm",
        closesQuestionId: null,
        opensQuestionId: "Q1_WHY_STOPPED",
        teluguLine: "పది వేల మంది సాయుధ సైన్యం... ఒక్క విరిగిన కట్టె బండి ముందు ఎందుకు ఆగిపోయింది? ఆ బండిలో బాంబులు ఉన్నాయా?",
        visualPhysicsNote: "35mm wide stone bridge shot: wooden cart wedged diagonally across narrow arch, 18 armored soldiers stuck fuming behind it!",
      },
      {
        beatNo: 2,
        timeWindowSec: [6, 13],
        role: "ANSWER_Q1_AS_Q2",
        lens: "50mm",
        closesQuestionId: "Q1_WHY_STOPPED",
        opensQuestionId: "Q2_WHY_NOT_PUSH",
        teluguLine: "బాంబులు లేవు — అందులో కేవలం క్యాబేజీలు మాత్రమే ఉన్నాయి! మరి అంత పెద్ద సైన్యం ఆ బండిని పక్కకు తోసేయకుండా... మూడు గంటలు ఎందుకు చూస్తూ నిల్చుంది?",
        visualPhysicsNote: "50mm medium shot: general stomping foot while farmer shrugs innocently beside cabbage pile.",
      },
      {
        beatNo: 3,
        timeWindowSec: [13, 21],
        role: "CLOSE_Q2_OPEN_Q3_SELF_DOUBT",
        lens: "65mm",
        closesQuestionId: "Q2_WHY_NOT_PUSH",
        opensQuestionId: "Q3_WHO_PAID",
        teluguLine: "ఎందుకంటే ఆ ఇరుకైన వంతెన మీద బండి ఇరుక్కుపోయింది — నదిలోకి తోస్తే కింద ఉన్న వాళ్ళ సప్లై పడవలు మునిగిపోతాయి! కానీ ఆ బండి చక్రం సరిగ్గా అక్కడే ఎందుకు విరిగిందో ఆలోచించారా?",
        visualPhysicsNote: "65mm tight portrait on farmer winking slyly while looking at a pre-sawed wooden axle.",
      },
      {
        beatNo: 4,
        timeWindowSec: [21, 29],
        role: "CLOSE_Q3_ANALOGY_OPEN_Q4",
        lens: "50mm",
        closesQuestionId: "Q3_WHO_PAID",
        opensQuestionId: "Q4_WHAT_HAPPENED_NEXT",
        teluguLine: "అది ప్రమాదం కాదు — శత్రు రాజు ఆ రైతుకి బంగారు నాణేలు ఇచ్చి చక్రాన్ని కోయించాడు! మరి ఆ మూడు గంటల ఆలస్యంతో యుద్ధం ఏమైందో తెలుసా?",
        visualPhysicsNote: "50mm flashback: glinting gold pouch dropping into farmer's palm with physics bounce.",
      },
      {
        beatNo: 5,
        timeWindowSec: [29, 36],
        role: "TWIST_CLOSE_Q4_LOOP_TO_OPENING",
        lens: "35mm",
        closesQuestionId: "Q4_WHAT_HAPPENED_NEXT",
        opensQuestionId: "Q1_WHY_STOPPED",
        teluguLine: "సైన్యం కోటకు చేరేలోపే శత్రువులు గేట్లు మూసేశారు — ఒక్క క్యాబేజీ బండి యుద్ధాన్నే గెలిచింది! అందుకే మళ్ళీ ఆ వంతెనపై...",
        visualPhysicsNote: "Heavy castle portcullis slamming shut -> match-cut back to opening wedged cabbage cart on the bridge!",
      },
    ],
  },
  {
    id: "japanese_window_te",
    titleTe: "జపాన్ చట్టాన్ని దాటిన చిన్న కిటికీ!",
    titleEn: "The Tiny Window That Beat Japan's Law",
    uploadTitle100: "ఒక్క చిన్న కిటికీ జపాన్ చట్టాన్నే ఎలా దాటింది? 🤯 #telugushorts #japan #facts",
    targetDurationSec: 36,
    showsEndingAtStart: true,
    returnsToOpeningShot: true,
    loopBridgeTailTe: "అందుకే బయటికి రాగానే...",
    rewatchTwistClue: "At 0.0s the player holds a tiny golden plastic token, NOT cash — which only makes sense at second 24!",
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 6],
        role: "ENDING_FIRST_HOOK_Q1",
        lens: "50mm",
        closesQuestionId: null,
        opensQuestionId: "Q1_WHY_WINDOW",
        teluguLine: "జపాన్‌లో గ్యాంబ్లింగ్ పూర్తిగా నిషేధం — అయినా ఈ మనిషి ఆ చిన్న కిటికీ దగ్గర లక్షలు ఎందుకు తీసుకుంటున్నాడు? పోలీసులకు ఇది కనిపించదా?",
        visualPhysicsNote: "50mm neon Tokyo alley dolly: player sliding tiny gold plastic token through alley booth window and receiving crisp yen envelope!",
      },
      {
        beatNo: 2,
        timeWindowSec: [6, 13],
        role: "ANSWER_Q1_AS_Q2",
        lens: "35mm",
        closesQuestionId: "Q1_WHY_WINDOW",
        opensQuestionId: "Q2_WHY_LEGAL",
        teluguLine: "పోలీసులు పక్కనే నిల్చున్నా ఏమీ చేయలేరు! ఎందుకంటే లోపల గేమ్ ఆడినవాళ్ళకు డబ్బు ఇవ్వరు. మరి డబ్బు ఇవ్వకపోతే... జనాలు ఎందుకు లైన్లు కడుతున్నారు?",
        visualPhysicsNote: "35mm wide arcade street: 15 people lining up happily outside glowing Pachinko hall while policeman shrugs.",
      },
      {
        beatNo: 3,
        timeWindowSec: [13, 21],
        role: "CLOSE_Q2_OPEN_Q3_SELF_DOUBT",
        lens: "50mm",
        closesQuestionId: "Q2_WHY_LEGAL",
        opensQuestionId: "Q3_HOW_LOOPHOLE",
        teluguLine: "లోపల గెలిచినవాళ్ళకు కేవలం చిన్న బంగారు ప్లాస్టిక్ టోకెన్ ఇస్తారు — అది గిఫ్ట్ కాబట్టి చట్టబద్ధం! కానీ ఆ ప్లాస్టిక్ ముక్కతో ఏం చేసుకుంటారు అనుకుంటున్నారా?",
        visualPhysicsNote: "50mm macro glide on shiny plastic token stamped 'GIFT' sliding across counter.",
      },
      {
        beatNo: 4,
        timeWindowSec: [21, 29],
        role: "CLOSE_Q3_ANALOGY_OPEN_Q4",
        lens: "65mm",
        closesQuestionId: "Q3_HOW_LOOPHOLE",
        opensQuestionId: "Q4_WHO_OWNS_BOOTH",
        teluguLine: "సరిగ్గా పక్క సందులో ఉన్న 'వేరే షాపు' ఆ టోకెన్‌ని లక్షలకు కొనేస్తుంది! కానీ ఆ పక్క కిటికీ యజమాని ఎవరో మీరు గెస్ చేశారా?",
        visualPhysicsNote: "65mm close-up: shopkeeper putting on fake mustache behind tiny window.",
      },
      {
        beatNo: 5,
        timeWindowSec: [29, 36],
        role: "TWIST_CLOSE_Q4_LOOP_TO_OPENING",
        lens: "50mm",
        closesQuestionId: "Q4_WHO_OWNS_BOOTH",
        opensQuestionId: "Q1_WHY_WINDOW",
        teluguLine: "పేపర్ మీద వాళ్ళు వేర్వేరు కంపెనీలు — కానీ నిజానికి అంతా ఒక్కటే సర్కిల్! ఇలా మూడు స్టెప్పులతో చట్టాన్నే దాటేశారు. అందుకే బయటికి రాగానే...",
        visualPhysicsNote: "Camera smoothly tracks token from arcade door back to opening alley window shot!",
      },
    ],
  },
  {
    id: "mirror_horse_race_te",
    titleTe: "ఒక్క అద్దంతో గెలిచిన గుర్రపు పందెం!",
    titleEn: "How a Pocket Mirror Rigged a Horse Race",
    uploadTitle100: "ఒక్క చిన్న అద్దంతో గుర్రపు పందెం ఎలా గెలిచాడు? 🐴 #telugushorts #clever #facts",
    targetDurationSec: 36,
    showsEndingAtStart: true,
    returnsToOpeningShot: true,
    loopBridgeTailTe: "అందుకే మళ్ళీ ఆ ఎండలో...",
    rewatchTwistClue: "At 0.0s a bright golden sunlight beam flashes across the lead horse's blinders from the grandstand!",
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 6],
        role: "ENDING_FIRST_HOOK_Q1",
        lens: "35mm",
        closesQuestionId: null,
        opensQuestionId: "Q1_WHY_SWERVED",
        teluguLine: "గెలవడానికి పది అడుగుల దూరంలో ఉన్న నంబర్ వన్ గుర్రం... సడన్‌గా పక్కకు ఎందుకు తిరిగిపోయింది? జాకీ కావాలనే ఆపాడా?",
        visualPhysicsNote: "35mm race finish-line dolly: lead horse veering sideways as 20 cheering grandstand spectators gasp in shock!",
      },
      {
        beatNo: 2,
        timeWindowSec: [6, 13],
        role: "ANSWER_Q1_AS_Q2",
        lens: "65mm",
        closesQuestionId: "Q1_WHY_SWERVED",
        opensQuestionId: "Q2_WHAT_SCARED",
        teluguLine: "జాకీ తప్పు అస్సలు కాదు — అతనే షాక్ అయ్యాడు! మరి గ్రౌండ్‌లో ఏ అడ్డంకీ లేకపోయినా... ఆ గుర్రం ఒక్కసారిగా ఎందుకు భయపడిందో తెలుసా?",
        visualPhysicsNote: "65mm portrait on shocked jockey looking back at an empty dirt track.",
      },
      {
        beatNo: 3,
        timeWindowSec: [13, 21],
        role: "CLOSE_Q2_OPEN_Q3_SELF_DOUBT",
        lens: "50mm",
        closesQuestionId: "Q2_WHAT_SCARED",
        opensQuestionId: "Q3_HOW_CAUGHT",
        teluguLine: "గ్యాలరీలో కూర్చున్న ఒక మోసగాడు చిన్న పాకెట్ అద్దంతో... సరిగ్గా ఆ గుర్రం కళ్ళలో ఎండ కాంతిని మెరిపించాడు! మరి వేల మంది జనాల్లో అతను ఎలా దొరికిపోయాడో గెస్ చేయగలరా?",
        visualPhysicsNote: "50mm grandstand glide: man tilting chrome pocket mirror catching sharp sunbeam!",
      },
      {
        beatNo: 4,
        timeWindowSec: [21, 29],
        role: "CLOSE_Q3_ANALOGY_OPEN_Q4",
        lens: "50mm",
        closesQuestionId: "Q3_HOW_CAUGHT",
        opensQuestionId: "Q4_WHAT_MISTAKE",
        teluguLine: "ఎవరూ అతన్ని చూడలేదు — కానీ ఆ రోజు అతను చేసిన ఒక్క చిన్న అత్యాశ పని... అతన్ని జైలుకు పంపింది! అదేంటో తెలుసా?",
        visualPhysicsNote: "50mm betting booth: man stacking huge pile of tickets on the slowest horse!",
      },
      {
        beatNo: 5,
        timeWindowSec: [29, 36],
        role: "TWIST_CLOSE_Q4_LOOP_TO_OPENING",
        lens: "35mm",
        closesQuestionId: "Q4_WHAT_MISTAKE",
        opensQuestionId: "Q1_WHY_SWERVED",
        teluguLine: "వరుసగా మూడు రేసుల్లో చివరి గుర్రంపై కోట్లు బెట్టింగ్ వేసి... కెమెరా ఉన్న చోటే అద్దం తిప్పాడు! అందుకే మళ్ళీ ఆ ఎండలో...",
        visualPhysicsNote: "Police tapping his shoulder -> match-cut back to opening sunlight flash at finish line!",
      },
    ],
  },
  {
    id: "mine_salting_te",
    titleTe: "షాట్‌గన్‌తో బంగారం వేసిన మోసం!",
    titleEn: "How Mine Salting Tricked Millionaires",
    uploadTitle100: "షాట్‌గన్‌తో బంగారం పేల్చి కోట్లు ఎలా కొట్టేశారు? 💰 #telugushorts #scam #history",
    targetDurationSec: 36,
    showsEndingAtStart: true,
    returnsToOpeningShot: true,
    loopBridgeTailTe: "అందుకే మరుసటి రోజే...",
    rewatchTwistClue: "At 0.0s tiny black gunpowder soot marks sit around the 'natural' gold flakes in the rock wall!",
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 6],
        role: "ENDING_FIRST_HOOK_Q1",
        lens: "50mm",
        closesQuestionId: null,
        opensQuestionId: "Q1_WHY_NO_GOLD",
        teluguLine: "కోట్లు పెట్టి కొన్న బంగారు గనిలో... మరుసటి రోజు తవ్వితే ఒక్క గ్రాము బంగారం కూడా ఎందుకు దొరకలేదు? రాత్రికి రాత్రే దొంగలు ఎత్తుకెళ్ళారా?",
        visualPhysicsNote: "50mm lantern-lit mine dolly: millionaire staring in shock at plain grey rock while miners shrug!",
      },
      {
        beatNo: 2,
        timeWindowSec: [6, 13],
        role: "ANSWER_Q1_AS_Q2",
        lens: "65mm",
        closesQuestionId: "Q1_WHY_NO_GOLD",
        opensQuestionId: "Q2_HOW_TRICKED_EXPERT",
        teluguLine: "దొంగలు కాదు — అక్కడ అసలు బంగారమే లేదు! కానీ కొనడానికి ముందు స్వయంగా ఎక్స్‌పర్ట్ వచ్చి రాళ్ళు చెక్ చేశాడు కదా... మరి అతనికి బంగారం ఎలా కనిపించింది?",
        visualPhysicsNote: "65mm close-up on gold-mine expert holding magnifying glass to sparkling wall.",
      },
      {
        beatNo: 3,
        timeWindowSec: [13, 21],
        role: "CLOSE_Q2_OPEN_Q3_SELF_DOUBT",
        lens: "50mm",
        closesQuestionId: "Q2_HOW_TRICKED_EXPERT",
        opensQuestionId: "Q3_WHY_DIDNT_KNOW",
        teluguLine: "మోసగాళ్ళు షాట్‌గన్‌లో బుల్లెట్లకు బదులు బంగారు పొడి నింపి... ఆ ఖాళీ గోడలపై పేల్చారు! దెబ్బకు బంగారం రాళ్ళలో ఇరుక్కుపోయింది. మరి ఆ ఎక్స్‌పర్ట్ ఆ మోసాన్ని ఎందుకు కనిపెట్టలేకపోయాడు?",
        visualPhysicsNote: "50mm mine flashback: booming muzzle flash peppering rock wall with glittering gold dust!",
      },
      {
        beatNo: 4,
        timeWindowSec: [21, 29],
        role: "CLOSE_Q3_ANALOGY_OPEN_Q4",
        lens: "50mm",
        closesQuestionId: "Q3_WHY_DIDNT_KNOW",
        opensQuestionId: "Q4_HOW_CAUGHT",
        teluguLine: "పైపైన రెండు అంగుళాలే శాంపిల్ తీసుకున్నాడు కాబట్టి నిజమైన గని అనుకున్నాడు! మరి చివరికి ఆ మోసం ఎలా బయటపడిందో తెలుసా?",
        visualPhysicsNote: "50mm magnifying glass revealing faint black gunpowder rings around gold specks.",
      },
      {
        beatNo: 5,
        timeWindowSec: [29, 36],
        role: "TWIST_CLOSE_Q4_LOOP_TO_OPENING",
        lens: "50mm",
        closesQuestionId: "Q4_HOW_CAUGHT",
        opensQuestionId: "Q1_WHY_NO_GOLD",
        teluguLine: "ఆ బంగారం కింద తుపాకీ మందు వాసన వచ్చింది — అప్పటికే మోసగాళ్ళు డబ్బుతో మాయం! అందుకే మరుసటి రోజే...",
        visualPhysicsNote: "Empty wagon speeding away -> match-cut back to millionaire staring at grey rock!",
      },
    ],
  },
  {
    id: "unstoppable_spear_te",
    titleTe: "ఆగని ఈటె vs పగలని కవచం!",
    titleEn: "Unstoppable Spear vs Unbreakable Shield",
    uploadTitle100: "ఒక్క ప్రశ్నతో వ్యాపారి నోరు ఎలా మూయించాడు? 😂 #telugushorts #paradox #story",
    targetDurationSec: 36,
    showsEndingAtStart: true,
    returnsToOpeningShot: true,
    loopBridgeTailTe: "అందుకే ఆ సంతలో...",
    rewatchTwistClue: "At 0.0s a tiny kid in the front row of the 16-person crowd is already smirking with one hand raised!",
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 6],
        role: "ENDING_FIRST_HOOK_Q1",
        lens: "35mm",
        closesQuestionId: null,
        opensQuestionId: "Q1_WHY_PACKING",
        teluguLine: "మార్కెట్లో పెద్ద హీరోలా అరుస్తున్న ఈ వ్యాపారి... ఒక చిన్న పిల్లాడి మాట విని దుకాణం ఎందుకు సర్దేసుకుంటున్నాడు? ఆ పిల్లాడు రాజు కొడుకా?",
        visualPhysicsNote: "35mm busy ancient market square: merchant sheepishly packing up his weapons stall while 16 laughing villagers point!",
      },
      {
        beatNo: 2,
        timeWindowSec: [6, 13],
        role: "ANSWER_Q1_AS_Q2",
        lens: "50mm",
        closesQuestionId: "Q1_WHY_PACKING",
        opensQuestionId: "Q2_WHAT_CLAIMED",
        teluguLine: "కాదు, సాధారణ పిల్లాడే! కానీ ఐదు నిమిషాల ముందు ఆ వ్యాపారి చేసిన రెండు పెద్ద బిల్డప్పులు... అతన్నే ఎలా ఇరికించాయో తెలుసా?",
        visualPhysicsNote: "50mm merchant standing proudly on wooden crate waving glowing spear and gleaming bronze shield.",
      },
      {
        beatNo: 3,
        timeWindowSec: [13, 21],
        role: "CLOSE_Q2_OPEN_Q3_SELF_DOUBT",
        lens: "65mm",
        closesQuestionId: "Q2_WHAT_CLAIMED",
        opensQuestionId: "Q3_WHAT_KID_ASKED",
        teluguLine: "ముందు ఈ కవచాన్ని ఏ ఆయుధమూ పగలగొట్టలేదన్నాడు — తర్వాత ఈ ఈటె దేన్నైనా చిల్లు చేస్తుందన్నాడు! మరి అప్పుడు ఆ పిల్లాడు అడిగిన ఒక్క ప్రశ్న ఏంటో మీరు ఊహించగలరా?",
        visualPhysicsNote: "65mm close-up on confident merchant, then quick cut to smirking kid raising one finger!",
      },
      {
        beatNo: 4,
        timeWindowSec: [21, 29],
        role: "CLOSE_Q3_ANALOGY_OPEN_Q4",
        lens: "50mm",
        closesQuestionId: "Q3_WHAT_KID_ASKED",
        opensQuestionId: "Q4_HOW_REPLY",
        teluguLine: "'అయితే మీ ఈటెతో మీ కవచాన్ని పొడిస్తే ఏమవుతుంది అంకుల్?' అని అడిగాడు! ఒక్క సెకను ఆగండి — ఆ స్థానంలో మీరుంటే ఏం సమాధానం చెప్తారు?",
        visualPhysicsNote: "50mm freeze-frame comedic beat: merchant's eyes darting between his left-hand shield and right-hand spear!",
      },
      {
        beatNo: 5,
        timeWindowSec: [29, 36],
        role: "TWIST_CLOSE_Q4_LOOP_TO_OPENING",
        lens: "35mm",
        closesQuestionId: "Q4_HOW_REPLY",
        opensQuestionId: "Q1_WHY_PACKING",
        teluguLine: "కవచం పగిలితే ఒక అబద్ధం, పగలకపోతే ఇంకో అబద్ధం! దెబ్బకు మాట్లాడటానికి మాట రాలేదు... అందుకే ఆ సంతలో...",
        visualPhysicsNote: "Whole market bursting into laughter -> smooth dolly back to opening merchant packing up his stall!",
      },
    ],
  },
  {
    id: "railroad_gaps_te",
    titleTe: "పర్ఫెక్ట్ రైలు పట్టాలు ఎందుకు విరుగుతాయి?",
    titleEn: "Why Perfect Railroads Don't Work",
    uploadTitle100: "పర్ఫెక్ట్ రైలు పట్టాలు ఎండలో ఎందుకు వంగిపోతాయి? 🚂 #telugushorts #science",
    targetDurationSec: 36,
    showsEndingAtStart: true,
    returnsToOpeningShot: true,
    loopBridgeTailTe: "అందుకే ఆ ఎండలో...",
    rewatchTwistClue: "At 0.0s there is ZERO expansion gap between the steel rails — causing the massive snake-like buckle!",
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 6],
        role: "ENDING_FIRST_HOOK_Q1",
        lens: "35mm",
        closesQuestionId: null,
        opensQuestionId: "Q1_WHY_BENT",
        teluguLine: "ఒక్క భూకంపం కూడా రాలేదు — అయినా ఈ బలమైన ఉక్కు రైలు పట్టాలు పాములా ఎందుకు వంగిపోయాయి? తక్కువ క్వాలిటీ ఇనుము వాడారా?",
        visualPhysicsNote: "35mm sunny countryside railway dolly: heavy steel tracks violently buckled into an S-curve while train brakes with steam!",
      },
      {
        beatNo: 2,
        timeWindowSec: [6, 13],
        role: "ANSWER_Q1_AS_Q2",
        lens: "50mm",
        closesQuestionId: "Q1_WHY_BENT",
        opensQuestionId: "Q2_WHY_PERFECT_BAD",
        teluguLine: "క్వాలిటీ తక్కువ కాదు — వాటిని 'మరీ పర్ఫెక్ట్‌గా' అతికించడమే అసలు తప్పు! కానీ పట్టాల మధ్య గ్యాప్ లేకపోతే మంచిదే కదా అని మీరు అనుకుంటున్నారా?",
        visualPhysicsNote: "50mm engineer inspecting seamlessly welded gleaming rail under blistering noon sun.",
      },
      {
        beatNo: 3,
        timeWindowSec: [13, 21],
        role: "CLOSE_Q2_OPEN_Q3_SELF_DOUBT",
        lens: "65mm",
        closesQuestionId: "Q2_WHY_PERFECT_BAD",
        opensQuestionId: "Q3_HOW_MUCH_FORCE",
        teluguLine: "అదే పెద్ద పొరపాటు! ఎండ వేడికి ఇనుము వ్యాకోచిస్తుంది — పక్కకు వెళ్ళడానికి గ్యాప్ లేకపోతే ఆ ఒత్తిడి ఎంత బలంగా ఉంటుందో మీకు తెలుసా?",
        visualPhysicsNote: "65mm close-up showing glowing heat-expansion arrows pushing two rail ends tightly against each other.",
      },
      {
        beatNo: 4,
        timeWindowSec: [21, 29],
        role: "CLOSE_Q3_ANALOGY_OPEN_Q4",
        lens: "50mm",
        closesQuestionId: "Q3_HOW_MUCH_FORCE",
        opensQuestionId: "Q4_WHY_CLICK_CLACK",
        teluguLine: "వందల టన్నుల బలంతో పట్టాలు పైకి ఎగిరిపోతాయి! మరి రైల్లో వెళ్ళేటప్పుడు వచ్చే ఆ 'టక్-టక్' శబ్దం అసలు ఎందుకొస్తుందో ఇప్పుడు అర్థమైందా?",
        visualPhysicsNote: "50mm rhythmic rolling wheel passing smoothly over deliberate 1cm expansion gap.",
      },
      {
        beatNo: 5,
        timeWindowSec: [29, 36],
        role: "TWIST_CLOSE_Q4_LOOP_TO_OPENING",
        lens: "35mm",
        closesQuestionId: "Q4_WHY_CLICK_CLACK",
        opensQuestionId: "Q1_WHY_BENT",
        teluguLine: "ఆ చిన్న గ్యాప్ లేకపోతే, వేసవిలో ఏ రైలూ పట్టాలపై ఉండదు! పర్ఫెక్ట్‌గా ఉంటేనే ప్రమాదం — అందుకే ఆ ఎండలో...",
        visualPhysicsNote: "Camera smoothly glides back onto the buckled gapless steel track from 0.0s!",
      },
    ],
  },
  {
    id: "cashier_lottery_te",
    titleTe: "లాటరీ షాపు వాళ్ళే ఎందుకు గెలుస్తున్నారు?",
    titleEn: "Why Cashiers Kept Winning the Lottery",
    uploadTitle100: "లాటరీ షాపు క్యాషియర్లే కోట్లు ఎందుకు గెలిచారు? 🎟️ #telugushorts #facts",
    targetDurationSec: 36,
    showsEndingAtStart: true,
    returnsToOpeningShot: true,
    loopBridgeTailTe: "అందుకే మళ్ళీ కౌంటర్ దగ్గర...",
    rewatchTwistClue: "At 0.0s the cashier slips a winning ticket under the counter while handing back an older losing slip!",
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 6],
        role: "ENDING_FIRST_HOOK_Q1",
        lens: "50mm",
        closesQuestionId: null,
        opensQuestionId: "Q1_WHY_CASHIERS_WIN",
        teluguLine: "కోటి మందిలో ఒక్కరికి తగిలే లాటరీ... ఒకే ఊర్లో షాపు క్యాషియర్లకు మాత్రం పదిసార్లు ఎందుకు తగిలింది? వాళ్ళకి అంత అదృష్టం ఉందా?",
        visualPhysicsNote: "50mm convenience store dolly: smiling cashier holding giant novelty check while puzzled customers look on!",
      },
      {
        beatNo: 2,
        timeWindowSec: [6, 13],
        role: "ANSWER_Q1_AS_Q2",
        lens: "65mm",
        closesQuestionId: "Q1_WHY_CASHIERS_WIN",
        opensQuestionId: "Q2_HOW_STOLE",
        teluguLine: "అదృష్టం కాదు — అది చరిత్రలోనే అతిపెద్ద కౌంటర్ మోసం! కానీ కస్టమర్ చేతిలో ఉన్న టికెట్‌ని... కళ్ళెదుటే ఎలా కొట్టేసేవాళ్ళో తెలుసా?",
        visualPhysicsNote: "65mm portrait on customer handing scratch ticket across counter to clerk.",
      },
      {
        beatNo: 3,
        timeWindowSec: [13, 21],
        role: "CLOSE_Q2_OPEN_Q3_SELF_DOUBT",
        lens: "50mm",
        closesQuestionId: "Q2_HOW_STOLE",
        opensQuestionId: "Q3_HOW_CAUGHT",
        teluguLine: "కస్టమర్ టికెట్ స్కాన్ చేయడానికి ఇస్తే, విన్నింగ్ సౌండ్ మ్యూట్ చేసి 'సారీ, తగలలేదు!' అని చెప్పి ఆ టికెట్ జేబులో వేసుకునేవాళ్ళు! మరి ఈ మోసాన్ని పోలీసులు ఎలా పట్టుకున్నారో గెస్ చేయగలరా?",
        visualPhysicsNote: "50mm counter reveal: glowing green 'WINNER!' hidden behind register screen while clerk says 'NOPE'.",
      },
      {
        beatNo: 4,
        timeWindowSec: [21, 29],
        role: "CLOSE_Q3_ANALOGY_OPEN_Q4",
        lens: "50mm",
        closesQuestionId: "Q3_HOW_CAUGHT",
        opensQuestionId: "Q4_WHAT_FIXED_IT",
        teluguLine: "మ్యాథ్స్ ప్రొఫెసర్లు గణాంకాలు చూసి 'ఇది అసాధ్యం!' అని కేసు పెట్టారు. ఆ తర్వాత ప్రతి షాపులో పెట్టిన ఒక్క చిన్న మార్పు ఏంటో మీరు గమనించారా?",
        visualPhysicsNote: "50mm professor circling impossible red spike on probability chart.",
      },
      {
        beatNo: 5,
        timeWindowSec: [29, 36],
        role: "TWIST_CLOSE_Q4_LOOP_TO_OPENING",
        lens: "50mm",
        closesQuestionId: "Q4_WHAT_FIXED_IT",
        opensQuestionId: "Q1_WHY_CASHIERS_WIN",
        teluguLine: "ఇప్పుడు టికెట్ గెలిస్తే కస్టమర్ వైపే పెద్ద మ్యూజిక్ మోగుతుంది — స్కానర్ కూడా కస్టమర్ చేతికే ఇచ్చారు! అందుకే మళ్ళీ కౌంటర్ దగ్గర...",
        visualPhysicsNote: "Loud flashing customer-facing scanner ringing -> smooth glide back to opening counter!",
      },
    ],
  },
  {
    id: "rollercoaster_shape_te",
    titleTe: "ఈ ఆకారమే రోలర్ కోస్టర్లను కాపాడింది!",
    titleEn: "The Shape That Saved Roller Coasters",
    uploadTitle100: "రోలర్ కోస్టర్ లూప్ రౌండ్‌గా ఎందుకు ఉండదు? 🎢 #telugushorts #physics #facts",
    targetDurationSec: 36,
    showsEndingAtStart: true,
    returnsToOpeningShot: true,
    loopBridgeTailTe: "అందుకే మళ్ళీ ఆ లూప్ దగ్గర...",
    rewatchTwistClue: "At 0.0s the teardrop clothoid loop looms clearly behind the screaming riders instead of a circle!",
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 6],
        role: "ENDING_FIRST_HOOK_Q1",
        lens: "35mm",
        closesQuestionId: null,
        opensQuestionId: "Q1_WHY_TEARDROP",
        teluguLine: "ప్రపంచంలో ఏ రోలర్ కోస్టర్ లూప్ అయినా... గుండ్రంగా కాకుండా నీటి బొట్టు ఆకారంలో ఎందుకు ఉంటుంది? డిజైన్ అందంగా కనిపించడానికా?",
        visualPhysicsNote: "35mm sweeping theme park dolly: coaster train blasting smoothly through tall teardrop clothoid loop while 20 park guests cheer below!",
      },
      {
        beatNo: 2,
        timeWindowSec: [6, 13],
        role: "ANSWER_Q1_AS_Q2",
        lens: "50mm",
        closesQuestionId: "Q1_WHY_TEARDROP",
        opensQuestionId: "Q2_WHAT_CIRCLE_DID",
        teluguLine: "అందం కోసం కాదు — మీ మెడ విరగకుండా కాపాడటానికి! కానీ నిజంగానే పాతకాలంలో గుండ్రని లూప్ వేస్తే... రైడర్లకు ఏమైందో తెలుసా?",
        visualPhysicsNote: "50mm retro 1895 park flashback: riders clutching necks after emerging from perfect circle loop.",
      },
      {
        beatNo: 3,
        timeWindowSec: [13, 21],
        role: "CLOSE_Q2_OPEN_Q3_SELF_DOUBT",
        lens: "50mm",
        closesQuestionId: "Q2_WHAT_CIRCLE_DID",
        opensQuestionId: "Q3_WHY_DANGEROUS",
        teluguLine: "గుండ్రని లూప్ పైకి వెళ్ళాలంటే కింద భయంకరమైన స్పీడ్ కావాలి — దాంతో పన్నెండు జీ ఫోర్స్ తగిలి జనాలు స్పృహ తప్పేవాళ్ళు! మరి నీటి బొట్టు ఆకారం ఆ ప్రాబ్లమ్‌ని ఎలా సాల్వ్ చేసిందో తెలుసా?",
        visualPhysicsNote: "50mm clean physics overlay: G-force meter spiking red on circle vs smooth green on teardrop clothoid!",
      },
      {
        beatNo: 4,
        timeWindowSec: [21, 29],
        role: "CLOSE_Q3_ANALOGY_OPEN_Q4",
        lens: "65mm",
        closesQuestionId: "Q3_WHY_DANGEROUS",
        opensQuestionId: "Q4_WHO_INVENTED",
        teluguLine: "కింద వెడల్పుగా, పైన సన్నగా ఉండటం వల్ల తక్కువ స్పీడ్‌తోనే సేఫ్‌గా తిరుగుతుంది! ఇంతకీ ఈ క్లాథాయిడ్ లూప్ ఆలోచన రోలర్ కోస్టర్ ఇంజనీర్లది కాదంటే మీరు నమ్ముతారా?",
        visualPhysicsNote: "65mm reaction on smiling physics engineer tapping chalkboard equation.",
      },
      {
        beatNo: 5,
        timeWindowSec: [29, 36],
        role: "TWIST_CLOSE_Q4_LOOP_TO_OPENING",
        lens: "35mm",
        closesQuestionId: "Q4_WHO_INVENTED",
        opensQuestionId: "Q1_WHY_TEARDROP",
        teluguLine: "హైవే మలుపులు డిజైన్ చేసే రోడ్డు ఇంజనీర్ల ఫార్ములా అది — అదే థీమ్ పార్కుల ప్రాణం పోసింది! అందుకే మళ్ళీ ఆ లూప్ దగ్గర...",
        visualPhysicsNote: "Highway curve morphing into giant teardrop coaster loop back at 0.0s!",
      },
    ],
  },
];

export function auditAllTeluguStories(): {
  allPass: boolean;
  avgScore: number;
  results: TeluguAuditResult[];
} {
  const results = TELUGU_VIRAL_STORIES.map(auditTeluguCircularStory);
  const avgScore = Math.round(results.reduce((a, r) => a + r.score, 0) / Math.max(1, results.length));
  return {
    allPass: results.every((r) => r.pass),
    avgScore,
    results,
  };
}
