// RAGHUCLIPS · ENGINE/CINEMA · HOLLYWOOD & VIRAL SHORTS CAMERA DIRECTOR ("cameraDirector.ts")
// 14 real feature-film shot primitives + CameraTimeline sequencer that automatically outputs
// exact `cuts` and `sweeps` for `camera_check.ts` — ZERO flat front-on stage lineups ever again!
import {
  addRumble,
  applyKicks,
  beatHold,
  CamKick,
  CamPose,
  clamp,
  dollyMove,
  easeBackOut,
  easeSmoother,
  lerp,
  lerp3,
  mixPose,
  orbitArc,
  pose,
  snapZoom,
  splineFly,
  V3,
  whipReveal,
} from "../world/camera";

export const CAMERA_SHOT_TYPES = [
  "shotHeroLowAngle",
  "shotOverTheShoulder",
  "shotExtremeCloseUp",
  "shotVertigoDollyZoom",
  "shotCraneDive",
  "shotCraneRiseReveal",
  "shotDutchTension",
  "shotTrackingSide",
  "shot360HeroOrbit",
  "shotWhipPanCut",
  "shotPunchlineCrashZoom",
  "shotMacroPropInsert",
  "shotBirdseyeTopDown",
  "shotFlyThroughSpline",
] as const;

export type CameraShotType = (typeof CAMERA_SHOT_TYPES)[number];

/** 1. Low-Angle Hero Dominance Shot — camera low looking UP (+15°..22°), slow assertive push-in + subtle hero Dutch tilt! */
export function shotHeroLowAngle(
  heroFace: V3,
  df: number,
  dur: number,
  opts: { side?: 1 | -1; distStart?: number; distEnd?: number; fov?: number; roll?: number } = {}
): CamPose {
  const s = opts.side ?? 1;
  const d0 = opts.distStart ?? 3.6;
  const d1 = opts.distEnd ?? 2.85;
  const fov = opts.fov ?? 38;
  const r = opts.roll ?? -s * 2.8;
  const from = pose([heroFace[0] + s * 1.15, heroFace[1] - 0.52, heroFace[2] + d0], [heroFace[0] - s * 0.12, heroFace[1] + 0.06, heroFace[2]], fov + 2, r * 0.7);
  const to = pose([heroFace[0] + s * 0.85, heroFace[1] - 0.44, heroFace[2] + d1], [heroFace[0] - s * 0.08, heroFace[1] + 0.08, heroFace[2]], fov, r);
  return dollyMove(from, to, df, dur);
}

/** 2. Over-The-Shoulder (OTS) Confrontation — foreground speaker's shoulder frames edge, lens locks onto reacting target! */
export function shotOverTheShoulder(
  fgShoulder: V3,
  targetFace: V3,
  df: number,
  dur: number,
  side: 1 | -1 = -1,
  fov = 34
): CamPose {
  const dx = targetFace[0] - fgShoulder[0];
  const dz = targetFace[2] - fgShoulder[2];
  const len = Math.max(0.01, Math.hypot(dx, dz));
  const nx = dx / len, nz = dz / len;
  // Right vector perpendicular to line of sight
  const rx = -nz, rz = nx;
  const basePos: V3 = [
    fgShoulder[0] - nx * 1.25 + rx * side * 0.52,
    fgShoulder[1] + 0.08,
    fgShoulder[2] - nz * 1.25 + rz * side * 0.52,
  ];
  const endPos: V3 = [
    fgShoulder[0] - nx * 0.98 + rx * side * 0.44,
    fgShoulder[1] + 0.05,
    fgShoulder[2] - nz * 0.98 + rz * side * 0.44,
  ];
  const lookA: V3 = [targetFace[0] - rx * side * 0.14, targetFace[1], targetFace[2] - rz * side * 0.14];
  return dollyMove(pose(basePos, lookA, fov + 2, -side * 1.8), pose(endPos, lookA, fov, -side * 1.2), df, dur);
}

/** 3. Extreme Close-Up (ECU) Punchline / Reaction — telephoto 26-30° lens pushing tightly onto eyes, brows & lip-sync! */
export function shotExtremeCloseUp(
  facePos: V3,
  df: number,
  dur: number,
  opts: { angleDeg?: number; distStart?: number; distEnd?: number; fov?: number; roll?: number } = {}
): CamPose {
  const ang = ((opts.angleDeg ?? 14) * Math.PI) / 180;
  const d0 = opts.distStart ?? 1.85;
  const d1 = opts.distEnd ?? 1.48;
  const fov = opts.fov ?? 28;
  const roll = opts.roll ?? 1.6;
  const from = pose([facePos[0] + Math.sin(ang) * d0, facePos[1] - 0.04, facePos[2] + Math.cos(ang) * d0], [facePos[0], facePos[1] - 0.02, facePos[2]], fov + 2, roll * 0.6);
  const to = pose([facePos[0] + Math.sin(ang) * d1, facePos[1] - 0.02, facePos[2] + Math.cos(ang) * d1], [facePos[0], facePos[1] - 0.02, facePos[2]], fov, roll);
  return dollyMove(from, to, df, dur);
}

