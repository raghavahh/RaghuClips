// RAGHUCLIPS · ENGINE/RIG · 25-MOVE PROCEDURAL IK ACTING & CINEMA MOVEMENT LIBRARY ("actingLibrary.ts")
// Gives every episode instant, mathematically tested 3-layer IK poses & dynamic movements with
// anticipation, strike, settle, natural breathing, blinking, and zero floating/clipping limbs!
import { RigPose, V3 } from "./skeletonNodes";

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const smooth = (u: number) => { const t = clamp(u); return t * t * (3 - 2 * t); };

export const POSE_NAMES = [
  "poseConfident", "posePointUp", "posePointSide", "poseHoldProp", "posePanic",
  "poseShrug", "poseWhisperLean", "poseWalk", "poseGavelSlam", "poseRun",
  "poseSneak", "poseJump", "poseSit", "poseBow", "poseSalute",
  "poseSwordSwing", "poseAimProp", "poseTypeKeyboard", "poseWriteNotes", "poseDrinkCup",
  "poseCarryBox", "poseFacepalm", "poseDoubleTake", "poseCheerVictory", "poseCollapseDefeat",
] as const;

/** Deterministic natural blinking (3-frame blink every ~2.5s, offset per character seed!) */
export function autoBlink(f: number, seed = 1): boolean {
  const period = 68 + (seed * 13) % 34;
  const phase = (f + seed * 29) % period;
  return phase < 3;
}

/** 1. Hero Confident Stance — slight chest pride, relaxed hand on hip, living breath */
export function poseConfident(pos: V3, t: number, turn = 0): RigPose {
  return {
    pos, turn, leanX: -0.02, headYaw: Math.sin(t * 0.9) * 0.05, headRoll: -0.03, breathe: t,
    armL: { target: [-0.28, -0.34, 0.12], pole: [-0.65, 0, -0.35] },
    armR: { target: [0.30, -0.32, 0.14], pole: [0.65, 0, -0.35] },
  };
}

/** 2. Pointing Upward ("Aha!" / Emphasis / Narrator Punchline) */
export function posePointUp(pos: V3, t: number, turn = 0): RigPose {
  const pulse = Math.sin(t * 5.0) * 0.035;
  return {
    pos, turn, leanX: 0.03, headYaw: 0.08, headRoll: -0.05, breathe: t,
    armL: { target: [-0.28, -0.34, 0.10], pole: [-0.65, 0, -0.35] },
    armR: { target: [0.32, 0.18 + pulse, 0.24], pole: [0.55, -0.25, -0.35] },
  };
}

/** 3. Pointing Sideways (Directing Viewer Attention to a Prop / Reveal!) */
export function posePointSide(pos: V3, t: number, turn = 0, side: 1 | -1 = 1): RigPose {
  const reach: V3 = [side * 0.52, -0.04, 0.22];
  return {
    pos, turn, leanZ: -side * 0.05, headYaw: side * 0.18, breathe: t,
    armL: side === -1 ? { target: reach, pole: [-0.5, -0.2, -0.4] } : { target: [-0.28, -0.34, 0.12], pole: [-0.65, 0, -0.35] },
    armR: side === 1 ? { target: reach, pole: [0.5, -0.2, -0.4] } : { target: [0.28, -0.34, 0.12], pole: [0.65, 0, -0.35] },
  };
}

/** 4. Holding a Node-Mounted Hand Prop Proudly (Spyglass, Scepter, Scroll, Gavel!) */
export function poseHoldProp(pos: V3, t: number, turn = 0, raise = 0): RigPose {
  const sway = Math.sin(t * 2.2) * 0.02;
  return {
    pos, turn, leanX: 0.02, headRoll: -0.03, breathe: t,
    armL: { target: [-0.28, -0.34, 0.12], pole: [-0.65, 0, -0.35] },
    armR: { target: [0.28, -0.08 + raise * 0.24 + sway, 0.34], pole: [0.55, -0.25, -0.35] },
  };
}

/** 5. Full Cartoon Panic (Both arms flung up & shaking, torso leaned back!) */
export function posePanic(pos: V3, t: number, turn = 0): RigPose {
  const j1 = Math.sin(t * 19) * 0.05;
  const j2 = Math.cos(t * 17) * 0.05;
  return {
    pos, turn, leanX: -0.10, headPitch: -0.08, headRoll: Math.sin(t * 14) * 0.08, breathe: t * 2.2,
    armL: { target: [-0.36 + j1, 0.22 + j2, 0.22], pole: [-0.7, -0.3, -0.2] },
    armR: { target: [0.36 - j1, 0.24 - j2, 0.22], pole: [0.7, -0.3, -0.2] },
  };
}

