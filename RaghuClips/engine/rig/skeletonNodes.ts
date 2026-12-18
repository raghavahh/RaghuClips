// RAGHUCLIPS · ENGINE/RIG · LAYER 1: PURE THREE.JS CONNECTED SKELETON NODE GRAPH
// Every joint is a real connected THREE.Group node in a clean parent->child hierarchy:
//   root -> pelvis -> spine -> chest -> [neck -> head -> (faceMount, hairMount, hatMount),
//                                        shoulderL -> elbowL -> wristL -> handL,
//                                        shoulderR -> elbowR -> wristR -> handR]
//                  -> hipL -> kneeL -> ankleL -> footL
//                  -> hipR -> kneeR -> ankleR -> footR
// Analytic 2-bone IK (solveIK2) drives elbows & knees with zero bone stretching or sliding feet.
import * as THREE from "three";

export type V3 = [number, number, number];

export type RigDims = {
  height: number;       // Total standing height in metres (default 1.85)
  hipY: number;         // Pelvis height above ground (y=0)
  torsoLen: number;     // Pelvis -> chest
  neckLen: number;      // Chest -> head base
  headR: number;        // Head horizontal radius
  shoulderW: number;    // Half-distance between shoulders
  hipW: number;         // Half-distance between hips
  upperArm: number;
  foreArm: number;
  thigh: number;
  shin: number;
  footH: number;
};

export const DEFAULT_DIMS: RigDims = {
  height: 1.85,
  hipY: 0.74,
  torsoLen: 0.56,
  neckLen: 0.11,
  headR: 0.215,
  shoulderW: 0.23,
  hipW: 0.115,
  upperArm: 0.29,
  foreArm: 0.27,
  thigh: 0.34,
  shin: 0.33,
  footH: 0.07,
};

export type SkeletonNodes = {
  root: THREE.Group;
  pelvis: THREE.Group;
  spine: THREE.Group;
  chest: THREE.Group;
  neck: THREE.Group;
  head: THREE.Group;
  faceMount: THREE.Group;
  hairMount: THREE.Group;
  hatMount: THREE.Group;
  capeMount: THREE.Group;
  shoulderL: THREE.Group;
  elbowL: THREE.Group;
  wristL: THREE.Group;
  handL: THREE.Group;
  shoulderR: THREE.Group;
  elbowR: THREE.Group;
  wristR: THREE.Group;
  handR: THREE.Group;
  hipL: THREE.Group;
  kneeL: THREE.Group;
  ankleL: THREE.Group;
  footL: THREE.Group;
  hipR: THREE.Group;
  kneeR: THREE.Group;
  ankleR: THREE.Group;
  footR: THREE.Group;
  debugGroup: THREE.Group;
};

export type RigPose = {
  pos?: V3;
  turn?: number;          // Y rotation rad (0 = +Z toward camera)
  leanX?: number;         // forward/back torso pitch (rad)
  leanZ?: number;         // side tilt (rad)
  headYaw?: number;       // left/right head turn (rad)
  headPitch?: number;     // up/down head nod (rad)
  headRoll?: number;      // tilt (rad)
  armL?: { target: V3; pole?: V3; wristRoll?: number };
  armR?: { target: V3; pole?: V3; wristRoll?: number };
  footL?: { target: V3; pole?: V3 };
  footR?: { target: V3; pole?: V3 };
  walkPhase?: number;     // >0 runs procedural planted walk cycle
  breathe?: number;       // time in seconds for living chest breath
  capeSwing?: number;     // rad swing for trailing cape node
};

