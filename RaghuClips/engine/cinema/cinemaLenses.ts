// RAGHUCLIPS · DISCIPLINED CINEMA PRIME LENS KIT ("cinema/cinemaLenses.ts")
// Solves "unnecessary zooming in & out" FOREVER!
// Real cinema shoots with LOCKED prime focal lengths (35mm, 50mm, 65mm, 85mm)
// and moves the camera PHYSICALLY (dolly / crane / steadicam / orbit) at comfortable distances
// with clean depth separation and zero fish-eye distortion or amateur zoom-pumping!
import { CamPose, V3, clamp, lerp } from "../world/camera";
import { evalSpring } from "./physicsEngine";

export type CinemaPrimeId = "35mm" | "50mm" | "65mm" | "85mm";

export interface CinemaPrimeSpec {
  id: CinemaPrimeId;
  focalMm: number;
  /** Vertical FOV in degrees for 9:16 portrait cinema framing (36mm sensor height equivalent) */
  fovDeg: number;
  /** Recommended minimum & comfortable subject distance (m) for full/medium framing */
  minDistM: number;
  sweetDistM: number;
  role: string;
}

/**
 * Real ARRI / RED Cinema Prime Lens Kit tuned for 9:16 Vertical Shorts:
 * - 35mm Wide Prime (38°): Sweeping harbor vistas, sinking ships + watching crowds, full rooms
 * - 50mm Standard Prime (27°): Natural human eye, zero distortion, hero two-shots & dialogue
 * - 65mm Portrait Prime (21°): Crisp dramatic medium close-ups, subtle background compression
 * - 85mm Telephoto Prime (16.5°): Rare intense reaction beat (eyes / twist realization)
 */
export const CINEMA_PRIMES: Record<CinemaPrimeId, CinemaPrimeSpec> = {
  "35mm": {
    id: "35mm",
    focalMm: 35,
    fovDeg: 38.0,
    minDistM: 4.5,
    sweetDistM: 8.5,
    role: "Establishing, sinking ship + watching crowd, wide spatial storytelling",
  },
  "50mm": {
    id: "50mm",
    focalMm: 50,
    fovDeg: 27.0,
    minDistM: 4.2,
    sweetDistM: 6.2,
    role: "Natural human-eye perspective, hero acting, two-shots, zero distortion",
  },
  "65mm": {
    id: "65mm",
    focalMm: 65,
    fovDeg: 21.0,
    minDistM: 4.0,
    sweetDistM: 5.4,
    role: "Portrait cinema close-up, crisp facial focus & rich background separation",
  },
  "85mm": {
    id: "85mm",
    focalMm: 85,
    fovDeg: 16.5,
    minDistM: 4.6,
    sweetDistM: 6.0,
    role: "Tight emotional twist reaction with deep telephoto compression",
  },
};

/**
 * Computes exact physical camera distance so a subject of height `subjectHeightM`
 * fills `fillFraction` (default 0.56 = generous headroom + legs/torso!) on the locked prime lens.
 */
export function primeDistanceForHeight(
  lens: CinemaPrimeId,
  subjectHeightM = 1.85,
  fillFraction = 0.56
): number {
  const fovRad = (CINEMA_PRIMES[lens].fovDeg * Math.PI) / 180;
  const visibleHeight = subjectHeightM / clamp(fillFraction, 0.25, 0.85);
  return visibleHeight / (2 * Math.tan(fovRad / 2));
}

/**
 * Locked-Prime Physical Dolly Move:
 * Uses real mass-spring-damped physical dolly motion while keeping the prime lens
 * strictly LOCKED (zero amateur zooming in/out!).
 */
export function primeDolly(
  lens: CinemaPrimeId,
  fromPos: V3,
  toPos: V3,
  fromLook: V3,
  toLook: V3,
  df: number,
  dur: number,
  rollStart = 0,
  rollEnd = 0
): CamPose {
  const u = clamp(df / Math.max(1, dur), 0, 1);
  // Smooth S-curve physical rail inertia (ease in + ease out, never robotic!)
  const s = u * u * (3 - 2 * u);
  return {
    pos: [lerp(fromPos[0], toPos[0], s), lerp(fromPos[1], toPos[1], s), lerp(fromPos[2], toPos[2], s)],
    look: [lerp(fromLook[0], toLook[0], s), lerp(fromLook[1], toLook[1], s), lerp(fromLook[2], toLook[2], s)],
    fov: CINEMA_PRIMES[lens].fovDeg, // STRICTLY LOCKED PRIME!
    roll: lerp(rollStart, rollEnd, s),
  };
}