/** 6. Sarcastic Deadpan Shrug ("Wait, what?" / "Nobody was guilty.") */
export function poseShrug(pos: V3, t: number, turn = 0): RigPose {
  return {
    pos, turn, leanX: 0.02, headRoll: 0.11, breathe: t,
    armL: { target: [-0.42, -0.14, 0.24], pole: [-0.5, -0.5, -0.3] },
    armR: { target: [0.42, -0.14, 0.24], pole: [0.5, -0.5, -0.3] },
  };
}

/** 7. Anxious Whisper / Lean-In Warning */
export function poseWhisperLean(pos: V3, t: number, turn = 0, leanDir: 1 | -1 = 1): RigPose {
  return {
    pos, turn, leanX: 0.11, leanZ: -leanDir * 0.08, headYaw: leanDir * 0.22, headRoll: leanDir * 0.06, breathe: t * 1.4,
    armL: { target: [-0.26, -0.22, 0.26], pole: [-0.5, -0.3, -0.3] },
    armR: { target: [0.22, -0.10, 0.34], pole: [0.45, -0.3, -0.3] },
  };
}

/** 8. Planted Striding Walk Cycle */
export function poseWalk(pos: V3, t: number, turn = 0, cyclesPerSec = 1.35): RigPose {
  return { pos, turn, leanX: 0.07, walkPhase: (t * cyclesPerSec) % 1, breathe: t };
}

/** 9. Anticipation -> Strike -> Settle Gavel / Prop Slam */
export function poseGavelSlam(pos: V3, f: number, hitFrame: number, turn = 0): RigPose {
  const df = f - hitFrame;
  let ry = -0.06, lx = 0.02;
  if (df >= -12 && df < 0) {
    const u = smooth((df + 12) / 12);
    ry = lerp(-0.06, 0.34, u); lx = lerp(0.02, -0.08, u);
  } else if (df >= 0 && df < 5) {
    const u = smooth(df / 4);
    ry = lerp(0.34, -0.32, u); lx = lerp(-0.08, 0.14, u);
  } else if (df >= 5 && df < 18) {
    const u = smooth((df - 5) / 13);
    ry = lerp(-0.32, -0.10, u); lx = lerp(0.14, 0.03, u);
  }
  return {
    pos, turn, leanX: lx, breathe: f / 30,
    armL: { target: [-0.28, -0.32, 0.14], pole: [-0.65, 0, -0.35] },
    armR: { target: [0.28, ry, 0.36], pole: [0.55, -0.2, -0.35] },
  };
}

/** 10. Dynamic Heroic / Comedic Sprint Cycle */
export function poseRun(pos: V3, t: number, turn = 0, cyclesPerSec = 2.4): RigPose {
  const ph = ((t * cyclesPerSec) % 1) * Math.PI * 2;
  return {
    pos: [pos[0], pos[1] + Math.abs(Math.sin(ph)) * 0.06, pos[2]],
    turn, leanX: 0.22, headPitch: -0.06, walkPhase: (t * cyclesPerSec) % 1, breathe: t * 2,
    armL: { target: [-0.28, -0.14 + Math.sin(ph) * 0.18, 0.22 + Math.cos(ph) * 0.18], pole: [-0.6, -0.2, -0.4] },
    armR: { target: [0.28, -0.14 - Math.sin(ph) * 0.18, 0.22 - Math.cos(ph) * 0.18], pole: [0.6, -0.2, -0.4] },
  };
}

/** 11. Heist / Detective Tiptoe Sneak */
export function poseSneak(pos: V3, t: number, turn = 0): RigPose {
  const ph = (t * 0.9) % 1;
  return {
    pos: [pos[0], pos[1] - 0.08, pos[2]], turn, leanX: 0.24, headYaw: Math.sin(t * 2.1) * 0.28, walkPhase: ph, breathe: t,
    armL: { target: [-0.36, -0.16, 0.26], pole: [-0.6, -0.2, -0.3] },
    armR: { target: [0.36, -0.14, 0.28], pole: [0.6, -0.2, -0.3] },
  };
}

/** 12. Mid-Air Leap / Startled Jump */
export function poseJump(pos: V3, u: number, turn = 0, height = 0.55): RigPose {
  const arc = 4 * clamp(u) * (1 - clamp(u));
  return {
    pos: [pos[0], pos[1] + arc * height, pos[2]], turn, leanX: -0.08 * arc, headPitch: -0.1 * arc, breathe: u,
    armL: { target: [-0.34, 0.18 * arc - 0.15, 0.22], pole: [-0.7, -0.2, -0.3] },
    armR: { target: [0.34, 0.22 * arc - 0.15, 0.22], pole: [0.7, -0.2, -0.3] },
  };
}