/** Analytic 2-bone IK solver in parent local space (law of cosines, capped at 98.5% full reach). */
export function solveIK2(
  origin: THREE.Vector3,
  target: THREE.Vector3,
  L1: number,
  L2: number,
  pole: THREE.Vector3
): { joint: THREE.Vector3; end: THREE.Vector3 } {
  const diff = target.clone().sub(origin);
  let dist = diff.length();
  const dir = dist > 1e-5 ? diff.clone().divideScalar(dist) : new THREE.Vector3(0, -1, 0);
  const minD = Math.abs(L1 - L2) + 0.015;
  const maxD = (L1 + L2) * 0.985;
  dist = Math.max(minD, Math.min(maxD, dist));
  const end = origin.clone().addScaledVector(dir, dist);

  const cosA = THREE.MathUtils.clamp((L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist), -1, 1);
  const along = L1 * cosA;
  const perpLen = L1 * Math.sqrt(Math.max(0, 1 - cosA * cosA));

  const bendDir = pole.clone().addScaledVector(dir, -pole.dot(dir));
  if (bendDir.lengthSq() < 1e-7) bendDir.set(0, 0, 1);
  bendDir.normalize();

  const joint = origin.clone().addScaledVector(dir, along).addScaledVector(bendDir, perpLen);
  return { joint, end };
}

const DOWN = new THREE.Vector3(0, -1, 0);

/** Orients a bone node whose local mesh extends along -Y so that -Y points along `dir`. */
export function aimBoneDown(node: THREE.Object3D, dir: THREE.Vector3) {
  const n = dir.lengthSq() > 1e-8 ? dir.clone().normalize() : DOWN;
  node.quaternion.setFromUnitVectors(DOWN, n);
}

/** Builds the connected Three.js Object3D skeleton node hierarchy (Layer 1). */
export function buildSkeletonNodes(d: RigDims): SkeletonNodes {
  const mk = (name: string, x = 0, y = 0, z = 0) => {
    const g = new THREE.Group();
    g.name = name;
    g.position.set(x, y, z);
    return g;
  };

  const root = mk("rig_root");
  const pelvis = mk("pelvis", 0, d.hipY, 0);
  const spine = mk("spine", 0, d.torsoLen * 0.35, 0);
  const chest = mk("chest", 0, d.torsoLen * 0.65, 0);
  const neck = mk("neck", 0, 0.02, 0);
  const head = mk("head", 0, d.neckLen + d.headR * 0.85, 0);
  const faceMount = mk("faceMount", 0, 0, d.headR * 0.82);
  const hairMount = mk("hairMount", 0, 0, 0);
  const hatMount = mk("hatMount", 0, d.headR * 0.72, 0);
  const capeMount = mk("capeMount", 0, -0.02, -0.11);

  const shoulderL = mk("shoulderL", -d.shoulderW, -0.04, 0);
  const elbowL = mk("elbowL", 0, -d.upperArm, 0);
  const wristL = mk("wristL", 0, -d.foreArm, 0);
  const handL = mk("handL", 0, -0.04, 0);

  const shoulderR = mk("shoulderR", d.shoulderW, -0.04, 0);
  const elbowR = mk("elbowR", 0, -d.upperArm, 0);
  const wristR = mk("wristR", 0, -d.foreArm, 0);
  const handR = mk("handR", 0, -0.04, 0);

  const hipL = mk("hipL", -d.hipW, -0.02, 0);
  const kneeL = mk("kneeL", 0, -d.thigh, 0);
  const ankleL = mk("ankleL", 0, -d.shin, 0);
  const footL = mk("footL", 0, -d.footH * 0.5, 0.04);

  const hipR = mk("hipR", d.hipW, -0.02, 0);
  const kneeR = mk("kneeR", 0, -d.thigh, 0);
  const ankleR = mk("ankleR", 0, -d.shin, 0);
  const footR = mk("footR", 0, -d.footH * 0.5, 0.04);

  // Wire parent -> child node graph!
  root.add(pelvis);
  pelvis.add(spine, hipL, hipR);
  spine.add(chest);
  chest.add(neck, shoulderL, shoulderR, capeMount);
  neck.add(head);
  head.add(faceMount, hairMount, hatMount);

  shoulderL.add(elbowL); elbowL.add(wristL); wristL.add(handL);
  shoulderR.add(elbowR); elbowR.add(wristR); wristR.add(handR);

  hipL.add(kneeL); kneeL.add(ankleL); ankleL.add(footL);
  hipR.add(kneeR); kneeR.add(ankleR); ankleR.add(footR);

  // Optional X-Ray Node Visualizer (proves every node & joint link is connected in 3D!)
  const debugGroup = mk("debugNodes");
  debugGroup.visible = false;
  const nodeMat = new THREE.MeshBasicMaterial({ color: "#00f0ff", depthTest: false });
  const boneMat = new THREE.MeshBasicMaterial({ color: "#ffdf40", depthTest: false });
  const jointNodes = [pelvis, spine, chest, neck, head, shoulderL, elbowL, wristL, shoulderR, elbowR, wristR, hipL, kneeL, ankleL, hipR, kneeR, ankleR];
  for (const jn of jointNodes) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), nodeMat);
    dot.userData.noInk = true;
    dot.userData.isDebug = true;
    dot.renderOrder = 999;
    jn.add(dot);
    dot.visible = false;
  }
  // Connect bone sticks along -Y for limbs
  const boneSpans: [THREE.Group, number][] = [
    [shoulderL, d.upperArm], [elbowL, d.foreArm],
    [shoulderR, d.upperArm], [elbowR, d.foreArm],
    [hipL, d.thigh], [kneeL, d.shin],
    [hipR, d.thigh], [kneeR, d.shin],
  ];
  for (const [bn, len] of boneSpans) {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, len, 6), boneMat);
    stick.position.set(0, -len * 0.5, 0);
    stick.userData.noInk = true;
    stick.userData.isDebug = true;
    stick.renderOrder = 998;
    stick.visible = false;
    bn.add(stick);
  }
  root.add(debugGroup);

  return {
    root, pelvis, spine, chest, neck, head, faceMount, hairMount, hatMount, capeMount,
    shoulderL, elbowL, wristL, handL, shoulderR, elbowR, wristR, handR,
    hipL, kneeL, ankleL, footL, hipR, kneeR, ankleR, footR, debugGroup,
  };
}

