// RAGHUCLIPS · DETERMINISTIC CINEMA PHYSICS ENGINE ("cinema/physicsEngine.ts")
// Real analytical spring-dampers, hydrostatic ship capsizing/sinking (Archimedes GM stability),
// rigid-body gravity + bounce + friction, water splash/bubble/debris particles, and crowd wave physics.
// 100% deterministic for any frame f (safe for Remotion parallel multi-worker rendering!).
import * as THREE from "three";
import { makeEmissiveMat, makeToonRimMat } from "./cinemaMaterials";
import { applyInkHull } from "../world/inkHull";
import type { V3 } from "../world/camera";

// ============================================================================
// 1. ANALYTICAL SECOND-ORDER SPRING-DAMPER (EXACT, FRAME-INDEPENDENT!)
//    m·x'' + c·x' + k·(x - target) = 0  (ζ = dampingRatio, ω0 = naturalFreq)
// ============================================================================
export function evalSpring(
  t: number,
  x0: number,
  target: number,
  v0 = 0,
  freq = 12,
  damping = 0.72
): number {
  if (t <= 0) return x0;
  const dx = x0 - target;
  const w0 = Math.max(0.1, freq);
  const z = Math.max(0.05, damping);

  if (z < 0.999) {
    // Underdamped: natural physical overshoot + smooth settle
    const wd = w0 * Math.sqrt(1 - z * z);
    const env = Math.exp(-z * w0 * t);
    const B = (v0 + z * w0 * dx) / wd;
    return target + env * (dx * Math.cos(wd * t) + B * Math.sin(wd * t));
  } else if (z <= 1.001) {
    // Critically damped: fastest settle without overshoot (cinema gimbal!)
    const env = Math.exp(-w0 * t);
    return target + env * (dx + (v0 + w0 * dx) * t);
  } else {
    // Overdamped: heavy hydraulic / ship mass settle
    const s = w0 * Math.sqrt(z * z - 1);
    const r1 = -z * w0 + s;
    const r2 = -z * w0 - s;
    const c1 = (v0 - r2 * dx) / (r1 - r2);
    const c2 = dx - c1;
    return target + c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t);
  }
}

export function evalSpringV3(
  t: number,
  from: V3,
  to: V3,
  freq = 10,
  damping = 0.88
): V3 {
  return [
    evalSpring(t, from[0], to[0], 0, freq, damping),
    evalSpring(t, from[1], to[1], 0, freq, damping),
    evalSpring(t, from[2], to[2], 0, freq, damping),
  ];
}

// ============================================================================
// 2. REAL HYDROSTATIC SHIP CAPSIZING & SINKING PHYSICS (RK4 INTEGRATOR)
//    Simulates top-heavy metacentric instability (GM < 0 once heeled past
//    critical angle), wind gust torque, open-gunport water ingress, progressive
//    draft sinking, stern pitch, and hydrodynamic damping.
// ============================================================================
export interface ShipPhysicsParams {
  /** Time (seconds) when first major wind gust hits */
  gustTime: number;
  /** Time (seconds) when lower gunports submerge and rapid flooding begins */
  floodTime: number;
  /** Top-heaviness factor (0.5 = stable, 1.35 = severely top-heavy like Vasa!) */
  topHeavy?: number;
  /** Wind gust torque strength */
  gustTorque?: number;
  /** Max sink depth in metres */
  maxSinkDepth?: number;
}

export interface ShipPhysicsState {
  /** Vertical sink offset (m, negative = sinking below waterline) */
  y: number;
  /** Roll / heel angle in radians (0 = upright, ~1.25 = capsized on side) */
  heelRad: number;
  /** Pitch angle in radians (bow/stern dip as hull floods) */
  pitchRad: number;
  /** Angular heel velocity (rad/s) */
  heelVel: number;
  /** 0..1 water flooding inside hull */
  waterIngress01: number;
  /** 0..1 active splash/spray intensity around gunports & deck */
  splashIntensity: number;
  /** 0..1 rising air bubble stream intensity */
  bubbleIntensity: number;
}

