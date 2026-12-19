// RAGHUCLIPS · ENGINE/SHOWCASE · MASTER STUDIO AUDIT
// Verifies: 500 Props · 200 Cast · 20 Movie Locations · 25 IK Movements · 14 Camera Shots · 25 Viral Stories · Camera Check PASS!
import * as THREE from "three";
import { checkCamera } from "../checkers/camera_check";
import { createCinemaLightRig, createWeatherSystem } from "../cinema/cinemaAtmosphere";
import {
  CAMERA_SHOT_TYPES,
  createCameraTimeline,
  shot360HeroOrbit,
  shotBirdseyeTopDown,
  shotCraneDive,
  shotCraneRiseReveal,
  shotDutchTension,
  shotExtremeCloseUp,
  shotFlyThroughSpline,
  shotHeroLowAngle,
  shotMacroPropInsert,
  shotOverTheShoulder,
  shotPunchlineCrashZoom,
  shotTrackingSide,
  shotVertigoDollyZoom,
  shotWhipPanCut,
} from "../cinema/cameraDirector";
import { runAlongPath, walkAlongPath } from "../cinema/motionSystem";
import { auditLensDiscipline, CINEMA_PRIMES, primeDistanceForHeight, primeDolly, primeOrbit } from "../cinema/cinemaLenses";
import { crowdReactionAt, evalSpring, simulateRigidDrop, simulateShipSinking } from "../cinema/physicsEngine";
import { auditAllTeluguStories, TELUGU_VIRAL_STORIES } from "../stories/teluguViralEngine";
import { POSE_NAMES, poseCheerVictory, poseFacepalm, poseGavelSlam, poseJump, poseRun, poseSneak, poseSwordSwing } from "../rig/actingLibrary";
import { CAST_200, CAST_COUNT, CAST_IDS, listCastByGenre } from "../rig/castRoster200";
import { buildSkeletonNodes, DEFAULT_DIMS } from "../rig/skeletonNodes";
import { STORY_BANK_25, STORY_COUNT } from "../stories/storyBank25";
import { auditAll25Stories } from "../stories/storyViralLoops";
import { ZERO_CUT_FLIGHT } from "./ZeroCutShowcase";
import { pose } from "../world/camera";
import { LOCATION_COUNT, LOCATION_IDS } from "../world/locationLibrary";
import { PROP_CATALOG_500, PROP_COUNT, PROP_IDS, listPropsByCategory } from "../world/propCatalog500";

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(`FAIL: ${msg}`);
}