/** Toggles visual node/bone X-Ray overlay on all connected joints */
export function setSkeletonDebugVisible(nodes: SkeletonNodes, visible: boolean) {
  nodes.root.traverse((obj) => {
    if (obj.userData.isDebug) obj.visible = visible;
  });
}

/** Updates every connected Three.js node using analytic 2-bone IK (arms & legs) + spine/head/breath motion. */
export function updateSkeletonPose(nodes: SkeletonNodes, d: RigDims, pose: RigPose) {
  if (pose.pos) nodes.root.position.set(...pose.pos);
  nodes.root.rotation.set(0, pose.turn ?? 0, 0);

  const breath = pose.breathe !== undefined ? Math.sin(pose.breathe * 2.2) * 0.012 : 0;
  const wp = pose.walkPhase ?? 0;
  const walkBob = wp > 0 ? Math.abs(Math.sin(wp * Math.PI * 2)) * 0.035 : 0;

  nodes.pelvis.position.set(0, d.hipY - walkBob, 0);
  nodes.pelvis.rotation.set(0, wp > 0 ? Math.sin(wp * Math.PI * 2) * 0.08 : 0, 0);

  const lx = pose.leanX ?? 0;
  const lz = pose.leanZ ?? 0;
  nodes.spine.rotation.set(lx * 0.45, 0, lz * 0.45);
  nodes.chest.position.set(0, d.torsoLen * 0.65 + breath, 0);
  nodes.chest.rotation.set(lx * 0.55, 0, lz * 0.55);

  nodes.head.rotation.set(pose.headPitch ?? 0, pose.headYaw ?? 0, pose.headRoll ?? 0);
  nodes.capeMount.rotation.set(0.14 + Math.abs(lx) * 0.3, 0, pose.capeSwing ?? Math.sin((pose.breathe ?? 0) * 1.6) * 0.04);

  // ---- TWO-BONE IK ARMS (evaluated in chest local space!) ----
  const solveArm = (
    shNode: THREE.Group,
    elNode: THREE.Group,
    wrNode: THREE.Group,
    side: -1 | 1,
    cfg?: { target: V3; pole?: V3; wristRoll?: number }
  ) => {
    const shOrigin = shNode.position.clone();
    const swing = wp > 0 ? Math.sin(wp * Math.PI * 2 + (side === 1 ? 0 : Math.PI)) * 0.22 : 0;
    const defTarget = new THREE.Vector3(
      shOrigin.x + side * 0.08,
      shOrigin.y - (d.upperArm + d.foreArm) * 0.88,
      0.06 + swing
    );
    const tgt = cfg ? new THREE.Vector3(...cfg.target) : defTarget;
    const pole = cfg?.pole ? new THREE.Vector3(...cfg.pole) : new THREE.Vector3(side * 0.5, -0.1, -0.8);
    const { joint, end } = solveIK2(shOrigin, tgt, d.upperArm, d.foreArm, pole);

    const upperDir = joint.clone().sub(shOrigin);
    aimBoneDown(shNode, upperDir);
    elNode.position.set(0, -d.upperArm, 0);

    // Transform forearm world-in-chest direction into elbow's local space!
    const foreWorldDir = end.clone().sub(joint);
    const invShQ = shNode.quaternion.clone().invert();
    const foreLocalDir = foreWorldDir.clone().applyQuaternion(invShQ);
    aimBoneDown(elNode, foreLocalDir);
    wrNode.position.set(0, -d.foreArm, 0);
    wrNode.rotation.set(0, cfg?.wristRoll ?? 0, 0);
  };

  solveArm(nodes.shoulderL, nodes.elbowL, nodes.wristL, -1, pose.armL);
  solveArm(nodes.shoulderR, nodes.elbowR, nodes.wristR, 1, pose.armR);

  // ---- TWO-BONE IK PLANTED LEGS (evaluated in pelvis local space!) ----
  const solveLeg = (
    hNode: THREE.Group,
    kNode: THREE.Group,
    aNode: THREE.Group,
    side: -1 | 1,
    cfg?: { target: V3; pole?: V3 }
  ) => {
    const hOrigin = hNode.position.clone();
    const stride = wp > 0 ? Math.sin(wp * Math.PI * 2 + (side === 1 ? Math.PI : 0)) * 0.24 : 0;
    const lift = wp > 0 ? Math.max(0, Math.cos(wp * Math.PI * 2 + (side === 1 ? Math.PI : 0))) * 0.10 : 0;
    const groundY = -(d.hipY - walkBob) + d.footH;
    const defTarget = new THREE.Vector3(hOrigin.x + side * 0.025, groundY + lift, stride);
    const tgt = cfg ? new THREE.Vector3(...cfg.target) : defTarget;
    const pole = cfg?.pole ? new THREE.Vector3(...cfg.pole) : new THREE.Vector3(side * 0.15, 0.0, 1.0);

    const { joint, end } = solveIK2(hOrigin, tgt, d.thigh, d.shin, pole);
    aimBoneDown(hNode, joint.clone().sub(hOrigin));
    kNode.position.set(0, -d.thigh, 0);

    const invHQ = hNode.quaternion.clone().invert();
    const shinLocalDir = end.clone().sub(joint).applyQuaternion(invHQ);
    aimBoneDown(kNode, shinLocalDir);
    aNode.position.set(0, -d.shin, 0);
    // Keep foot flat and planted horizontally on ground!
    const totalLegQ = hNode.quaternion.clone().multiply(kNode.quaternion);
    aNode.quaternion.copy(totalLegQ.invert());
  };

  solveLeg(nodes.hipL, nodes.kneeL, nodes.ankleL, -1, pose.footL);
  solveLeg(nodes.hipR, nodes.kneeR, nodes.ankleR, 1, pose.footR);
}