/**
 * Locked-Prime Arc / Orbit Move:
 * Glides smoothly around a hero or sinking ship on a real cinema track at locked 35mm/50mm/65mm prime!
 */
export function primeOrbit(
  lens: CinemaPrimeId,
  center: V3,
  radius: number,
  azStartDeg: number,
  azEndDeg: number,
  camYStart: number,
  camYEnd: number,
  df: number,
  dur: number,
  rollDeg = 0
): CamPose {
  const u = clamp(df / Math.max(1, dur), 0, 1);
  const s = u * u * (3 - 2 * u);
  const az = ((lerp(azStartDeg, azEndDeg, s)) * Math.PI) / 180;
  const y = lerp(camYStart, camYEnd, s);
  return {
    pos: [center[0] + Math.sin(az) * radius, y, center[2] + Math.cos(az) * radius],
    look: [center[0], center[1], center[2]],
    fov: CINEMA_PRIMES[lens].fovDeg, // STRICTLY LOCKED PRIME!
    roll: rollDeg,
  };
}

/**
 * Locked-Prime Spring-Damped Steadicam Arrival:
 * Glides smoothly from startPos to restPos with physical gimbal inertia and ZERO zoom pumping!
 */
export function primeSteadicam(
  lens: CinemaPrimeId,
  startPos: V3,
  restPos: V3,
  lookAt: V3,
  df: number,
  fps = 30,
  stiffness = 3.2,
  rollDeg = 0
): CamPose {
  const t = Math.max(0, df) / fps;
  // Critically damped gimbal arrival + gentle 1.5cm breathing float so shot stays alive
  const breathY = Math.sin(t * 1.4) * 0.018;
  const breathX = Math.cos(t * 0.9) * 0.015;
  return {
    pos: [
      evalSpring(t, startPos[0], restPos[0], 0, stiffness, 0.98) + breathX,
      evalSpring(t, startPos[1], restPos[1], 0, stiffness, 0.98) + breathY,
      evalSpring(t, startPos[2], restPos[2], 0, stiffness, 0.98),
    ],
    look: [lookAt[0], lookAt[1], lookAt[2]],
    fov: CINEMA_PRIMES[lens].fovDeg,
    roll: rollDeg + Math.sin(t * 1.1) * 0.25,
  };
}

/**
 * Anti-Zoom-Pumping Validator:
 * Audits any camera function across a sequence and verifies:
 * 1. Every frame stays within the disciplined 35mm-85mm cinema prime band (15°..44° vertical FOV)
 * 2. Within any continuous shot (between declared cuts), FOV never yo-yos/pumps > maxFovDriftDeg!
 */
export function auditLensDiscipline(
  frames: number,
  getFov: (f: number) => number,
  cuts: number[] = [],
  opts?: { minFov?: number; maxFov?: number; maxShotFovDrift?: number }
): { pass: boolean; maxShotDrift: number; minFovSeen: number; maxFovSeen: number; summary: string } {
  const minAllowed = opts?.minFov ?? 15.5;
  const maxAllowed = opts?.maxFov ?? 44.0;
  const maxDriftAllowed = opts?.maxShotFovDrift ?? 2.5;

  const cutSet = new Set(cuts);
  let shotMin = Infinity;
  let shotMax = -Infinity;
  let worstDrift = 0;
  let minFovSeen = Infinity;
  let maxFovSeen = -Infinity;

  for (let f = 0; f <= frames; f++) {
    const fov = getFov(f);
    minFovSeen = Math.min(minFovSeen, fov);
    maxFovSeen = Math.max(maxFovSeen, fov);
    if (cutSet.has(f) || f === 0) {
      shotMin = fov;
      shotMax = fov;
    } else {
      shotMin = Math.min(shotMin, fov);
      shotMax = Math.max(shotMax, fov);
      worstDrift = Math.max(worstDrift, shotMax - shotMin);
    }
  }

  const inPrimeBand = minFovSeen >= minAllowed - 0.01 && maxFovSeen <= maxAllowed + 0.01;
  const noZoomPump = worstDrift <= maxDriftAllowed + 0.01;
  const pass = inPrimeBand && noZoomPump;
  const summary = `PRIME LENS DISCIPLINE: FOV ${minFovSeen.toFixed(1)}°-${maxFovSeen.toFixed(1)}° (35mm-85mm band ${minAllowed}°-${maxAllowed}°) · max intra-shot zoom drift ${worstDrift.toFixed(2)}° (≤ ${maxDriftAllowed}°) -> ${pass ? "PASS" : "FAIL"}`;

  return { pass, maxShotDrift: worstDrift, minFovSeen, maxFovSeen, summary };
}