/** 4. Hitchcock Vertigo Dolly-Zoom — keeps subject screen size constant while warping background perspective dramatically! */
export function shotVertigoDollyZoom(
  target: V3,
  df: number,
  dur: number,
  opts: { fovStart?: number; fovEnd?: number; distStart?: number; roll?: number } = {}
): CamPose {
  const fov0 = opts.fovStart ?? 52;
  const fov1 = opts.fovEnd ?? 28;
  const d0 = opts.distStart ?? 2.4;
  // Screen height constant: d(t) * tan(fov(t)/2) === d0 * tan(fov0/2)
  const k = d0 * Math.tan((fov0 * Math.PI) / 360);
  const u = easeSmoother(clamp(df / Math.max(1, dur)));
  const fov = lerp(fov0, fov1, u);
  const dist = k / Math.max(0.05, Math.tan((fov * Math.PI) / 360));
  const roll = lerp(0, opts.roll ?? 3.5, u);
  const base = pose([target[0], target[1] + 0.05, target[2] + dist], target, fov, roll);
  return df > dur ? beatHold(base, df - dur, 0.0008, 0.02) : base;
}

/** 5. Hollywood Crane Dive — sweeps from high establishing wide view down into intimate hero framing! */
export function shotCraneDive(
  highPos: V3,
  lowPos: V3,
  lookA: V3,
  lookB: V3,
  df: number,
  dur: number,
  bankDeg = 4.2
): CamPose {
  const midPos: V3 = [
    lerp(highPos[0], lowPos[0], 0.52) + 0.65,
    lerp(highPos[1], lowPos[1], 0.38),
    lerp(highPos[2], lowPos[2], 0.50),
  ];
  return splineFly([highPos, midPos, lowPos], [lookA, lerp3(lookA, lookB, 0.5), lookB], df, dur, 50, 38, bankDeg);
}

/** 6. Epic Crane Rise Reveal — pulls back & rises smoothly to reveal full architectural / world scale! */
export function shotCraneRiseReveal(
  lowPos: V3,
  highPos: V3,
  look: V3,
  df: number,
  dur: number
): CamPose {
  return dollyMove(pose(lowPos, look, 38, 0), pose(highPos, [look[0], look[1] + 0.5, look[2] - 1.2], 48, 2.2), df, dur);
}

/** 7. Dutch-Angle Tension Push (Noir / Suspense / Escalation — dramatic diagonal framing!) */
export function shotDutchTension(
  subject: V3,
  df: number,
  dur: number,
  opts: { tiltDeg?: number; azDeg?: number; distStart?: number; distEnd?: number; fov?: number } = {}
): CamPose {
  const az = ((opts.azDeg ?? -28) * Math.PI) / 180;
  const d0 = opts.distStart ?? 4.6;
  const d1 = opts.distEnd ?? 3.6;
  const tilt = opts.tiltDeg ?? 8.5;
  const fov = opts.fov ?? 42;
  const from = pose([subject[0] + Math.sin(az) * d0, subject[1] + 0.15, subject[2] + Math.cos(az) * d0], subject, fov + 2, tilt * 0.7);
  const to = pose([subject[0] + Math.sin(az) * d1, subject[1] - 0.12, subject[2] + Math.cos(az) * d1], subject, fov, tilt);
  return dollyMove(from, to, df, dur);
}

/** 8. Steadicam Parallel Tracking Shot — glides cleanly alongside a walking/running character with look-ahead! */
export function shotTrackingSide(
  actorPos: V3,
  df: number,
  offset: V3 = [2.4, 1.45, 2.6],
  lookOffset: V3 = [0.25, 1.35, 0],
  fov = 40
): CamPose {
  const swayX = Math.sin(df * 0.11) * 0.04;
  const swayY = Math.cos(df * 0.14) * 0.03;
  return pose(
    [actorPos[0] + offset[0] + swayX, actorPos[1] + offset[1] + swayY, actorPos[2] + offset[2]],
    [actorPos[0] + lookOffset[0], actorPos[1] + lookOffset[1], actorPos[2] + lookOffset[2]],
    fov,
    Math.sin(df * 0.08) * 1.1
  );
}

/** 9. Hero Orbital 360/Arc Sweep — dramatic sweeping hero reveal around a centerpiece or standoff! */
export function shot360HeroOrbit(
  center: V3,
  radius: number,
  df: number,
  dur: number,
  opts: { azStart?: number; azEnd?: number; yStart?: number; yEnd?: number; fov?: number; roll?: number } = {}
): CamPose {
  return orbitArc(
    center,
    radius,
    radius * 0.88,
    opts.azStart ?? -42,
    opts.azEnd ?? 36,
    opts.yStart ?? center[1] + 0.65,
    opts.yEnd ?? center[1] + 0.12,
    df,
    dur,
    opts.fov ?? 42,
    opts.roll ?? 2.8
  );
}

