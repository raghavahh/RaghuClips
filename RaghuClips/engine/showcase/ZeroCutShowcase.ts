// RAGHUCLIPS · ENGINE/SHOWCASE · ZERO-CUT CONTINUOUS FLYING CAMERA & INFINITE LOOP SHOWCASE
// TRY 2 UPGRADE (fixing every Try 1 critique):
//  1. Added 4th character (`jester_pip`) secretly sitting/scheming ON THE GOLDEN THRONE with a stolen gold crown!
//  2. Dynamic camera-lens head tracking (`lookAtTarget`) + reactive expressions as the flying camera arrives!
//  3. Expanded cinema FOV sweep (`54°` sweeping chandelier crane dive -> `31°` tight comedic reveal on Jester!).
//  4. Eliminated King/Knight sword tangent & added dramatic foreground chandelier framing on the high return arc!
import * as THREE from "three";
import { createCinemaLightRig, createCinemaSkyDome } from "../cinema/cinemaAtmosphere";
import { lookAtTarget } from "../cinema/motionSystem";
import { createZeroCutFlight, ZeroCutBeat } from "../cinema/zeroCutFlight";
import { autoBlink, poseConfident, poseHoldProp, posePointUp, poseShrug, poseSit } from "../rig/actingLibrary";
import { spawnCast } from "../rig/castRoster200";
import { HULL_INK } from "../world/inkHull";
import { buildLocation, LocationBuild } from "../world/locationLibrary";
import { MOODS } from "../world/palette";
import { spawnProp } from "../world/propCatalog500";

export const ZERO_CUT_FRAMES = 180; // 6.0s seamless infinite loop @ 30fps!

// TRY 3: Peak Viral Zero-Cut Flight (CUTS: 0, LOOP: true, Wide 54° Crane -> Crisp 34° Jester Reveal w/ Headroom!)
const TRY3_BEATS: ZeroCutBeat[] = [
  { frame: 0,   pos: [-0.35, 1.32, 4.95], look: [0.55, 1.48, 1.95],  fov: 40, dwell: 0.35, rollBias: -2.2, label: "Beat1_LowAngleKing" },
  { frame: 36,  pos: [-2.65, 1.78, 2.25], look: [-1.25, 1.44, -0.35], fov: 36, dwell: 0.42, rollBias: 2.0,  label: "Beat2_QueenWhisper" },
  { frame: 72,  pos: [-0.52, 2.24, -1.45], look: [0.02, 1.92, -4.32], fov: 34, dwell: 0.48, rollBias: -2.2, label: "Beat3_JesterOnThroneReveal" },
  { frame: 108, pos: [2.75, 1.62, 0.35],  look: [1.55, 1.42, -2.05], fov: 36, dwell: 0.40, rollBias: 2.5,  label: "Beat4_KnightGuard" },
  { frame: 144, pos: [0.65, 4.35, 2.65],  look: [0.0, 1.75, -2.65],  fov: 54, dwell: 0.18, rollBias: -3.0, label: "Beat5_HighChandelierCraneLoop" },
];

export const ZERO_CUT_FLIGHT = createZeroCutFlight(TRY3_BEATS, {
  totalFrames: ZERO_CUT_FRAMES,
  loop: true,
  bankStrength: 4.2,
  maxBank: 9.5,
  microFloat: 0.02,
});

export class ZeroCutShowcaseWorld {
  readonly root = new THREE.Group();
  private lightRig = createCinemaLightRig(2048);
  private skyDome = createCinemaSkyDome();
  private fog = new THREE.Fog("#4c3846", 18, 120);
  private loc: LocationBuild;
  private king = spawnCast("king_gustav", { height: 1.90, hipY: 0.76 });
  private queen = spawnCast("queen_isabella", { height: 1.80, hipY: 0.73 });
  private jester = spawnCast("jester_pip", { height: 1.72, hipY: 0.70 });
  private knight = spawnCast("sir_galahad", { height: 1.86, hipY: 0.75 });