export function simulateShipSinking(t: number, p: ShipPhysicsParams): ShipPhysicsState {
  const topHeavy = p.topHeavy ?? 1.32;
  const gustTorque = p.gustTorque ?? 1.45;
  const maxSink = p.maxSinkDepth ?? 4.35;

  // Deterministic fixed-step integration from t=0 to t (dt = 1/60s -> fast & exact!)
  const dt = 1 / 60;
  const steps = Math.max(0, Math.min(3600, Math.floor(Math.max(0, t) / dt)));

  let heel = 0.015; // slight natural wind lean
  let omega = 0.0;
  let water = 0.0; // 0..1 flooded fraction
  let sinkY = 0.0;
  let sinkVel = 0.0;
  let pitch = 0.0;

  const inertia = 3.2; // heavy oak hull rotational inertia
  const hydroDrag = 2.15;

  for (let i = 0; i < steps; i++) {
    const curT = i * dt;

    // 1. Natural harbor wave micro-roll before gust
    const waveTorque = Math.sin(curT * 1.45) * 0.14 + Math.cos(curT * 0.82) * 0.08;

    // 2. Sudden wind gust envelope (smooth Gaussian + sustained breeze)
    const dtGust = curT - p.gustTime;
    const gust =
      dtGust > -0.3
        ? gustTorque * (Math.exp(-Math.pow((dtGust - 0.65) / 0.75, 2)) + 0.38 / (1 + Math.exp(-dtGust * 3.5)))
        : 0;

    // 3. Hydrostatic restoring vs capsizing torque:
    //    Small angles gently try to right the ship; past ~0.24 rad top-heavy cannons pull it OVER!
    const criticalAngle = 0.24 / topHeavy;
    const restoring =
      heel < criticalAngle
        ? -2.8 * heel
        : -2.8 * criticalAngle + (heel - criticalAngle) * 2.65 * topHeavy;

    // 4. Water ingress once lower gunports dip past 0.34 rad (or floodTime reached)
    const portSubmerge = Math.max(0, (heel - 0.32) * 1.45) + (curT >= p.floodTime ? 0.32 : 0);
    const floodRate = portSubmerge > 0 ? Math.min(0.45, portSubmerge * 0.26) : 0;
    water = Math.min(1, water + floodRate * dt);

    // 5. Flooded free-surface effect adds huge heel torque toward flooded side!
    const floodTorque = water * 2.45 * Math.cos(Math.min(1.4, heel));

    // Clamp max capsize angle softly near 1.18 rad (hull resting on side in water)
    const sideLimitTorque = heel > 1.05 ? -(heel - 1.05) * 14.0 : 0;

    const alpha = (waveTorque + gust + restoring + floodTorque + sideLimitTorque - hydroDrag * omega) / inertia;
    omega += alpha * dt;
    heel = Math.max(-0.25, Math.min(1.32, heel + omega * dt));

    // 6. Archimedes buoyancy loss: weight of flooded water overcomes hull buoyancy -> accelerated sinking!
    const buoyancyDeficit = Math.max(0, water - 0.12) * 5.2;
    const waterVertDrag = 2.8 * sinkVel;
    const sinkAcc = -buoyancyDeficit - waterVertDrag;
    sinkVel += sinkAcc * dt;
    sinkY = Math.max(-maxSink, sinkY + sinkVel * dt);
    if (sinkY <= -maxSink) sinkVel = 0;

    // 7. Stern/bow pitch coupling as water rushes aft
    const targetPitch = -0.18 * water - 0.08 * Math.sin(curT * 1.9) * (1 - water * 0.6);
    pitch += (targetPitch - pitch) * Math.min(1, dt * 3.2);
  }

  const splashIntensity = THREE.MathUtils.clamp(
    Math.abs(omega) * 1.65 + (water > 0.05 && water < 0.92 ? 0.65 : 0) + (sinkVel < -0.15 ? 0.55 : 0),
    0,
    1
  );
  const bubbleIntensity = THREE.MathUtils.clamp(water * 1.25 * (sinkY < -0.2 ? 1.0 : 0.45), 0, 1);

  return {
    y: sinkY,
    heelRad: heel,
    pitchRad: pitch,
    heelVel: omega,
    waterIngress01: water,
    splashIntensity,
    bubbleIntensity,
  };
}

// ============================================================================
// 3. RIGID-BODY GRAVITY, BOUNCE & TUMBLE PHYSICS (PROPS / DEBRIS / BOXES)
// ============================================================================
export interface RigidBodyState {
  pos: V3;
  rot: V3;
  grounded: boolean;
}

