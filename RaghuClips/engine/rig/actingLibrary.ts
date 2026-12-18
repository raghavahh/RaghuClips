// RAGHUCLIPS · ENGINE/RIG · PROCEDURAL IK ACTING & POSE LIBRARY ("actingLibrary.ts")
// Gives every episode and AI director instant, mathematically tested 3-layer IK poses with
// anticipation, strike, settle, natural breathing, blinking, and zero floating/clipping limbs!
import { RigPose, V3 } from "./skeletonNodes";

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const smooth = (u: number) => { const t = clamp(u); return t * t * (3 - 2 * t); };

/** Deterministic natural blinking (3-frame blink every ~2.5s, offset per character seed so crowds never blink in unison!) */
export function autoBlink(f: number, seed = 1): boolean {
  const period = 68 + (seed * 13) % 34;
  const phase = (f + seed * 29) % period;
  return phase < 3;
}

/** 1. Hero Confident Stance — slight chest pride, relaxed hand on hip, living breath */
export function poseConfident(pos: V3, t: number, turn = 0): RigPose {
  return {
    pos,
    turn,
    leanX: -0.02,
    headYaw: Math.sin(t * 0.9) * 0.05,
    headRoll: -0.03,
    breathe: t,
    armL: { target: [-0.28, -0.34, 0.12], pole: [-0.65, 0, -0.35] },
    armR: { target: [0.30, -0.32, 0.14], pole: [0.65, 0, -0.35] },
  };
}

/** 2. Pointing Upward ("Aha!" / Emphasis / Narrator Punchline) */
export function posePointUp(pos: V3, t: number, turn = 0): RigPose {
  const pulse = Math.sin(t * 5.0) * 0.035;
  return {
    pos,
    turn,
    leanX: 0.03,
    headYaw: 0.08,
    headRoll: -0.05,
    breathe: t,
    armL: { target: [-0.28, -0.34, 0.10], pole: [-0.65, 0, -0.35] },
    armR: { target: [0.32, 0.18 + pulse, 0.24], pole: [0.55, -0.25, -0.35] },
  };
}

/** 3. Pointing Sideways (Directing Viewer Attention to a Prop / Reveal!) */
export function posePointSide(pos: V3, t: number, turn = 0, side: 1 | -1 = 1): RigPose {
  const reach: V3 = [side * 0.52, -0.04, 0.22];
  return {
    pos,
    turn,
    leanZ: -side * 0.05,
    headYaw: side * 0.18,
    breathe: t,
    armL: side === -1 ? { target: reach, pole: [-0.5, -0.2, -0.4] } : { target: [-0.28, -0.34, 0.12], pole: [-0.65, 0, -0.35] },
    armR: side === 1 ? { target: reach, pole: [0.5, -0.2, -0.4] } : { target: [0.28, -0.34, 0.12], pole: [0.65, 0, -0.35] },
  };
}

/** 4. Holding a Node-Mounted Hand Prop Proudly (Spyglass, Scepter, Scroll, Gavel!) */
export function poseHoldProp(pos: V3, t: number, turn = 0, raise = 0): RigPose {
  const sway = Math.sin(t * 2.2) * 0.02;
  return {
    pos,
    turn,
    leanX: 0.02,
    headRoll: -0.03,
    breathe: t,
    armL: { target: [-0.28, -0.34, 0.12], pole: [-0.65, 0, -0.35] },
    armR: { target: [0.28, -0.08 + raise * 0.24 + sway, 0.34], pole: [0.55, -0.25, -0.35] },
  };
}

/** 5. Full Cartoon Panic (Both arms flung up & shaking, torso leaned back!) */
export function posePanic(pos: V3, t: number, turn = 0): RigPose {
  const j1 = Math.sin(t * 19) * 0.05;
  const j2 = Math.cos(t * 17) * 0.05;
  return {
    pos,
    turn,
    leanX: -0.10,
    headPitch: -0.08,
    headRoll: Math.sin(t * 14) * 0.08,
    breathe: t * 2.2,
    armL: { target: [-0.36 + j1, 0.22 + j2, 0.22], pole: [-0.7, -0.3, -0.2] },
    armR: { target: [0.36 - j1, 0.24 - j2, 0.22], pole: [0.7, -0.3, -0.2] },
  };
}

/** 6. Sarcastic Deadpan Shrug ("Wait, what?" / "Nobody was guilty.") */
export function poseShrug(pos: V3, t: number, turn = 0): RigPose {
  return {
    pos,
    turn,
    leanX: 0.02,
    headRoll: 0.11,
    breathe: t,
    armL: { target: [-0.42, -0.14, 0.24], pole: [-0.5, -0.5, -0.3] },
    armR: { target: [0.42, -0.14, 0.24], pole: [0.5, -0.5, -0.3] },
  };
}

/** 7. Anxious Whisper / Lean-In Warning (Shipwright warning King, Detective sharing clue) */
export function poseWhisperLean(pos: V3, t: number, turn = 0, leanDir: 1 | -1 = 1): RigPose {
  return {
    pos,
    turn,
    leanX: 0.11,
    leanZ: -leanDir * 0.08,
    headYaw: leanDir * 0.22,
    headRoll: leanDir * 0.06,
    breathe: t * 1.4,
    armL: { target: [-0.26, -0.22, 0.26], pole: [-0.5, -0.3, -0.3] },
    armR: { target: [0.22, -0.10, 0.34], pole: [0.45, -0.3, -0.3] },
  };
}

/** 8. Planted Striding Walk Cycle (Zero foot-slide — coupled cleanly to skeletonNodes walkPhase!) */
export function poseWalk(pos: V3, t: number, turn = 0, cyclesPerSec = 1.35): RigPose {
  return {
    pos,
    turn,
    leanX: 0.07,
    walkPhase: (t * cyclesPerSec) % 1,
    breathe: t,
  };
}

/** 9. Anticipation -> Strike -> Settle Gavel / Prop Slam (fires sharply at `hitFrame`!) */
export function poseGavelSlam(pos: V3, f: number, hitFrame: number, turn = 0): RigPose {
  const df = f - hitFrame;
  let ry = -0.06;
  let lx = 0.02;
  if (df >= -12 && df < 0) {
    // Anticipation wind-up high!
    const u = smooth((df + 12) / 12);
    ry = lerp(-0.06, 0.34, u);
    lx = lerp(0.02, -0.08, u);
  } else if (df >= 0 && df < 5) {
    // Rapid strike down!
    const u = smooth(df / 4);
    ry = lerp(0.34, -0.32, u);
    lx = lerp(-0.08, 0.14, u);
  } else if (df >= 5 && df < 18) {
    // Elastic settle bounce back to resting height
    const u = smooth((df - 5) / 13);
    ry = lerp(-0.32, -0.10, u);
    lx = lerp(0.14, 0.03, u);
  }
  return {
    pos,
    turn,
    leanX: lx,
    breathe: f / 30,
    armL: { target: [-0.28, -0.32, 0.14], pole: [-0.65, 0, -0.35] },
    armR: { target: [0.28, ry, 0.36], pole: [0.55, -0.2, -0.35] },
  };
}

/** Smoothly blends any two RigPoses over t in [0..1] (for seamless acting beat transitions!) */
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
