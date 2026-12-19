// RAGHUCLIPS · ENGINE/CINEMA · BLENDER-LEVEL CHARACTER CHOREOGRAPHY, PATH MOTION & SECONDARY PHYSICS
// Enables smooth Catmull-Rom walking/running paths with exact distance-coupled stride (ZERO foot-slide!),
// automatic character-to-character eye contact / head tracking, and spring follow-through physics.
import * as THREE from "three";
import { RigPose, V3 } from "../rig/skeletonNodes";

const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

export type PathMotionOpts = {
  strideLength?: number;   // meters per full 2-step cycle (default 1.35m for walk, 2.2m for run)
  groundY?: (x: number, z: number) => number;
  lookAt?: V3;             // optional world point the character keeps looking at while moving!
  bankStrength?: number;
};

/** Walk smoothly along any 3D Catmull-Rom spline with automatic facing angle & ZERO foot-slide! */
export function walkAlongPath(
  waypoints: V3[],
  t: number,
  duration: number,
  opts: PathMotionOpts = {}
): RigPose {
  const curve = new THREE.CatmullRomCurve3(waypoints.map((p) => new THREE.Vector3(...p)));
  const totalLen = Math.max(0.01, curve.getLength());
  const u = clamp(duration > 0 ? t / duration : 0, 0, 1);
  // Smooth ease-in / ease-out at start & stop of journey
  const s = u * u * (3 - 2 * u);
  const pt = curve.getPointAt(s);
  const tan = curve.getTangentAt(s);
  const gy = opts.groundY ? opts.groundY(pt.x, pt.z) : pt.y;
  const turn = Math.atan2(tan.x, tan.z);

  const strideLen = opts.strideLength ?? 1.35;
  const distTraveled = s * totalLen;
  const moving = u > 0.01 && u < 0.99;
  const walkPhase = moving ? (distTraveled / strideLen) % 1 : undefined;

  let headYaw = 0;
  let headPitch = 0;
  if (opts.lookAt) {
    const lt = lookAtTarget([pt.x, gy, pt.z], turn, opts.lookAt);
    headYaw = lt.headYaw;
    headPitch = lt.headPitch;
  }

  return {
    pos: [pt.x, gy, pt.z],
    turn,
    leanX: moving ? 0.08 : 0.0,
    leanZ: 0,
    headYaw,
    headPitch,
    walkPhase,
    breathe: t,
  };
}

/** Sprint dramatically along a Catmull-Rom path (forward lean, rapid stride, dynamic arms!) */
export function runAlongPath(
  waypoints: V3[],
  t: number,
  duration: number,
  opts: PathMotionOpts = {}
): RigPose {
  const base = walkAlongPath(waypoints, t, duration, {
    ...opts,
    strideLength: opts.strideLength ?? 2.15,
  });
  const moving = base.walkPhase !== undefined;
  const ph = (base.walkPhase ?? 0) * Math.PI * 2;
  return {
    ...base,
    leanX: moving ? 0.22 : 0.02,
    armL: moving
      ? { target: [-0.28, -0.14 + Math.sin(ph) * 0.16, 0.22 + Math.cos(ph) * 0.18], pole: [-0.6, -0.2, -0.4] }
      : undefined,
    armR: moving
      ? { target: [0.28, -0.14 - Math.sin(ph) * 0.16, 0.22 - Math.cos(ph) * 0.18], pole: [0.6, -0.2, -0.4] }
      : undefined,
  };
}

/** Computes clamped natural headYaw & headPitch so a character looks cleanly at any world target! */
export function lookAtTarget(
  charPos: V3,
  charTurn: number,
  targetPos: V3,
  eyeHeight = 1.52
): { headYaw: number; headPitch: number } {
  const dx = targetPos[0] - charPos[0];
  const dy = targetPos[1] - (charPos[1] + eyeHeight);
  const dz = targetPos[2] - charPos[2];
  const worldYaw = Math.atan2(dx, dz);
  let relYaw = worldYaw - charTurn;
  while (relYaw > Math.PI) relYaw -= Math.PI * 2;
  while (relYaw < -Math.PI) relYaw += Math.PI * 2;
  const horiz = Math.max(0.01, Math.hypot(dx, dz));
  const pitch = Math.atan2(dy, horiz);
  return {
    headYaw: clamp(relYaw, -0.68, 0.68),
    headPitch: clamp(-pitch, -0.38, 0.38),
  };
}

/** Second-order damped spring solver (Blender-style follow-through / secondary motion for props & capes!) */
export function springDamp(
  current: number,
  target: number,
  velocity: number,
  stiffness = 120,
  damping = 14,
  dt = 1 / 30
): { value: number; velocity: number } {
  const force = (target - current) * stiffness - velocity * damping;
  const nextVel = velocity + force * dt;
  return { value: current + nextVel * dt, velocity: nextVel };
}