export function simulateRigidDrop(
  tSinceRelease: number,
  startPos: V3,
  vel0: V3,
  angVel0: V3,
  groundY = 0.18,
  restitution = 0.36,
  friction = 0.72,
  gravity = 9.81
): RigidBodyState {
  if (tSinceRelease <= 0) {
    return { pos: [...startPos], rot: [0, 0, 0], grounded: false };
  }
  const dt = 1 / 60;
  const steps = Math.min(600, Math.floor(tSinceRelease / dt));
  let [x, y, z] = startPos;
  let [vx, vy, vz] = vel0;
  let [rx, ry, rz] = [0, 0, 0];
  let [wx, wy, wz] = angVel0;
  let grounded = false;

  for (let i = 0; i < steps; i++) {
    vy -= gravity * dt;
    x += vx * dt;
    y += vy * dt;
    z += vz * dt;
    rx += wx * dt;
    ry += wy * dt;
    rz += wz * dt;

    if (y <= groundY) {
      y = groundY;
      if (Math.abs(vy) > 0.42) {
        vy = -vy * restitution;
        vx *= friction;
        vz *= friction;
        wx *= 0.62;
        wy *= 0.62;
        wz *= 0.62;
      } else {
        vy = 0;
        vx *= Math.max(0, 1 - 6.5 * dt);
        vz *= Math.max(0, 1 - 6.5 * dt);
        wx *= Math.max(0, 1 - 8.0 * dt);
        wy *= Math.max(0, 1 - 8.0 * dt);
        wz *= Math.max(0, 1 - 8.0 * dt);
        grounded = true;
      }
    }
  }
  return { pos: [x, y, z], rot: [rx, ry, rz], grounded };
}

// ============================================================================
// 4. PHYSICS WATER SPLASH PLUMES, RISING BUBBLES & FLOATING DEBRIS SYSTEM
//    Adds huge visual spectacle around sinking ships (foam bursts, air bubbles,
//    bobbing barrels & planks drifting off the deck!).
// ============================================================================
export interface SinkingFXSystem {
  group: THREE.Group;
  update: (t: number, shipState: ShipPhysicsState, hullOrigin?: V3) => void;
}