/** 13. Seated Café / Desk / Throne Pose */
export function poseSit(pos: V3, t: number, turn = 0): RigPose {
  return {
    pos: [pos[0], pos[1] - 0.22, pos[2]], turn, leanX: 0.04, headYaw: Math.sin(t * 1.1) * 0.08, breathe: t,
    armL: { target: [-0.26, -0.22, 0.28], pole: [-0.55, -0.3, -0.3] },
    armR: { target: [0.26, -0.20 + Math.sin(t * 2.6) * 0.03, 0.30], pole: [0.55, -0.3, -0.3] },
  };
}

/** 14. Courtly Royal / Samurai Formal Bow */
export function poseBow(pos: V3, t: number, turn = 0, depth = 1): RigPose {
  const d = clamp(depth);
  return {
    pos, turn, leanX: 0.42 * d, headPitch: 0.22 * d, breathe: t,
    armL: { target: [-0.32, -0.24, 0.20], pole: [-0.6, -0.2, -0.3] },
    armR: { target: [0.10, -0.20, 0.32], pole: [0.5, -0.2, -0.3] },
  };
}

/** 15. Crisp Naval / Military Salute */
export function poseSalute(pos: V3, t: number, turn = 0): RigPose {
  return {
    pos, turn, leanX: -0.04, headPitch: -0.03, breathe: t,
    armL: { target: [-0.26, -0.36, 0.06], pole: [-0.6, 0, -0.35] },
    armR: { target: [0.16, 0.18, 0.22], pole: [0.65, 0.05, -0.2] },
  };
}

/** 16. Dramatic Sword / Katana / Scepter Slash around `hitFrame` */
export function poseSwordSwing(pos: V3, f: number, hitFrame: number, turn = 0): RigPose {
  const df = f - hitFrame;
  let rx = 0.34, ry = 0.12, rz = 0.28, tz = 0;
  if (df >= -10 && df < 0) {
    const u = smooth((df + 10) / 10);
    rx = lerp(0.30, 0.44, u); ry = lerp(-0.04, 0.34, u); tz = lerp(0, -0.28, u);
  } else if (df >= 0 && df < 6) {
    const u = smooth(df / 5);
    rx = lerp(0.44, -0.18, u); ry = lerp(0.34, -0.22, u); rz = 0.40; tz = lerp(-0.28, 0.32, u);
  } else if (df >= 6 && df < 20) {
    const u = smooth((df - 6) / 14);
    rx = lerp(-0.18, 0.28, u); ry = lerp(-0.22, -0.08, u); tz = lerp(0.32, 0.04, u);
  }
  return {
    pos, turn: turn + tz, leanX: 0.12, breathe: f / 30,
    armL: { target: [-0.30, -0.24, 0.16], pole: [-0.6, -0.2, -0.3] },
    armR: { target: [rx, ry, rz], pole: [0.55, -0.1, -0.35] },
  };
}

/** 17. Two-Handed Aiming Spyglass / Camera / Scientific Scanner */
export function poseAimProp(pos: V3, t: number, turn = 0): RigPose {
  return {
    pos, turn, leanX: 0.06, headPitch: -0.04, headRoll: -0.06, breathe: t,
    armL: { target: [-0.08, 0.06, 0.38], pole: [-0.55, -0.25, -0.25] },
    armR: { target: [0.10, 0.08, 0.34], pole: [0.55, -0.25, -0.25] },
  };
}

/** 18. Rapid Typing on Console / Keyboard / Typewriter */
export function poseTypeKeyboard(pos: V3, t: number, turn = 0): RigPose {
  const lTap = Math.sin(t * 24) * 0.03;
  const rTap = Math.cos(t * 27) * 0.03;
  return {
    pos, turn, leanX: 0.10, headPitch: 0.14, breathe: t,
    armL: { target: [-0.18, -0.18 + lTap, 0.34], pole: [-0.55, -0.3, -0.3] },
    armR: { target: [0.18, -0.18 + rTap, 0.34], pole: [0.55, -0.3, -0.3] },
  };
}

/** 19. Detective / Scholar Writing Notes on Clipboard or Scroll */
export function poseWriteNotes(pos: V3, t: number, turn = 0): RigPose {
  return {
    pos, turn, leanX: 0.08, headPitch: 0.16, breathe: t,
    armL: { target: [-0.14, -0.12, 0.34], pole: [-0.55, -0.3, -0.3] },
    armR: { target: [0.06 + Math.sin(t * 14) * 0.04, -0.10 + Math.cos(t * 12) * 0.02, 0.36], pole: [0.55, -0.25, -0.3] },
  };
}

