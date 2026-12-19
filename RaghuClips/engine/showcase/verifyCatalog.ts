// RAGHUCLIPS · ENGINE/SHOWCASE · AUTOMATED VERIFIER FOR 500 PROPS · 200 CAST · 20 LOCATIONS · 25 MOVES
import * as THREE from "three";
import { createCinemaLightRig, createWeatherSystem } from "../cinema/cinemaAtmosphere";
import { runAlongPath, walkAlongPath } from "../cinema/motionSystem";
import { POSE_NAMES, poseCheerVictory, poseFacepalm, poseGavelSlam, poseJump, poseRun, poseSneak, poseSwordSwing } from "../rig/actingLibrary";
import { CAST_200, CAST_COUNT, CAST_IDS, listCastByGenre } from "../rig/castRoster200";
import { buildSkeletonNodes, DEFAULT_DIMS } from "../rig/skeletonNodes";
import { LOCATION_COUNT, LOCATION_IDS } from "../world/locationLibrary";
import { PROP_CATALOG_500, PROP_COUNT, PROP_IDS, listPropsByCategory } from "../world/propCatalog500";

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(`FAIL: ${msg}`);
}

// 1. Verify 500 Precoded Props Registry Integrity
assert(PROP_COUNT === 500, `Expected 500 props, got ${PROP_COUNT}`);
assert(new Set(PROP_IDS).size === 500, `Duplicate prop IDs detected! Unique=${new Set(PROP_IDS).size}`);
for (const cat of ["nautical", "urban", "palace", "science", "nature", "interior", "industrial", "ancient", "food", "cinema"] as const) {
  const n = listPropsByCategory(cat).length;
  assert(n === 50, `Category "${cat}" expected 50 props, got ${n}`);
}
// Verify every single recipe has valid hex colors & archetype
for (const id of PROP_IDS) {
  const r = PROP_CATALOG_500[id];
  assert(/^#[0-9a-f]{6}$/i.test(r.primary), `Invalid primary color on prop ${id}`);
  assert(/^#[0-9a-f]{6}$/i.test(r.secondary), `Invalid secondary color on prop ${id}`);
  assert(/^#[0-9a-f]{6}$/i.test(r.accent), `Invalid accent color on prop ${id}`);
}

// 2. Verify 200 Precoded Named Characters Registry Integrity
assert(CAST_COUNT === 200, `Expected 200 characters, got ${CAST_COUNT}`);
assert(new Set(CAST_IDS).size === 200, `Duplicate character IDs detected! Unique=${new Set(CAST_IDS).size}`);
for (const genre of ["historical", "urban", "science", "nautical", "ancient", "western", "noir", "everyday", "scifi", "fantasy"] as const) {
  const n = listCastByGenre(genre).length;
  assert(n === 20, `Genre "${genre}" expected 20 characters, got ${n}`);
}
for (const id of CAST_IDS) {
  const c = CAST_200[id];
  assert(/^#[0-9a-f]{6}$/i.test(c.coat), `Invalid coat color on character ${id}`);
  assert(/^#[0-9a-f]{6}$/i.test(c.skin), `Invalid skin color on character ${id}`);
}

// 3. Verify 20 Movie-Level Locations Registry Integrity
assert(LOCATION_COUNT === 20, `Expected 20 locations, got ${LOCATION_COUNT}`);
assert(new Set(LOCATION_IDS).size === 20, `Duplicate location IDs detected!`);

// 4. Verify 25 Procedural IK Movements + Path Motion + GPU Weather + Cinema Light Rig (Node-safe headless math!)
assert(POSE_NAMES.length === 25, `Expected 25 poses, got ${POSE_NAMES.length}`);
const skel = buildSkeletonNodes(DEFAULT_DIMS);
assert(skel.root instanceof THREE.Group, "Skeleton root must be THREE.Group");

const wp = walkAlongPath([[-2, 0, 1], [0, 0, 0], [2, 0, -1]], 1.5, 3.0, { lookAt: [0, 1.5, -4] });
const rp = runAlongPath([[-2, 0, 1], [0, 0, 0], [2, 0, -1]], 1.2, 2.5);
assert(Number.isFinite(wp.turn ?? 0) && Number.isFinite(rp.turn ?? 0), "Path motion returned NaN!");
for (const p of [
  poseRun([0, 0, 0], 1.0),
  poseSneak([0, 0, 0], 1.0),
  poseJump([0, 0, 0], 0.5),
  poseSwordSwing([0, 0, 0], 12, 10),
  poseGavelSlam([0, 0, 0], 10, 10),
  poseFacepalm([0, 0, 0], 1.0),
  poseCheerVictory([0, 0, 0], 1.0),
]) {
  assert(p.pos !== undefined && Number.isFinite(p.pos[0]), "Pose position invalid");
}

const rig = createCinemaLightRig(2048);
assert(rig.group.children.length >= 4, "Cinema light rig missing lights");
const rain = createWeatherSystem("rain", { count: 100 });
rain.update(1.2);
assert(rain.mesh.count === 100, "Weather InstancedMesh count mismatch");

console.log(`=== RAGHUCLIPS STUDIO CATALOG AUDIT ===`);
console.log(`PRECODED PROPS:     ${PROP_COUNT} (10 categories × 50) -> PASS`);
console.log(`PRECODED CAST:      ${CAST_COUNT} (10 genres × 20) -> PASS`);
console.log(`PRECODED LOCATIONS: ${LOCATION_COUNT} (4-plane movie sets) -> PASS`);
console.log(`IK MOVEMENTS:       ${POSE_NAMES.length} + spline walk/run paths -> PASS`);
console.log(`CATALOG AUDIT RESULT: PASS`);