/** 10. Comedic Whip-Pan Reveal — holds on setup, snaps cleanly in 12 frames onto the punchline reaction! */
export function shotWhipPanCut(from: CamPose, to: CamPose, df: number, holdFrames = 14, whipDur = 12): CamPose {
  return whipReveal(from, to, df, holdFrames, whipDur);
}

/** 11. Comedic Punchline Crash-Zoom — 8-frame easeBackOut slam directly onto a reacting face! */
export function shotPunchlineCrashZoom(from: CamPose, facePos: V3, df: number, crashDur = 8): CamPose {
  const target = pose([facePos[0] + 0.25, facePos[1], facePos[2] + 1.55], facePos, 29, 2.4);
  if (df <= crashDur) return mixPose(from, target, easeBackOut(df / Math.max(1, crashDur), 1.12));
  return snapZoom(from, target, df, crashDur);
}

/** 12. Macro Prop Insert — tight telephoto framing on a crucial story prop (key, scroll, beaker, coin, katana)! */
export function shotMacroPropInsert(propPos: V3, df: number, dur: number, offset: V3 = [0.7, 0.35, 1.45]): CamPose {
  const from = pose([propPos[0] + offset[0] * 1.18, propPos[1] + offset[1] * 1.12, propPos[2] + offset[2] * 1.18], propPos, 34, -2.5);
  const to = pose([propPos[0] + offset[0], propPos[1] + offset[1], propPos[2] + offset[2]], propPos, 30, 1.5);
  return dollyMove(from, to, df, dur);
}

/** 13. God's-Eye Birdseye Descent — dramatic overhead 85° view descending onto a map, deck, or vault floor! */
export function shotBirdseyeTopDown(center: V3, heightStart: number, heightEnd: number, df: number, dur: number): CamPose {
  const from = pose([center[0], center[1] + heightStart, center[2] + 0.85], center, 46, 0);
  const to = pose([center[0] + 0.25, center[1] + heightEnd, center[2] + 0.65], center, 40, 3.5);
  return dollyMove(from, to, df, dur);
}

/** 14. Full 3D Spline Drone Fly-Through — weaves smoothly through gates, pillars, arches & alleys! */
export function shotFlyThroughSpline(
  posPath: V3[],
  lookPath: V3[],
  df: number,
  dur: number,
  opts: { fovStart?: number; fovEnd?: number; bankDeg?: number } = {}
): CamPose {
  return splineFly(posPath, lookPath, df, dur, opts.fovStart ?? 48, opts.fovEnd ?? 36, opts.bankDeg ?? 4.5);
}

// =========================================================================
// DIRECTORIAL SHOT TIMELINE SEQUENCER (Auto-generates `cuts` & `sweeps`!)
// =========================================================================
export type DirectorShot = {
  name: string;
  startFrame: number;
  endFrame: number;
  eval: (df: number, dur: number, globalF: number) => CamPose;
  /** Set true for whip-pan shots so camera_check treats rapid swing as an intentional sweep */
  sweepRange?: [number, number];
  /** Optional subtle handheld action rumble during this shot */
  rumble?: { amp: number; roll: number };
};

export type CameraTimelineResult = {
  evalFrame: (f: number) => CamPose;
  /** Exact cut frames ready to pass directly into checkCamera({ cuts })! */
  cuts: number[];
  /** Exact whip-pan sweeps ready to pass directly into checkCamera({ sweeps })! */
  sweeps: { f0: number; f1: number }[];
  totalFrames: number;
};

/** Compiles an episode's shot list + impact kicks into a frame-accurate, checker-ready camera function! */
export function createCameraTimeline(shots: DirectorShot[], kicks: CamKick[] = []): CameraTimelineResult {
  const sorted = [...shots].sort((a, b) => a.startFrame - b.startFrame);
  const cuts: number[] = [];
  const sweeps: { f0: number; f1: number }[] = [];

  for (let i = 0; i < sorted.length; i++) {
    const s = sorted[i];
    if (i > 0) cuts.push(s.startFrame);
    if (s.sweepRange) sweeps.push({ f0: s.startFrame + s.sweepRange[0], f1: s.startFrame + s.sweepRange[1] });
  }
  const totalFrames = sorted.length ? sorted[sorted.length - 1].endFrame : 0;

  const evalFrame = (f: number): CamPose => {
    let cur = sorted[0];
    for (let i = 0; i < sorted.length; i++) {
      if (f >= sorted[i].startFrame) cur = sorted[i];
      else break;
    }
    const df = Math.max(0, f - cur.startFrame);
    const dur = Math.max(1, cur.endFrame - cur.startFrame);
    let cp = cur.eval(df, dur, f);
    if (cur.rumble) cp = addRumble(cp, f, cur.rumble.amp, cur.rumble.roll);
    if (kicks.length) cp = applyKicks(cp, f, kicks);
    return cp;
  };

  return { evalFrame, cuts, sweeps, totalFrames };
}