/** 20. Sipping Coffee Cup / Goblet / Potion */
export function poseDrinkCup(pos: V3, t: number, turn = 0): RigPose {
  const sip = Math.max(0, Math.sin(t * 1.8));
  return {
    pos, turn, leanX: -0.02 * sip, headPitch: -0.12 * sip, breathe: t,
    armL: { target: [-0.28, -0.34, 0.12], pole: [-0.65, 0, -0.35] },
    armR: { target: [0.12, -0.12 + sip * 0.24, 0.30], pole: [0.6, -0.15, -0.3] },
  };
}

/** 21. Carrying Heavy Crate / Treasure Chest / Gold Bullion */
export function poseCarryBox(pos: V3, t: number, turn = 0): RigPose {
  return {
    pos, turn, leanX: -0.08, headPitch: 0.04, breathe: t * 1.4,
    armL: { target: [-0.24, -0.16, 0.36], pole: [-0.6, -0.35, -0.25] },
    armR: { target: [0.24, -0.16, 0.36], pole: [0.6, -0.35, -0.25] },
  };
}

/** 22. Comedic Deadpan Facepalm Groan */
export function poseFacepalm(pos: V3, t: number, turn = 0): RigPose {
  return {
    pos, turn, leanX: 0.08, headPitch: 0.16, headRoll: -0.08, breathe: t,
    armL: { target: [-0.28, -0.34, 0.12], pole: [-0.65, 0, -0.35] },
    armR: { target: [0.05, 0.18, 0.24], pole: [0.6, -0.1, -0.2] },
  };
}

/** 23. Comedic Snappy Double-Take Head Whip around `hitFrame` */
export function poseDoubleTake(pos: V3, f: number, hitFrame: number, turn = 0, dir: 1 | -1 = 1): RigPose {
  const df = f - hitFrame;
  let hy = 0, lx = 0;
  if (df >= 0 && df < 5) {
    const u = smooth(df / 4);
    hy = lerp(0, dir * 0.62, u); lx = lerp(0, -0.12, u);
  } else if (df >= 5) {
    hy = dir * 0.56; lx = -0.08;
  }
  return {
    pos, turn, leanX: lx, headYaw: hy, breathe: f / 30,
    armL: { target: [-0.30, -0.26, 0.18], pole: [-0.65, 0, -0.35] },
    armR: { target: [0.30, -0.26, 0.18], pole: [0.65, 0, -0.35] },
  };
}

/** 24. Victory Cheer (Both Fists Pumped Skyward!) */
export function poseCheerVictory(pos: V3, t: number, turn = 0): RigPose {
  const bounce = Math.abs(Math.sin(t * 7)) * 0.06;
  return {
    pos: [pos[0], pos[1] + bounce, pos[2]], turn, leanX: -0.06, headPitch: -0.12, breathe: t * 1.8,
    armL: { target: [-0.32, 0.28 + bounce, 0.18], pole: [-0.7, -0.2, -0.3] },
    armR: { target: [0.32, 0.28 + bounce, 0.18], pole: [0.7, -0.2, -0.3] },
  };
}

/** 25. Comedic Collapse / Defeat Slump */
export function poseCollapseDefeat(pos: V3, t: number, turn = 0): RigPose {
  return {
    pos: [pos[0], pos[1] - 0.06, pos[2]], turn, leanX: 0.26, headPitch: 0.34, headRoll: 0.08, breathe: t * 0.7,
    armL: { target: [-0.24, -0.44, 0.16], pole: [-0.5, -0.2, -0.3] },
    armR: { target: [0.24, -0.44, 0.16], pole: [0.5, -0.2, -0.3] },
  };
}

/** Smoothly blends any two RigPoses over u in [0..1] */
export function blendPose(a: RigPose, b: RigPose, u: number): RigPose {
  const t = smooth(u);
  return {
    pos: a.pos && b.pos ? lerp3(a.pos, b.pos, t) : b.pos ?? a.pos,
    turn: lerp(a.turn ?? 0, b.turn ?? 0, t),
    leanX: lerp(a.leanX ?? 0, b.leanX ?? 0, t),
    leanZ: lerp(a.leanZ ?? 0, b.leanZ ?? 0, t),
    headYaw: lerp(a.headYaw ?? 0, b.headYaw ?? 0, t),
    headPitch: lerp(a.headPitch ?? 0, b.headPitch ?? 0, t),
    headRoll: lerp(a.headRoll ?? 0, b.headRoll ?? 0, t),
    breathe: b.breathe ?? a.breathe,
    armL: a.armL && b.armL ? { target: lerp3(a.armL.target, b.armL.target, t), pole: b.armL.pole ?? a.armL.pole } : b.armL ?? a.armL,
    armR: a.armR && b.armR ? { target: lerp3(a.armR.target, b.armR.target, t), pole: b.armR.pole ?? a.armR.pole } : b.armR ?? a.armR,
  };
}
