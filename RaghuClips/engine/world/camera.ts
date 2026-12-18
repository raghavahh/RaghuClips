// Global Cinema Camera Choreography Engine for RaghuClips
// Provides exact, reusable camera-move primitives matching high-retention vertical story Shorts:
// - Fast 2.0-3.2s shot cadence (22-32 shots per 60-75s episode)
// - Intentional movement -> crisp deceleration into living beat-holds (never aimless drift, never frozen!)
// - Snap crash-zooms on punchlines, whip-pan/tilt reveals, 90-deg overhead macros, Dutch rolls, orbital arcs & impact kicks.

export type V3 = [number, number, number];
export type CamPose = { pos: V3; look: V3; fov: number; roll: number };

export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

// Easing curves calibrated for 30fps vertical comedy/story cinematography
export const easeSmooth = (u: number) => {
  const t = clamp(u);
  return t * t * (3 - 2 * t);
};
export const easeSmoother = (u: number) => {
  const t = clamp(u);
  return t * t * t * (t * (t * 6 - 15) + 10);
};
export const easeExpoOut = (u: number) => {
  const t = clamp(u);
  return t >= 1 ? 1 : 1 - Math.pow(2, -9 * t);
};
export const easeBackOut = (u: number, overshoot = 1.35) => {
  const t = clamp(u) - 1;
  return 1 + (overshoot + 1) * t * t * t + overshoot * t * t;
};
export const easeInOutCubic = (u: number) => {
  const t = clamp(u);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

export const pose = (pos: V3, look: V3, fov = 40, roll = 0): CamPose => ({ pos, look, fov, roll });

export function mixPose(a: CamPose, b: CamPose, t: number): CamPose {
  return {
    pos: lerp3(a.pos, b.pos, t),
    look: lerp3(a.look, b.look, t),
    fov: lerp(a.fov, b.fov, t),
    roll: lerp(a.roll, b.roll, t),
  };
}

/**
 * Living Beat Hold: Locks camera on a punchline/reaction while applying a subtle
 * breathing micro-drift (so the frame feels alive like a real handheld cinema lens
 * and NEVER triggers frozen-frame QA alerts).
 */
export function beatHold(base: CamPose, df: number, drift = 0.0009, breatheAmp = 0.025): CamPose {
  const k = clamp(df * drift, 0, 0.35);
  const p = lerp3(base.pos, base.look, k);
  const bx = Math.sin(df * 0.07) * breatheAmp;
  const by = Math.cos(df * 0.055) * breatheAmp * 0.7;
  return {
    pos: [p[0] + bx, p[1] + by, p[2]],
    look: base.look,
    fov: base.fov,
    roll: base.roll + Math.sin(df * 0.04) * 0.18,
  };
}

/**
 * Intentional Dolly Push / Pull: Moves smoothly from start pose to end pose over `dur` frames,
 * then settles cleanly into a subtle living beatHold after arrival.
 */
export function dollyMove(from: CamPose, to: CamPose, df: number, dur: number, ease = easeSmoother): CamPose {
  if (df <= dur) return mixPose(from, to, ease(df / Math.max(1, dur)));
  return beatHold(to, df - dur, 0.0008, 0.02);
}

/**
 * Snap Crash-Zoom (Punchline / Shock Reveal):
 * Fires in 6-10 frames with subtle overshoot (easeBackOut), then locks into a taut beatHold!
 */
export function snapZoom(from: CamPose, to: CamPose, df: number, dur = 8): CamPose {
  if (df <= dur) return mixPose(from, to, easeBackOut(df / Math.max(1, dur), 1.15));
  return beatHold(to, df - dur, 0.0007, 0.018);
}

/**
 * Whip Reveal (Pan / Tilt Reveal, e.g. Gavel -> Portrait, Deck -> Towering Sails):
 * Holds `holdBefore` frames on Subject A, whips rapidly to Subject B over `whipDur` frames,
 * then lands in a crisp comedic beatHold on Subject B!
 */
export function whipReveal(
  from: CamPose,
  to: CamPose,
  df: number,
  holdBefore: number,
  whipDur = 14
): CamPose {
  if (df < holdBefore) return beatHold(from, df, 0.0008, 0.015);
  const wdf = df - holdBefore;
  if (wdf <= whipDur) return mixPose(from, to, easeSmoother(wdf / Math.max(1, whipDur)));
  return beatHold(to, wdf - whipDur, 0.0009, 0.02);
}

/**
 * Orbital Hero Arc: Sweeps horizontally around a focal target while subtly rising/pushing,
 * ideal for grand hero reveals (ships, palaces, cutaways, monuments).
 */
export function orbitArc(
  center: V3,
  radiusStart: number,
  radiusEnd: number,
  azStartDeg: number,
  azEndDeg: number,
  yStart: number,
  yEnd: number,
  df: number,
  dur: number,
  fov = 40,
  roll = 0
): CamPose {
  const t = easeSmoother(clamp(df / Math.max(1, dur)));
  const r = lerp(radiusStart, radiusEnd, t);
  const az = (lerp(azStartDeg, azEndDeg, t) * Math.PI) / 180;
  const y = lerp(yStart, yEnd, t);
  const extra = Math.max(0, df - dur) * 0.0018;
  return {
    pos: [center[0] + Math.sin(az + extra) * r, y + extra * 0.6, center[2] + Math.cos(az + extra) * r],
    look: center,
    fov,
    roll,
  };
}

/**
 * Impact Kick Overlay: Adds decaying 7-frame physical lens jolt (cannon fire, storm gust, gavel slam, cart crash).
 */
export type CamKick = { f: number; amp: number; roll: number; dur?: number };

export function applyKicks(cur: CamPose, f: number, kicks: CamKick[]): CamPose {
  let out = cur;
  for (const k of kicks) {
    const dur = k.dur ?? 8;
    const df = f - k.f;
    if (df >= 0 && df < dur) {
      const sign = df % 2 === 0 ? 1 : -1;
      const dec = Math.pow(1 - df / dur, 1.8);
      out = {
        ...out,
        pos: [
          out.pos[0] + sign * k.amp * dec,
          out.pos[1] + sign * k.amp * 0.55 * dec,
          out.pos[2],
        ],
        roll: out.roll + sign * k.roll * dec,
      };
    }
  }
  return out;
}

/**
 * Storm / Action Handheld Rumble: Subtle continuous organic camera shake during storms, chases, or explosions.
 */
export function addRumble(cur: CamPose, f: number, amp = 0.05, rollAmp = 0.65): CamPose {
  return {
    ...cur,
    pos: [
      cur.pos[0] + Math.sin(f * 0.73) * amp + Math.cos(f * 1.31) * amp * 0.45,
      cur.pos[1] + Math.cos(f * 0.89) * amp * 0.8,
      cur.pos[2],
    ],
    roll: cur.roll + Math.sin(f * 0.61) * rollAmp,
  };
}

/**
 * Catmull-Rom 3D Flying Cinema Camera (`splineFly`):
 * Swoops smoothly along an arbitrary array of 3D waypoints (`posPath`) while smoothly tracking
 * a matching array of 3D look targets (`lookPath`), with automatic banking roll on curves!
 * Use to fly through arches, dive over decks, weave through streets, and brake smoothly into a beatHold.
 */
function catmullRom3(pts: V3[], u: number): V3 {
  const n = pts.length;
  if (n === 0) return [0, 0, 0];
  if (n === 1) return pts[0];
  const t = clamp(u, 0, 1) * (n - 1);
  const i = Math.min(n - 2, Math.floor(t));
  const f = t - i;
  const p0 = pts[Math.max(0, i - 1)];
  const p1 = pts[i];
  const p2 = pts[Math.min(n - 1, i + 1)];
  const p3 = pts[Math.min(n - 1, i + 2)];
  const f2 = f * f, f3 = f2 * f;
  const eval1 = (a: number, b: number, c: number, d: number) =>
    0.5 * (2 * b + (-a + c) * f + (2 * a - 5 * b + 4 * c - d) * f2 + (-a + 3 * b - 3 * c + d) * f3);
  return [
    eval1(p0[0], p1[0], p2[0], p3[0]),
    eval1(p0[1], p1[1], p2[1], p3[1]),
    eval1(p0[2], p1[2], p2[2], p3[2]),
  ];
}

export function splineFly(
  posPath: V3[],
  lookPath: V3[],
  df: number,
  dur: number,
  fovStart = 46,
  fovEnd = 36,
  bankDeg = 4.5
): CamPose {
  const u = easeSmoother(clamp(df / Math.max(1, dur)));
  const pos = catmullRom3(posPath, u);
  const look = catmullRom3(lookPath, u);
  const fov = lerp(fovStart, fovEnd, u);
  // Subtle cinematic banking roll proportional to lateral sweep, settling cleanly to 0 at arrival!
  const roll = Math.sin(u * Math.PI) * bankDeg;
  if (df > dur) return beatHold({ pos, look, fov, roll: 0 }, df - dur, 0.0008, 0.02);
  return { pos, look, fov, roll };
}
