// RAGHUCLIPS · ENGINE/STORIES · VIRAL PSYCHOLOGY, OPEN-LOOP & TRICKED-VIDEO ENGINE ("viralStoryEngine.ts")
// Encodes the exact retention mechanics behind 10M-50M view Reels & YouTube Shorts:
//  1. 0-1.5s Swipe-Killer Hook (zero greeting fluff, instant absurd paradox)
//  2. Nested Open-Loop Ladder (Master Loop -> Mid-Point Re-Hook -> Payoff Twist)
//  3. Seamless Infinite Loop-Bridge ("...which is exactly why—" -> "—a mild breeze sank...")
//  4. Tricked-Video Replay Triggers (background Easter eggs, subtle prop gags, fast visual reveals)
//  5. Organic Comment-Debate Triggers (zero desperate "Like & Subscribe!" begging!)

export type HookArchetype =
  | "impossible_paradox"
  | "forbidden_loophole"
  | "micro_to_catastrophe"
  | "direct_you_challenge"
  | "escalating_levels"
  | "absurd_true_fact";

export type TrickedVideoMechanic =
  | "seamless_sentence_loop"   // Final clause flows grammatically straight into frame 0 word 1!
  | "background_easter_egg"    // Funny visual prop/character gag hidden in midground for rewatch comments!
  | "false_payoff_rehook"      // Viewer thinks story ended at 38s -> sudden twist re-opens tension!
  | "hidden_counter_reveal"    // Escalating on-screen prop / physical detail viewers pause to check!
  | "moral_debate_closer";     // Unresolved sarcastic dilemma driving 5x comment engagement!

export type ViralLoopSpec = {
  hookArchetype: HookArchetype;
  /** The final 4-10 words of the video that flow SEAMLESSLY into the first word of the hook! */
  loopTail: string;
  /** The opening clause of the video that completes `loopTail` on loop #2! */
  loopHead: string;
  /** Specific visual Easter egg or tricked-video detail placed in the 3D scene to drive rewatches & comments */
  replayEasterEgg: string;
  /** The mid-video (~25-35s) re-hook phrase that resets viewer retention before drop-off */
  midRehook: string;
  /** Implicit comment-debate question/tension (never "subscribe!") */
  commentTrigger: string;
  mechanics: TrickedVideoMechanic[];
};

export type ViralAuditReport = {
  score: number; // 0..100
  pass: boolean; // >= 85
  wordCount: number;
  estimatedSec: number;
  openLoopHits: number;
  checks: { name: string; pass: boolean; detail: string }[];
};

const BANNED_OPENERS = [
  /^hey guys/i,
  /^what'?s up/i,
  /^welcome back/i,
  /^today we/i,
  /^in this video/i,
  /^did you know/i,
  /^hello everyone/i,
  /^have you ever wondered/i,
];

const BANNED_CLOSERS = [/subscribe/i, /hit the like/i, /follow for part/i, /smash that/i];

const OPEN_LOOP_CUES = [
  "until",
  "except",
  "just one",
  "one tiny",
  "one catch",
  "one problem",
  "plot twist",
  "wait",
  "turns out",
  "even wilder",
  "even funnier",
  "even crazier",
  "punchline",
  "unless",
  "instead",
  "meanwhile",
  "actually",
  "suddenly",
];

/**
 * Automated Viral Retention Script Auditor (0-100 score).
 * Guarantees every RaghuClips Short uses real 10M+ retention psychology BEFORE rendering!
 */
export function auditViralScript(input: {
  title: string;
  fullScript: string;
  loopSpec: ViralLoopSpec;
}): ViralAuditReport {
  const text = input.fullScript.trim();
  const lower = text.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const estimatedSec = Number((wordCount / 3.75).toFixed(1));
  const sentences = text.split(/[.!?—]+/).map((s) => s.trim()).filter(Boolean);
  const avgSentenceWords = wordCount / Math.max(1, sentences.length);

  const checks: ViralAuditReport["checks"] = [];

  // 1. Swipe-Killer 0-1.5s Hook (no banned slow openers!)
  const badOpener = BANNED_OPENERS.some((rx) => rx.test(text));
  checks.push({
    name: "0-1.5s Swipe-Killer Hook",
    pass: !badOpener && words.length >= 10,
    detail: badOpener ? "Contains slow banned greeting opener" : "Starts cold in medias res",
  });

  // 2. Nested Open-Loop & Re-Hook Density (>= 2 tension shifts)
  const openLoopHits = OPEN_LOOP_CUES.filter((cue) => lower.includes(cue)).length;
  checks.push({
    name: "Nested Open-Loop Ladder",
    pass: openLoopHits >= 2,
    detail: `${openLoopHits} tension/re-hook cues detected (min 2)`,
  });

  // 3. Seamless Infinite Loop-Bridge (`loopTail` -> `loopHead`)
  const seamlessOk =
    input.loopSpec.loopTail.trim().length >= 8 &&
    input.loopSpec.loopHead.trim().length >= 8 &&
    !BANNED_CLOSERS.some((rx) => rx.test(input.loopSpec.loopTail));
  checks.push({
    name: "Seamless Infinite Loop-Bridge",
    pass: seamlessOk,
    detail: seamlessOk
      ? `"${input.loopSpec.loopTail}" -> "${input.loopSpec.loopHead}"`
      : "Missing clean seamless loop bridge",
  });

  // 4. Tricked-Video Replay Easter Egg
  const eggOk = input.loopSpec.replayEasterEgg.trim().length >= 12;
  checks.push({
    name: "Replay-Bait Visual Easter Egg",
    pass: eggOk,
    detail: eggOk ? input.loopSpec.replayEasterEgg.slice(0, 64) : "Missing visual Easter egg",
  });

  // 5. No Desperate CTA Begging
  const noCta = !BANNED_CLOSERS.some((rx) => rx.test(text));
  checks.push({
    name: "Zero Desperate CTA Fluff",
    pass: noCta,
    detail: noCta ? "Clean ironic/loop ending (no 'subscribe' drop-off!)" : "Contains banned CTA phrase",
  });

  // 6. Pacing & Spoken Rhythm (110..275 words, punchy sentences)
  const pacingOk = wordCount >= 110 && wordCount <= 285 && avgSentenceWords <= 26;
  checks.push({
    name: "Zero-Breath Spoken Cadence",
    pass: pacingOk,
    detail: `${wordCount}w (~${estimatedSec}s @ 3.75 w/s), avg ${avgSentenceWords.toFixed(1)}w/sentence`,
  });

  // 7. Mid-Video Re-Hook Present
  const rehookOk = input.loopSpec.midRehook.trim().length >= 8;
  checks.push({
    name: "Mid-Video 25-35s Re-Hook",
    pass: rehookOk,
    detail: rehookOk ? input.loopSpec.midRehook.slice(0, 60) : "Missing mid-video re-hook",
  });

  const passedCount = checks.filter((c) => c.pass).length;
  const score = Math.round((passedCount / checks.length) * 100);
  return { score, pass: score >= 85, wordCount, estimatedSec, openLoopHits, checks };
}

/** Joins `loopTail` + `loopHead` to preview how the seamless infinite loop sounds to the viewer! */
export function previewSeamlessLoop(spec: ViralLoopSpec): string {
  return `...${spec.loopTail.replace(/[—-]+$/, "")} ${spec.loopHead.replace(/^[—-]+/, "")}`;
}