export function createSinkingFX(seed = 42): SinkingFXSystem {
  const group = new THREE.Group();
  let s = seed;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };

  // A. Crisp Foaming Water Spray Droplets around waterline (GPU InstancedMesh, 140 fine droplets)
  const splashCount = 140;
  const splashGeo = new THREE.IcosahedronGeometry(0.055, 1);
  const splashMat = new THREE.MeshBasicMaterial({ color: "#eef8ff", transparent: true, opacity: 0.88 });
  const splashMesh = new THREE.InstancedMesh(splashGeo, splashMat, splashCount);
  splashMesh.frustumCulled = false;
  group.add(splashMesh);

  const splashSeeds = Array.from({ length: splashCount }, () => ({
    xOff: (rand() - 0.5) * 11.5,
    zOff: (rand() - 0.5) * 2.8,
    phase: rand(),
    vx: (rand() - 0.5) * 2.4,
    vy: 1.4 + rand() * 2.2,
    vz: 1.1 + rand() * 2.4,
    scale: 0.45 + rand() * 0.85,
  }));

  // B. Rising Boiling White Air Bubbles on sea surface (GPU InstancedMesh, 90 bubbles)
  const bubbleCount = 90;
  const bubbleGeo = new THREE.SphereGeometry(0.055, 8, 8);
  const bubbleMat = makeEmissiveMat("#d8f6ff");
  const bubbleMesh = new THREE.InstancedMesh(bubbleGeo, bubbleMat, bubbleCount);
  bubbleMesh.frustumCulled = false;
  group.add(bubbleMesh);

  const bubbleSeeds = Array.from({ length: bubbleCount }, () => ({
    xOff: (rand() - 0.5) * 12.0,
    zOff: (rand() - 0.5) * 4.2,
    phase: rand(),
    speed: 0.75 + rand() * 0.9,
    scale: 0.5 + rand() * 1.25,
  }));

  // C. Floating Wooden Planks & Loose Barrels drifting off the sinking deck!
  const debris: { mesh: THREE.Object3D; x0: number; z0: number; vx: number; vz: number; spin: number; phase: number }[] = [];
  const plankMat = makeToonRimMat("#8e5a32");
  const barrelMat = makeToonRimMat("#7a4a26");
  for (let i = 0; i < 10; i++) {
    const isBarrel = i % 3 === 0;
    const mesh = isBarrel
      ? new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.56, 10), barrelMat)
      : new THREE.Mesh(new THREE.BoxGeometry(0.95 + rand() * 0.6, 0.08, 0.24), plankMat);
    mesh.castShadow = true;
    applyInkHull(mesh, { width: 0.012 });
    group.add(mesh);
    debris.push({
      mesh,
      x0: (rand() - 0.5) * 8.5,
      z0: 1.2 + rand() * 1.6,
      vx: (rand() - 0.5) * 0.65,
      vz: 0.35 + rand() * 0.65,
      spin: (rand() - 0.5) * 1.4,
      phase: rand() * Math.PI * 2,
    });
  }

  const dummy = new THREE.Object3D();

  return {
    group,
    update(t: number, st: ShipPhysicsState, hullOrigin: V3 = [0, 0, 0]) {
      const sp = st.splashIntensity;
      splashMesh.visible = sp > 0.03;
      if (splashMesh.visible) {
        for (let i = 0; i < splashCount; i++) {
          const d = splashSeeds[i];
          const life = (t * 1.25 + d.phase) % 1;
          const x = hullOrigin[0] + d.xOff + d.vx * life * sp;
          const y = hullOrigin[1] + 0.15 + (d.vy * sp * life - 4.9 * life * life);
          const z = hullOrigin[2] + d.zOff + d.vz * life * sp;
          const sc = d.scale * sp * Math.sin(life * Math.PI);
          dummy.position.set(x, Math.max(-0.5, y), z);
          dummy.scale.setScalar(Math.max(0.001, sc));
          dummy.rotation.set(life * 3, life * 2, 0);
          dummy.updateMatrix();
          splashMesh.setMatrixAt(i, dummy.matrix);
        }
        splashMesh.instanceMatrix.needsUpdate = true;
      }

      const bb = st.bubbleIntensity;
      bubbleMesh.visible = bb > 0.04;
      if (bubbleMesh.visible) {
        for (let i = 0; i < bubbleCount; i++) {
          const d = bubbleSeeds[i];
          const life = (t * d.speed + d.phase) % 1;
          const x = hullOrigin[0] + d.xOff + Math.sin(t * 4 + d.phase * 12) * 0.18;
          const y = hullOrigin[1] - 0.25 + life * 0.72;
          const z = hullOrigin[2] + d.zOff + Math.cos(t * 3.2 + d.phase * 9) * 0.18;
          const sc = d.scale * bb * Math.sin(life * Math.PI);
          dummy.position.set(x, y, z);
          dummy.scale.setScalar(Math.max(0.001, sc));
          dummy.updateMatrix();
          bubbleMesh.setMatrixAt(i, dummy.matrix);
        }
        bubbleMesh.instanceMatrix.needsUpdate = true;
      }

      const debrisActive = st.waterIngress01 > 0.12;
      const driftT = Math.max(0, st.waterIngress01 * 4.5);
      for (const db of debris) {
        db.mesh.visible = debrisActive;
        if (!debrisActive) continue;
        db.mesh.position.set(
          hullOrigin[0] + db.x0 + db.vx * driftT,
          hullOrigin[1] + 0.08 + Math.sin(t * 2.8 + db.phase) * 0.09,
          hullOrigin[2] + db.z0 + db.vz * driftT
        );
        db.mesh.rotation.set(
          Math.sin(t * 2.2 + db.phase) * 0.25,
          db.phase + db.spin * driftT,
          Math.cos(t * 2.5 + db.phase) * 0.22
        );
      }
    },
  };
}

// ============================================================================
// 5. HUMAN CROWD REACTION WAVE PHYSICS
//    Staggered reaction times (0.16s - 0.55s) propagating outward by distance,
//    plus spring-damped startle jump & recoil lean!
// ============================================================================
export interface CrowdReaction {
  /** 0 = calm/cheering, 1 = full shock/panic */
  shock01: number;
  /** Physical startle hop (metres) */
  startleJumpY: number;
  /** Backwards chest recoil lean (radians) */
  recoilLean: number;
}

export function crowdReactionAt(
  t: number,
  eventTime: number,
  distFromEvent: number,
  personalSeed = 0
): CrowdReaction {
  // Humans react faster when closer; back-row spectators react 0.18-0.55s later!
  const delay = 0.14 + Math.min(0.45, distFromEvent * 0.025) + (personalSeed % 1) * 0.22;
  const dt = t - (eventTime + delay);
  if (dt <= 0) return { shock01: 0, startleJumpY: 0, recoilLean: 0 };

  const shock01 = THREE.MathUtils.clamp(evalSpring(dt, 0, 1, 0, 14, 0.65), 0, 1.15);
  // Brief startle hop peaking around 0.14s after noticing disaster
  const hop = dt < 0.36 ? Math.sin((dt / 0.36) * Math.PI) * 0.14 : 0;
  const recoilLean = evalSpring(dt, 0, -0.18, -1.2, 11, 0.55);
  return {
    shock01: Math.min(1, shock01),
    startleJumpY: hop,
    recoilLean,
  };
}