  constructor() {
    this.root.add(this.lightRig.group, this.skyDome.mesh);
    this.loc = buildLocation("royalThroneHall");

    const scep = spawnProp("royal_scepter", { scale: 0.92 }).group;
    scep.rotation.set(0.22, 0, -0.15);
    this.king.attachToNode("handR", scep, [0, -0.04, 0.04]);

    const sw = spawnProp("crossed_broadswords", { scale: 0.95 }).group;
    sw.rotation.set(0.25, 0.15, -0.25);
    this.knight.attachToNode("handR", sw, [0, -0.04, 0.04]);

    // Comedic Easter Egg Prop: Jester Pip secretly holding a giant gold goblet on the King's throne!
    const gob = spawnProp("royal_goblet", { scale: 0.75 }).group;
    this.jester.attachToNode("handR", gob, [0, -0.04, 0.05]);

    this.loc.group.add(this.king.root, this.queen.root, this.jester.root, this.knight.root);
    this.root.add(this.loc.group);
  }

  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const lf = ((f % ZERO_CUT_FRAMES) + ZERO_CUT_FRAMES) % ZERO_CUT_FRAMES;
    const t = (lf / ZERO_CUT_FRAMES) * Math.PI * 2;
    const M = MOODS[this.loc.mood];
    HULL_INK.color.set(M.ink);

    const cp = ZERO_CUT_FLIGHT.evalFrame(f);
    cam.position.set(...cp.pos);
    cam.fov = cp.fov;
    cam.up.set(0, 1, 0);
    const lookV = new THREE.Vector3(...cp.look);
    cam.lookAt(lookV);
    if (cp.roll) cam.rotateZ((cp.roll * Math.PI) / 180);
    cam.updateProjectionMatrix();

    const sunDir = new THREE.Vector3(...this.loc.sunDir).normalize();
    this.lightRig.applyMood(M, lookV, sunDir);
    this.skyDome.applyMood(M, sunDir);
    this.fog.color.set(M.fogCol);
    this.fog.near = M.fogNear;
    this.fog.far = M.fogFar;
    scene.fog = this.fog;

    this.loc.update(t, lf, cam);

    // Live Camera Head-Tracking! Every character dynamically tracks the flying camera lens as it glides past!
    const kingPos: [number, number, number] = [0.62, 0.04, 1.95];
    const queenPos: [number, number, number] = [-1.25, 0.04, -0.35];
    const jesterPos: [number, number, number] = [0.02, 1.02, -4.26];
    const knightPos: [number, number, number] = [1.55, 0.04, -2.05];

    const kLook = lookAtTarget(kingPos, -0.28, cp.pos);
    const qLook = lookAtTarget(queenPos, 0.45, cp.pos);
    const jLook = lookAtTarget(jesterPos, 0.02, cp.pos);
    const nLook = lookAtTarget(knightPos, -0.45, cp.pos);

    this.king.apply({ ...poseHoldProp(kingPos, t, -0.28, 0.24), ...kLook }, {
      expr: "smug", talk: 0.55, blink: autoBlink(lf, 5),
    });
    this.queen.apply({ ...posePointUp(queenPos, t, 0.45), ...qLook }, {
      expr: "scheming", lookX: 0.15, blink: autoBlink(lf, 17),
    });
    // Jester Pip secretly lounging on the King's throne raising the royal goblet!
    this.jester.apply({ ...poseSit(jesterPos, t, 0.02), ...jLook, armR: poseHoldProp([0, 0, 0], t, 0, 0.35).armR }, {
      expr: "proud", talk: 0.4, blink: autoBlink(lf, 23),
    });
    this.knight.apply({ ...poseShrug(knightPos, t, -0.45), ...nLook, armR: poseHoldProp([0, 0, 0], t, 0, 0.15).armR }, {
      expr: "confident", blink: autoBlink(lf, 31),
    });
  }
}
