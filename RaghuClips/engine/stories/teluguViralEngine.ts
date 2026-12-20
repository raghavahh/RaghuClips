// RAGHUCLIPS · 100% TELUGU 1-MINUTE (55-62s) PURE NARRATIVE STORYTELLING ENGINE
// ("stories/teluguViralEngine.ts")
//
// FIXED GLOBAL PLAN (MANDATORY FOR EVERY VIDEO FROM NOW ON):
//  1. LANGUAGE:   100% Natural Conversational Spoken TELUGU (తెలుగు) ONLY!
//  2. DURATION:   ~1 MINUTE (55 - 62 seconds · 1,650 - 1,860 frames @ 30 fps)
//  3. STYLE:      PURE IMMERSIVE NARRATIVE STORYTELLING — like a gripping 60-second animated mini-movie!
//                 STRICTLY BANNED: Dry quiz questions, Wikipedia-style lecturing, or reading a list of facts!
//                 REQUIRED: Live scenes, named characters, spoken in-character Telugu dialogue quotes,
//                 rising human conflict (ego vs fear), physical set-piece climax, and an ironic twist ending!
//  4. VISUALS:    Real deterministic physics (physicsEngine.ts), living watching crowds (livingCrowd.ts),
//                 and LOCKED 35mm / 50mm / 65mm cinema prime lenses (ZERO reckless zoom pumping!).
//  5. AUDIO:      Expressive Telugu narration + realistic physics Foley SFX (NO background music by default!).
import { CinemaPrimeId } from "../cinema/cinemaLenses";

export interface NarrativeSceneBeat {
  beatNo: 1 | 2 | 3 | 4 | 5 | 6;
  timeWindowSec: [number, number];
  role:
    | "SCENE_HOOK_ESTABLISH"
    | "DISASTER_OR_INCITING_SPARK"
    | "CHARACTER_CONFLICT_DIALOGUE"
    | "ESCALATION_SECRET_FLAW"
    | "PHYSICAL_CLIMAX_ACTION"
    | "IRONIC_TWIST_PAYOFF";
  lens: CinemaPrimeId;
  /** Natural conversational Telugu narration + in-character dialogue lines! */
  teluguNarration: string;
  /** Exact visual scene, acting, crowd reaction & physics direction */
  visualDirection: string;
}

export interface TeluguNarrativeStory {
  id: string;
  titleTe: string;
  titleEn: string;
  uploadTitle100: string;
  targetDurationSec: number; // Strictly 55 - 62s (~1 minute!)
  hasDialogueQuotes: boolean;
  beats: [
    NarrativeSceneBeat,
    NarrativeSceneBeat,
    NarrativeSceneBeat,
    NarrativeSceneBeat,
    NarrativeSceneBeat,
    NarrativeSceneBeat
  ];
}

export interface TeluguAuditResult {
  id: string;
  score: number;
  pass: boolean;
  wordCount: number;
  estimatedSec: number;
  teluguRatio: number;
  dialogueCount: number;
  issues: string[];
}

/**
 * Automated 0-100 Quality Auditor for 1-Minute (55-62s) Pure Narrative Telugu Stories.
 * Ensures:
 *  - 100% Telugu Unicode script (>= 88%)
 *  - Strict ~1-minute pacing (52s - 65s spoken runtime, 95 - 145 Telugu words @ ~1.95 wps)
 *  - True narrative storytelling with living character dialogue quotes (NOT a dry quiz/explainer!)
 *  - Locked 35mm / 50mm / 65mm cinema prime lenses
 */