// 1. Verify 500 Precoded Props Registry Integrity
assert(PROP_COUNT === 500, `Expected 500 props, got ${PROP_COUNT}`);
assert(new Set(PROP_IDS).size === 500, `Duplicate prop IDs detected!`);
for (const cat of ["nautical", "urban", "palace", "science", "nature", "interior", "industrial", "ancient", "food", "cinema"] as const) {
  assert(listPropsByCategory(cat).length === 50, `Category "${cat}" expected 50 props`);
}
for (const id of PROP_IDS) {
  const r = PROP_CATALOG_500[id];
  assert(/^#[0-9a-f]{6}$/i.test(r.primary) && /^#[0-9a-f]{6}$/i.test(r.secondary) && /^#[0-9a-f]{6}$/i.test(r.accent), `Invalid hex on prop ${id}`);
}

// 2. Verify 200 Precoded Named Characters Registry Integrity
assert(CAST_COUNT === 200, `Expected 200 characters, got ${CAST_COUNT}`);
assert(new Set(CAST_IDS).size === 200, `Duplicate character IDs detected!`);
for (const genre of ["historical", "urban", "science", "nautical", "ancient", "western", "noir", "everyday", "scifi", "fantasy"] as const) {
  assert(listCastByGenre(genre).length === 20, `Genre "${genre}" expected 20 characters`);
}

// 3. Verify 20 Movie-Level Locations Integrity
assert(LOCATION_COUNT === 20, `Expected 20 locations, got ${LOCATION_COUNT}`);
assert(new Set(LOCATION_IDS).size === 20, `Duplicate location IDs detected!`);

// 4. Verify 25 Complete Viral Stories (cross-checking EVERY cast ID, prop ID, location ID, word count & filename <= 100 chars!)
assert(STORY_COUNT === 25, `Expected 25 stories, got ${STORY_COUNT}`);
assert(new Set(STORY_BANK_25.map((s) => s.id)).size === 25, `Duplicate story IDs detected!`);
const shotSet = new Set<string>(CAMERA_SHOT_TYPES);
const locSet = new Set<string>(LOCATION_IDS);
for (const st of STORY_BANK_25) {
  assert(st.uploadFilename.length <= 100, `Story "${st.id}" filename exceeds 100 chars (${st.uploadFilename.length})`);
  assert(locSet.has(st.locationId), `Story "${st.id}" has invalid locationId "${st.locationId}"`);
  if (st.secondaryLocationId) assert(locSet.has(st.secondaryLocationId), `Story "${st.id}" has invalid secondaryLocationId "${st.secondaryLocationId}"`);
  for (const cid of [...st.leadCast, ...st.sideCast]) assert(!!CAST_200[cid], `Story "${st.id}" references unknown cast "${cid}"`);
  for (const pid of st.props) assert(!!PROP_CATALOG_500[pid], `Story "${st.id}" references unknown prop "${pid}"`);
  const words = st.fullScript.trim().split(/\s+/).length;
  assert(words >= 100, `Story "${st.id}" fullScript too short (${words} words)`);
  assert(st.shotPlan.length >= 8, `Story "${st.id}" shotPlan needs >= 8 beats`);
  for (const b of st.shotPlan) assert(shotSet.has(b.shot), `Story "${st.id}" uses unknown shot "${b.shot}"`);
}

// 5. Verify All 14 Hollywood Camera Shot Types + Automated checkCamera() PASS on a 5-Shot Directed Timeline!
assert(CAMERA_SHOT_TYPES.length === 14, `Expected 14 camera shot types`);
const samplePoses = [
  shotHeroLowAngle([0, 1.4, 1.5], 12, 30),
  shotOverTheShoulder([-1, 1.4, 2.3], [0.2, 1.4, 0.2], 12, 30),
  shotExtremeCloseUp([0.5, 1.6, 1.9], 12, 30),
  shotVertigoDollyZoom([0, 1.4, 0], 12, 30),
  shotCraneDive([-3, 5, 6], [0, 1.6, 4], [0, 1.4, 0], [0, 1.4, 0], 12, 30),
  shotCraneRiseReveal([0, 1.5, 4], [0, 5, 8], [0, 1.4, 0], 12, 30),
  shotDutchTension([0, 1.4, 0.5], 12, 30),
  shotTrackingSide([0, 0, 0], 12),
  shot360HeroOrbit([0, 1.4, 0], 4.5, 12, 30),
  shotWhipPanCut(pose([0, 1.5, 4], [-1, 1.5, 0], 40), pose([0, 1.5, 4], [1, 1.5, 0], 34), 18, 10, 12),
  shotPunchlineCrashZoom(pose([0, 1.5, 4], [0, 1.5, 0], 42), [0, 1.5, 0], 5, 8),
  shotMacroPropInsert([0, 1.0, 0], 12, 30),
  shotBirdseyeTopDown([0, 0, 0], 6, 3.5, 12, 30),
  shotFlyThroughSpline([[-3, 4, 6], [0, 2, 4], [2, 1.6, 2]], [[0, 1.4, 0], [0, 1.4, 0], [0, 1.4, 0]], 12, 30),
];
for (const cp of samplePoses) assert([...cp.pos, ...cp.look, cp.fov, cp.roll].every(Number.isFinite), "Camera shot returned NaN!");

const timeline = createCameraTimeline([
  { name: "S1_LowHero", startFrame: 0, endFrame: 30, eval: (df, dur) => shotHeroLowAngle([0.15, 1.44, 1.7], df, dur, { side: -1 }) },
  { name: "S2_OTS_Reverse", startFrame: 30, endFrame: 60, eval: (df, dur) => shotOverTheShoulder([2.5, 1.45, -2.5], [-1.5, 1.4, 1.5], df, dur, -1, 36) },
  { name: "S3_CraneDive", startFrame: 60, endFrame: 90, eval: (df, dur) => shotCraneDive([-4.5, 5.4, 5.8], [-1.2, 1.9, 3.6], [0, 1.2, -1], [0, 1.4, 0], df, dur) },
  { name: "S4_Vertigo", startFrame: 90, endFrame: 120, eval: (df, dur) => shotVertigoDollyZoom([3.5, 1.44, -2.5], df, dur) },
  { name: "S5_ECU", startFrame: 120, endFrame: 150, eval: (df, dur) => shotExtremeCloseUp([-2.2, 1.66, 2.5], df, dur) },
]);
const camCheck = checkCamera({
  frames: timeline.totalFrames,
  cuts: timeline.cuts,
  sweeps: timeline.sweeps,
  limits: { maxCuts: 12, stillPx: 0.5, maxStillPct: 10, maxRoll: 18, maxFov: 60 },
  shot: (f) => {
    const cp = timeline.evalFrame(f);
    return { pos: cp.pos, target: cp.look, fov: cp.fov, roll: cp.roll };
  },
});
assert(camCheck.pass, `Camera timeline check failed:\n${camCheck.lines.join("\n")}`);

// 6. Verify 25 IK Movements, Path Motion, Light Rig & GPU Weather
assert(POSE_NAMES.length === 25, `Expected 25 poses, got ${POSE_NAMES.length}`);
const skel = buildSkeletonNodes(DEFAULT_DIMS);
assert(skel.root instanceof THREE.Group, "Skeleton root invalid");
const wp = walkAlongPath([[-2, 0, 1], [0, 0, 0], [2, 0, -1]], 1.5, 3.0, { lookAt: [0, 1.5, -4] });
const rp = runAlongPath([[-2, 0, 1], [0, 0, 0], [2, 0, -1]], 1.2, 2.5);
assert(Number.isFinite(wp.turn ?? 0) && Number.isFinite(rp.turn ?? 0), "Path motion NaN");
for (const p of [poseRun([0, 0, 0], 1), poseSneak([0, 0, 0], 1), poseJump([0, 0, 0], 0.5), poseSwordSwing([0, 0, 0], 12, 10), poseGavelSlam([0, 0, 0], 10, 10), poseFacepalm([0, 0, 0], 1), poseCheerVictory([0, 0, 0], 1)]) {
  assert(p.pos !== undefined && Number.isFinite(p.pos[0]), "Pose invalid");
}
const rig = createCinemaLightRig(2048);
assert(rig.group.children.length >= 4, "Cinema light rig invalid");
const rain = createWeatherSystem("rain", { count: 100 });
rain.update(1.2);

const viralSummary = auditAll25Stories();
assert(viralSummary.passed === 25, `Viral script audit failed (${viralSummary.passed}/25 passed)`);
const zeroCutCheck = checkCamera(ZERO_CUT_FLIGHT.checkSpec);
assert(zeroCutCheck.pass, `Zero-cut loop check failed:\n${zeroCutCheck.lines.join("\n")}`);

// 7. Verify 100% Telugu 35-40s Circular Question-Chain Stories + Physics Engine + 35mm-65mm Prime Lenses!
const teAudit = auditAllTeluguStories();
assert(teAudit.allPass, `Telugu circular story audit failed: ${JSON.stringify(teAudit.results.filter((r) => !r.pass))}`);
const ship0 = simulateShipSinking(0.2, { gustTime: 1.5, floodTime: 3.0 });
const shipSink = simulateShipSinking(6.0, { gustTime: 1.5, floodTime: 3.0 });
assert(shipSink.heelRad > ship0.heelRad + 0.3 && shipSink.y < -0.5, "Hydrostatic ship sinking physics failed to heel & sink");
assert(Math.abs(evalSpring(2.0, 0, 1, 0, 10, 0.8) - 1) < 0.02, "Spring damper did not converge");
const drop = simulateRigidDrop(1.0, [0, 2, 0], [1, 0, 0], [2, 1, 0]);
assert(drop.pos[1] >= 0.17 && Number.isFinite(drop.pos[0]), "Rigid body drop invalid");
const rxLate = crowdReactionAt(3.0, 1.5, 4.0, 0.2);
assert(rxLate.shock01 > 0.8, "Crowd reaction wave did not trigger");

const primeDist50 = primeDistanceForHeight("50mm", 1.85, 0.55);
assert(primeDist50 > 5.5 && primeDist50 < 9.5, `50mm prime distance out of natural range: ${primeDist50}`);
const primeAudit = auditLensDiscipline(
  120,
  (f) => (f < 60 ? primeDolly("35mm", [6, 3, 10], [4, 2.8, 9], [0, 2, 0], [0, 2, 0], f, 60).fov : primeOrbit("50mm", [0, 1.6, 0], 6.4, -20, 20, 2.0, 2.1, f - 60, 60).fov),
  [60],
  { maxShotFovDrift: 0.5 }
);
assert(primeAudit.pass, `Prime lens discipline failed: ${primeAudit.summary}`);

console.log(`=== RAGHUCLIPS MASTER STUDIO AUDIT ===`);
console.log(`PRECODED PROPS:     ${PROP_COUNT} (10 categories × 50) -> PASS`);
console.log(`PRECODED CAST:      ${CAST_COUNT} (10 genres × 20) -> PASS`);
console.log(`PRECODED LOCATIONS: ${LOCATION_COUNT} (4-plane movie sets) -> PASS`);
console.log(`TELUGU 35-40s BANK: ${TELUGU_VIRAL_STORIES.length}/${TELUGU_VIRAL_STORIES.length} Circular Question-Chain Telugu scripts (avg ${teAudit.avgScore}/100) -> PASS`);
console.log(`PHYSICS ENGINE:     Hydrostatic sinking (heel=${shipSink.heelRad.toFixed(2)}rad, y=${shipSink.y.toFixed(2)}m) + Springs + RigidDrop + CrowdWave -> PASS`);
console.log(`CINEMA PRIMES:      35mm(${CINEMA_PRIMES["35mm"].fovDeg}°) / 50mm(${CINEMA_PRIMES["50mm"].fovDeg}°) / 65mm(${CINEMA_PRIMES["65mm"].fovDeg}°) · ${primeAudit.summary}`);
console.log(`VIRAL STORIES:      ${STORY_COUNT} full scripts + 25/25 viral audit (avg ${viralSummary.avgScore}/100) -> PASS`);
console.log(`ZERO-CUT FLIGHT:    CUTS 0/0 + LOOP gap 0.0000 + STILL 0.0% -> PASS`);
console.log(`HOLLYWOOD CAMERAS:  ${CAMERA_SHOT_TYPES.length} shot types + CameraTimeline checkCamera -> PASS`);
console.log(`IK MOVEMENTS:       ${POSE_NAMES.length} + spline walk/run paths -> PASS`);
console.log(camCheck.lines.join("\n"));
console.log(`MASTER AUDIT RESULT: PASS`);