export function auditTeluguNarrativeStory(story: TeluguNarrativeStory): TeluguAuditResult {
  const fullText = story.beats.map((b) => b.teluguNarration).join(" ");
  const words = fullText
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);
  const wordCount = words.length;
  // Energetic conversational Telugu storytelling (te-IN-MohanNeural +20%) runs ~1.90 Telugu words/sec
  const estimatedSec = Number((wordCount / 1.9).toFixed(1));

  const chars = fullText.replace(/[\s0-9.,?!—–\-:'"()]/g, "");
  const teluguChars = (chars.match(/[\u0C00-\u0C7F]/g) || []).length;
  const teluguRatio = chars.length > 0 ? teluguChars / chars.length : 0;

  // Count in-character dialogue quotes ('...' or "...")
  const dialogueMatches = fullText.match(/['"][^'"]{4,}['"]/g) || [];
  const dialogueCount = dialogueMatches.length;

  const issues: string[] = [];
  let score = 100;

  if (teluguRatio < 0.88) {
    score -= 35;
    issues.push(`Telugu ratio too low (${(teluguRatio * 100).toFixed(0)}%, need >= 88%)`);
  }
  if (story.targetDurationSec < 55 || story.targetDurationSec > 63) {
    score -= 20;
    issues.push(`Target duration ${story.targetDurationSec}s outside strict 1-minute (55-63s) window`);
  }
  if (estimatedSec < 48 || estimatedSec > 68) {
    score -= 15;
    issues.push(`Estimated Telugu runtime ${estimatedSec}s (${wordCount} words) outside ~1-minute narrative range`);
  }
  if (!story.hasDialogueQuotes || dialogueCount < 2) {
    score -= 20;
    issues.push(`Need >= 2 vivid in-character spoken Telugu dialogue quotes for real storytelling (got ${dialogueCount})`);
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
    dialogueCount,
    issues,
  };
}

// Backwards-compatible alias
export const auditTeluguCircularStory = auditTeluguNarrativeStory;

/**
 * Flagship 1-Minute (~58-60s) Pure Narrative Telugu Story Bank!
 * Told like a gripping, hilarious 60-second animated movie with named characters,
 * spoken dialogue, physical action, living crowds & unforgettable ironic twists!
 */
export const TELUGU_VIRAL_STORIES: TeluguNarrativeStory[] = [
  {
    id: "vasa_warship_te",
    titleTe: "చిన్న గాలికే మునిగిపోయిన రాజు యుద్ధనౌక!",
    titleEn: "The King's Unsinkable Warship (1628)",
    uploadTitle100: "చిన్న గాలికే మునిగిపోయిన రాజు యుద్ధనౌక! 😱 #telugushorts #story #history",
    targetDurationSec: 59,
    hasDialogueQuotes: true,
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 10],
        role: "SCENE_HOOK_ESTABLISH",
        lens: "35mm",
        teluguNarration:
          "1628, స్వీడన్ సముద్ర తీరం. వెయ్యి మంది జనం చప్పట్లు కొడుతుంటే, అతిపెద్ద యుద్ధనౌక 'వాసా' మొదటిసారి నీళ్ళలోకి అడుగుపెట్టింది.",
        visualDirection:
          "35mm sunlit Stockholm harbor: towering red-and-cream striped warship gliding proudly past a wooden pier packed with 16 cheering spectators!",
      },
      {
        beatNo: 2,
        timeWindowSec: [10, 19],
        role: "DISASTER_OR_INCITING_SPARK",
        lens: "50mm",
        teluguNarration:
          "కానీ ఒక్క కిలోమీటర్ కూడా వెళ్ళకముందే, చిన్న గాలి వీచింది. అంతే, ఆ భారీ ఓడ కళ్ళెదుటే మునిగిపోయింది! అసలు ఏం జరిగింది?",
        visualDirection:
          "50mm reverse angle: sudden breeze hits, ship heels sharply under real Archimedes physics, splashing foam as 16 spectators freeze and throw their hands up in shock!",
      },
      {
        beatNo: 3,
        timeWindowSec: [19, 30],
        role: "CHARACTER_CONFLICT_DIALOGUE",
        lens: "50mm",
        teluguNarration:
          "మూడు నెలల ముందు, రాజు గుస్తావ్ ప్లాన్ చూసి అరిచాడు, 'ఇది సరిపోదు! ఇంకో ఫ్లోర్ కట్టు, 64 భారీ ఫిరంగులు పెట్టు!'",
        visualDirection:
          "50mm sunlit Royal Throne Hall: King Gustav slamming his golden scepter beside the Telugu Blueprint Board while Shipwright Nils sweats in terror!",
      },
      {
        beatNo: 4,
        timeWindowSec: [30, 41],
        role: "ESCALATION_SECRET_FLAW",
        lens: "65mm",
        teluguNarration:
          "'మహారాజా, పైన బరువు పెడితే ఓడ బోల్తా పడుతుంది!' అన్నాడు ఇంజనీర్ నిల్స్. కానీ రాజు నవ్వుతూ 'పెద్దగా కనిపించాలి, కట్టు!' అన్నాడు.",
        visualDirection:
          "65mm portrait on smug King Gustav -> 35mm 3D Hull Cutaway showing 64 heavy bronze cannons stacked high over just 3 tiny ballast pebbles!",
      },
      {
        beatNo: 5,
        timeWindowSec: [41, 49],
        role: "PHYSICAL_CLIMAX_ACTION",
        lens: "50mm",
        teluguNarration:
          "భయంతో కింద బ్యాలెన్స్ లేకుండానే ఫిరంగులు దట్టించారు. లాంచ్ రోజు చిన్న గాలికే ఓడ పక్కకు ఒరిగి, ధడేల్ మని మునిగిపోయింది!",
        visualDirection:
          "50mm supermarket trolley physics crash -> 65mm panicked Captain Henrik gripping his spyglass as water rushes over the capsizing wooden deck!",
      },
      {
        beatNo: 6,
        timeWindowSec: [49, 59],
        role: "IRONIC_TWIST_PAYOFF",
        lens: "65mm",
        teluguNarration:
          "కోర్టులో జడ్జి సుత్తి కొట్టి 'ఈ తప్పు చేసింది ఎవడు?' అన్నాడు. అందరూ రాజుగారి ఫోటో చూపించారు. జడ్జి చెమటలు తుడుచుకుని 'ఎవరి తప్పూ లేదు!' అని స్టాంప్ వేశాడు.",
        visualDirection:
          "50mm Mahogany Courtroom with 8 gallery spectators pointing up at the gilded portrait of King Gustav -> 65mm sweating Judge Otto slamming the red Telugu 'ఎవరి తప్పూ లేదు!' stamp!",
      },
    ],
  },
  {
    id: "unstoppable_spear_te",
    titleTe: "ఒక్క పిల్లాడి మాటతో మూగబోయిన వ్యాపారి!",
    titleEn: "The Spear & Shield Merchant (Ancient Paradox)",
    uploadTitle100: "ఒక్క పిల్లాడి ప్రశ్నతో వ్యాపారి దుకాణం సర్దేశాడు! 😂 #telugushorts #story",
    targetDurationSec: 58,
    hasDialogueQuotes: true,
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 10],
        role: "SCENE_HOOK_ESTABLISH",
        lens: "35mm",
        teluguNarration:
          "రెండు వేల ఏళ్ళ క్రితం, ఒక రద్దీ సంతలో ఆయుధాల వ్యాపారి బల్లపైకి ఎక్కి గట్టిగా అరిచాడు. జనం చుట్టూ గుమికూడారు.",
        visualDirection:
          "35mm ancient sunlit market square: merchant standing proudly on a wooden crate while 16 curious villagers gather around.",
      },
      {
        beatNo: 2,
        timeWindowSec: [10, 19],
        role: "DISASTER_OR_INCITING_SPARK",
        lens: "50mm",
        teluguNarration:
          "అతను కంచు కవచం పైకెత్తి, 'ఈ కవచాన్ని ఏ ఆయుధమూ పగలగొట్టలేదు, ఇది కొంటే మరణమే లేదు!' అని గొప్పలు చెప్పాడు.",
        visualDirection:
          "50mm gleaming bronze shield catching golden sunlight as villagers nod in amazement.",
      },
      {
        beatNo: 3,
        timeWindowSec: [19, 29],
        role: "CHARACTER_CONFLICT_DIALOGUE",
        lens: "50mm",
        teluguNarration:
          "తర్వాత పదునైన ఈటె చూపించి, 'దీనితో పొడిస్తే ఏ కవచమైనా చిల్లు పడాల్సిందే!' అని గర్వంగా నవ్వాడు.",
        visualDirection:
          "50mm merchant waving glowing spear triumphantly as crowd cheers louder.",
      },
      {
        beatNo: 4,
        timeWindowSec: [29, 40],
        role: "ESCALATION_SECRET_FLAW",
        lens: "65mm",
        teluguNarration:
          "అందరూ చప్పట్లు కొడుతుండగా, ముందున్న ఒక చిన్న పిల్లాడు చేయి పైకెత్తి 'అంకుల్, ఒక్క డౌట్!' అన్నాడు. వ్యాపారి 'చెప్పు బాబూ!' అన్నాడు.",
        visualDirection:
          "65mm smiling merchant leaning down warmly toward a clever smirking kid in the front row.",
      },
      {
        beatNo: 5,
        timeWindowSec: [40, 49],
        role: "PHYSICAL_CLIMAX_ACTION",
        lens: "65mm",
        teluguNarration:
          "పిల్లాడు అమాయకంగా 'మీ ఆగని ఈటెతో, మీ పగలని కవచాన్ని పొడిస్తే ఏమవుతుంది అంకుల్?' అన్నాడు! సంత అంతా పిన్ డ్రాప్ సైలెన్స్.",
        visualDirection:
          "65mm comedic silence beat: merchant's eyes dart left to his shield, right to his spear, sweatdrop forming!",
      },
      {
        beatNo: 6,
        timeWindowSec: [49, 58],
        role: "IRONIC_TWIST_PAYOFF",
        lens: "35mm",
        teluguNarration:
          "కవచం పగిలితే ఒక అబద్ధం, పగలకపోతే ఇంకో అబద్ధం! జనం పగలబడి నవ్వుతుండగా, వ్యాపారి సైలెంట్ గా దుకాణం సర్దేసి జారుకున్నాడు!",
        visualDirection:
          "35mm wide market square: all 16 villagers roaring with laughter as the embarrassed merchant quickly packs up his crate.",
      },
    ],
  },
  {
    id: "cart_stopped_army_te",
    titleTe: "ఒక్క క్యాబేజీ బండి ఆపిన పది వేల సైన్యం!",
    titleEn: "The Cabbage Cart That Defeated an Army",
    uploadTitle100: "ఒక్క క్యాబేజీ బండి పది వేల సైన్యాన్ని ఎలా ఓడించింది? 😂 #telugushorts #story",
    targetDurationSec: 58,
    hasDialogueQuotes: true,
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 10],
        role: "SCENE_HOOK_ESTABLISH",
        lens: "35mm",
        teluguNarration:
          "పది వేల మంది సాయుధ సైన్యం శత్రు కోట వైపు కదులుతోంది. ఉన్న ఒకే దారి, నదిపై ఆ ఇరుకైన రాతి వంతెన.",
        visualDirection:
          "35mm sweeping valley view: armored army marching rapidly toward a narrow stone bridge over a rushing river.",
      },
      {
        beatNo: 2,
        timeWindowSec: [10, 19],
        role: "DISASTER_OR_INCITING_SPARK",
        lens: "50mm",
        teluguNarration:
          "సరిగ్గా వంతెన మధ్యలోకి ఒక రైతు క్యాబేజీ బండితో వచ్చాడు. ఠప్ మని చక్రం విరిగి, బండి అడ్డంగా ఇరుక్కుపోయింది!",
        visualDirection:
          "50mm physics wheel snap: wooden cart tips diagonally across the narrow stone bridge, spilling green cabbages everywhere!",
      },
      {
        beatNo: 3,
        timeWindowSec: [19, 29],
        role: "CHARACTER_CONFLICT_DIALOGUE",
        lens: "50mm",
        teluguNarration:
          "సైన్యాధ్యక్షుడు అరిచాడు, 'ఈ బండిని నదిలోకి తోసెయ్యండి!' కానీ సైనికులు 'సార్, కింద మన పడవలు ఉన్నాయి, అవన్నీ మునుగుతాయి!' అన్నారు.",
        visualDirection:
          "50mm furious general pointing overboard while nervous soldiers look down at supply boats passing directly beneath the arch.",
      },
      {
        beatNo: 4,
        timeWindowSec: [29, 40],
        role: "ESCALATION_SECRET_FLAW",
        lens: "65mm",
        teluguNarration:
          "సైన్యం మొత్తం వంతెనపై నిల్చుండిపోయింది. ఆ రైతు 'కొత్త చక్రం తెస్తాను సార్!' అంటూ నెమ్మదిగా వెళ్ళి మూడు గంటలు రాలేదు!",
        visualDirection:
          "65mm innocent-looking farmer strolling away slowly while munching an apple as 18 soldiers fume behind him.",
      },
      {
        beatNo: 5,
        timeWindowSec: [40, 49],
        role: "PHYSICAL_CLIMAX_ACTION",
        lens: "50mm",
        teluguNarration:
          "చివరికి సైనికులే బండిని పక్కకు తీసి కోటకు పరిగెత్తారు. కానీ అప్పటికే భారీ ఇనుప గేట్లు మూసుకుపోయాయి!",
        visualDirection:
          "50mm heavy castle portcullis slamming shut with dust cloud right as the exhausted army arrives!",
      },
      {
        beatNo: 6,
        timeWindowSec: [49, 58],
        role: "IRONIC_TWIST_PAYOFF",
        lens: "65mm",
        teluguNarration:
          "ఆ రాత్రి ఆ రైతు శత్రు రాజు దగ్గర బంగారు సంచి తీసుకుంటూ నవ్వుకున్నాడు. ఆ చక్రాన్ని ఉదయమే రంపంతో కోసింది అతనే!",
        visualDirection:
          "65mm lantern-lit wink: farmer catching heavy gold pouch with physics bounce beside a hidden handsaw!",
      },
    ],
  },
  {
    id: "shani_shingnapur_te",
    titleTe: "ఒక్క ఇంటికీ తలుపు లేని భారతీయ గ్రామం!",
    titleEn: "Shani Shingnapur — The Village With No Doors",
    uploadTitle100: "3,000 ఇళ్ళు, ఒక్క తలుపూ లేదు! 😱 శని సింగనాపూర్ రహస్యం #telugushorts #raghuclips",
    targetDurationSec: 57,
    hasDialogueQuotes: true,
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 9],
        role: "SCENE_HOOK_ESTABLISH",
        lens: "35mm",
        teluguNarration:
          "మహారాష్ట్రలో ఒక ఊరు ఉంది! అక్కడ మూడు వేల ఇళ్ళు ఉన్నాయి, కానీ ఒక్క ఇంటికీ తలుపు లేదు, ఒక్క తాళమూ లేదు!",
        visualDirection:
          "35mm vibrant sunlit Indian village street: rows of ochre-and-cream homes with wide-open empty doorways and gold brass pots visible right inside.",
      },
      {
        beatNo: 2,
        timeWindowSec: [9, 19],
        role: "DISASTER_OR_INCITING_SPARK",
        lens: "50mm",
        teluguNarration:
          "ఓ రాత్రి ఒక దొంగ నవ్వుకుంటూ లోపలికి దూరాడు, 'హహ, తాళమే లేదు, ఈరోజు పండగే!' అని బంగారం ఎత్తుకుని పరిగెత్తాడు. కానీ ఉదయం దాకా ఊరిలోనే తిరిగి దొరికిపోయాడు!",
        visualDirection:
          "50mm moonlit suspense: masked burglar sneaks into open doorway, grabs golden pot, spins confused in circles as 12 waking villagers surround him at sunrise.",
      },
      {
        beatNo: 3,
        timeWindowSec: [19, 30],
        role: "CHARACTER_CONFLICT_DIALOGUE",
        lens: "50mm",
        teluguNarration:
          "మూడు వందల ఏళ్ళ క్రితం, భారీ వరదలో ఒక నల్లని శని శిల కొట్టుకొచ్చింది. ఆ రాత్రి ఊరి పెద్ద కలలో ఒక గొంతు వినిపించింది, 'నన్ను గుడిలో బంధించకు, ఈ ఊరిని నేనే కాపాడతాను!'",
        visualDirection:
          "50mm stormy monsoon flood riverbank: villagers hauling the giant sacred black stone onto an open stone chautara pedestal glowing with warm golden oil lamps.",
      },
      {
        beatNo: 4,
        timeWindowSec: [30, 41],
        role: "ESCALATION_SECRET_FLAW",
        lens: "35mm",
        teluguNarration:
          "అప్పటి నుండి ఎవరూ తలుపు పెట్టలేదు! 2011లో అక్కడ ఒక బ్యాంక్ పెట్టిన మేనేజర్ అరిచాడు, 'ఇది బ్యాంక్, ఇనుప గేటు పెట్టాల్సిందే!' కానీ ఊరి జనం ఒప్పుకోలేదు!",
        visualDirection:
          "35mm modern Indian bank branch with glass entrance and ZERO padlocks: sweating bank manager waving iron lock while calm village elders shake their heads.",
      },
      {
        beatNo: 5,
        timeWindowSec: [41, 50],
        role: "PHYSICAL_CLIMAX_ACTION",
        lens: "50mm",
        teluguNarration:
          "ఇంకా విచిత్రం ఏంటంటే, అక్కడ కట్టిన పోలీస్ స్టేషన్ కూ తలుపు లేదు! ఇన్స్పెక్టర్ టీ తాగుతూ నవ్వుతూ చెప్పాడు, 'నాలుగేళ్ళలో ఒక్క దొంగతనం కేసు కూడా రాలేదు!'",
        visualDirection:
          "50mm open-door Police Station: smiling Khaki Inspector sipping hot chai beside a bold Telugu '0 కేసులు' chalkboard.",
      },
      {
        beatNo: 6,
        timeWindowSec: [50, 57],
        role: "IRONIC_TWIST_PAYOFF",
        lens: "65mm",
        teluguNarration:
          "మన ఊళ్ళో మూడు తాళాలు వేసినా భయం, కానీ శని సింగనాపూర్ లో నమ్మకమే అతిపెద్ద తాళం! మీరు ఈ ఊరిలో ఉండగలరా? కామెంట్ చేయండి!",
        visualDirection:
          "65mm golden sunset portrait over the glowing sacred stone and peaceful lockless village square as villagers smile proudly.",
      },
    ],
  },
  {
    id: "building_turned_90_te",
    titleTe: "లోపల జనం పనిచేస్తుండగానే 90° తిప్పిన బిల్డింగ్!",
    titleEn: "They Rotated an 11,000-Ton Building 90 Degrees",
    uploadTitle100: "లోపల 600 మంది పనిచేస్తుండగానే బిల్డింగ్ 90° తిప్పేశారు! 🤯 #telugushorts #raghuclips",
    targetDurationSec: 57,
    hasDialogueQuotes: true,
    beats: [
      {
        beatNo: 1,
        timeWindowSec: [0, 9],
        role: "SCENE_HOOK_ESTABLISH",
        lens: "35mm",
        teluguNarration:
          "1930, అమెరికాలో ఎనిమిది అంతస్తుల భారీ బిల్డింగ్ ను కూల్చకుండా, ఏకంగా తొంభై డిగ్రీలు తిప్పేశారు! అది కూడా లోపల ఆరు వందల మంది పనిచేస్తుండగానే!",
        visualDirection:
          "35mm bustling 1930s city block: towering 8-story brick headquarters sitting on giant steel rollers with office workers visible through lit windows.",
      },
      {
        beatNo: 2,
        timeWindowSec: [9, 19],
        role: "DISASTER_OR_INCITING_SPARK",
        lens: "50mm",
        teluguNarration:
          "ఇండియానా బెల్ టెలిఫోన్ కంపెనీకి కొత్త హెడ్ క్వార్టర్స్ కావాలి. బాస్ అరిచాడు, 'ఈ పాత బిల్డింగ్ కూల్చేస్తే రాష్ట్రం మొత్తం ఫోన్ లైన్లు ఆగిపోతాయి!'",
        visualDirection:
          "50mm stressed telecom boss slamming blueprint desk while hundreds of glowing telephone switchboard cables pulse behind him.",
      },
      {
        beatNo: 3,
        timeWindowSec: [19, 30],
        role: "CHARACTER_CONFLICT_DIALOGUE",
        lens: "50mm",
        teluguNarration:
          "అప్పుడు చీఫ్ ఇంజనీర్ ఆర్కిటెక్ట్ నవ్వుతూ అన్నాడు, 'కూల్చొద్దు సార్, బిల్డింగ్ మొత్తాన్ని పక్కకు జరుపుదాం!' అందరూ పిచ్చివాడని నవ్వారు!",
        visualDirection:
          "50mm confident engineer holding a toy wooden block and rotating it 90 degrees on a drafting table as board members laugh in disbelief.",
      },
      {
        beatNo: 4,
        timeWindowSec: [30, 41],
        role: "ESCALATION_SECRET_FLAW",
        lens: "35mm",
        teluguNarration:
          "పదకొండు వేల టన్నుల బిల్డింగ్ కింద ఇనుప రోలర్లు, హైడ్రాలిక్ జాకులు పెట్టారు! గ్యాస్, కరెంటు, ఫోన్ కేబుల్స్ అన్నీ ఫ్లెక్సిబుల్ పైపులతో కలిపారు!",
        visualDirection:
          "35mm dramatic foundation cutaway: hydraulic jacks lifting massive brick pillars onto gleaming steel rollers with flexible glowing cables.",
      },
      {
        beatNo: 5,
        timeWindowSec: [41, 50],
        role: "PHYSICAL_CLIMAX_ACTION",
        lens: "50mm",
        teluguNarration:
          "నెల రోజుల పాటు గంటకు పదిహేను అంగుళాల వేగంతో బిల్డింగ్ తిరిగింది! లోపల టైపిస్ట్ 'అరే, కిటికీలో రోడ్డు మారిపోయిందేంటి?' అని ఆశ్చర్యపోయింది!",
        visualDirection:
          "50mm smooth time-lapse rotation of the entire 8-story building turning 90 degrees while an office clerk's coffee cup stays dead-still without spilling a drop!",
      },
      {
        beatNo: 6,
        timeWindowSec: [50, 57],
        role: "IRONIC_TWIST_PAYOFF",
        lens: "65mm",
        teluguNarration:
          "ఒక్క ఫోన్ కాల్ కట్ కాలేదు, ఒక్క కాఫీ కప్పు ఒలికిపోలేదు! ఇలాంటి ఇంజనీరింగ్ అద్భుతం మీరు ఎప్పుడైనా విన్నారా? కామెంట్ చేయండి!",
        visualDirection:
          "65mm hero reveal of the rotated headquarters gleaming in golden sunlight as crowds cheer along the avenue.",
      },
    ],
  },
];

export function auditAllTeluguStories(): {
  allPass: boolean;
  avgScore: number;
  results: TeluguAuditResult[];
} {
  const results = TELUGU_VIRAL_STORIES.map(auditTeluguNarrativeStory);
  const avgScore = Math.round(results.reduce((a, r) => a + r.score, 0) / Math.max(1, results.length));
  return {
    allPass: results.every((r) => r.pass),
    avgScore,
    results,
  };
}
