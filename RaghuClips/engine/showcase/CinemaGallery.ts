// RAGHUCLIPS · ENGINE/SHOWCASE · HOLLYWOOD-DIRECTED 5-SHOT CINEMA GALLERY
// Proves real cinema directing: Low-Angle Hero Dominance, Over-The-Shoulder Noir Confrontation,
// Kurosawa Off-Axis Samurai Duel, Orbital Low-Angle Reveal & 27° Telephoto ECU Punchline!
import * as THREE from "three";
import { createCinemaLightRig, createCinemaSkyDome } from "../cinema/cinemaAtmosphere";
import {
  createCameraTimeline,
  shotDutchTension,
  shotExtremeCloseUp,
  shotHeroLowAngle,
  shotOverTheShoulder,
} from "../cinema/cameraDirector";
import { walkAlongPath } from "../cinema/motionSystem";
import {
  autoBlink,
  poseCheerVictory,
  poseConfident,
  poseHoldProp,
  posePointUp,
  poseSneak,
} from "../rig/actingLibrary";
import { FullCharacterRig } from "../rig/characterRig";
import { spawnCast } from "../rig/castRoster200";
import { HULL_INK } from "../world/inkHull";
import { buildLocation, LocationBuild } from "../world/locationLibrary";
import { MOODS, MoodId } from "../world/palette";
import { spawnProp } from "../world/propCatalog500";

type DirectedSlot = {
  loc: LocationBuild;
  poseFn: (t: number, f: number) => void;
};

export const GALLERY_TIMELINE = createCameraTimeline([
  {
    name: "Throne_LowAngleHero",
    startFrame: 0,
    endFrame: 30,
    eval: (df, dur) =>
      shotHeroLowAngle([0.15, 1.44, 1.70], df, dur, { side: -1, distStart: 4.15, distEnd: 3.45, fov: 39, roll: -2.8 }),
  },
  {
    name: "Noir_OverTheShoulder",
    startFrame: 30,
    endFrame: 60,
    eval: (df, dur) => shotOverTheShoulder([-1.05, 1.42, 2.35], [0.22, 1.38, 0.25], df, dur, 1, 38),
  },
  {
    name: "Samurai_DiagonalDuel",
    startFrame: 60,
    endFrame: 90,
    eval: (df, dur) =>
      shotDutchTension([0.05, 1.38, 0.65], df, dur, { tiltDeg: -3.8, azDeg: -26, distStart: 5.25, distEnd: 4.55, fov: 40 }),
  },
  {
    name: "Space_LowAngleOrbital",
    startFrame: 90,
    endFrame: 120,
    eval: (df, dur) =>
      shotHeroLowAngle([0.08, 1.44, 1.48], df, dur, { side: -1, distStart: 4.15, distEnd: 3.55, fov: 40, roll: 2.4 }),
  },
  {
    name: "Throne_TelephotoECU",
    startFrame: 120,
    endFrame: 150,
    eval: (df, dur) =>
      shotExtremeCloseUp([0.58, 1.66, 1.95], df, dur, { angleDeg: -16, distStart: 1.72, distEnd: 1.38, fov: 27, roll: 2.0 }),
  },
]);

export function getGalleryMood(f: number): MoodId {
  if (f < 30 || f >= 120) return "royalAmber";
  if (f < 60) return "noirMidnight";
  if (f < 90) return "sunsetCoral";
  return "noirMidnight";
}

export class CinemaGalleryScene {
  readonly root = new THREE.Group();
  private lightRig = createCinemaLightRig(2048);
  private skyDome = createCinemaSkyDome();
  private fog = new THREE.Fog("#202438", 16, 120);
  private slots: DirectedSlot[] = [];

  constructor() {
    this.root.add(this.lightRig.group, this.skyDome.mesh);

    // 1. ROYAL THRONE HALL — 3D Depth Triangle Staging (Foreground King -> Midground Queen -> Background Armored Knight)
    {
      const loc = buildLocation("royalThroneHall");
      const king = spawnCast("king_gustav", { height: 1.90, hipY: 0.76 });
      const scep = spawnProp("royal_scepter", { scale: 0.92 }).group;
      scep.rotation.set(0.22, 0, -0.15);
      king.attachToNode("handR", scep, [0, -0.04, 0.04]);

      const queen = spawnCast("queen_isabella", { height: 1.80, hipY: 0.73 });
      const knight = spawnCast("sir_galahad", { height: 1.86, hipY: 0.75 });
      const sw = spawnProp("crossed_broadswords", { scale: 0.95 }).group;
      sw.rotation.set(0.25, 0.15, -0.25);
      knight.attachToNode("handR", sw, [0, -0.04, 0.04]);

      loc.group.add(king.root, queen.root, knight.root);
      this.root.add(loc.group);
      this.slots.push({
        loc,
        poseFn: (t, f) => {
          const isEcu = f >= 120;
          king.apply(poseHoldProp([0.58, 0.04, 1.95], t, -0.32, isEcu ? 0.35 : 0.22), {
            expr: isEcu ? "shock" : "smug",
            sweat: isEcu,
            talk: isEcu ? 0.68 : 0.48,
            blink: autoBlink(f, 1),
          });
          queen.apply(poseConfident([-0.92, 0.04, -0.35], t, 0.28), { expr: "scheming", lookX: 0.25, blink: autoBlink(f, 2) });
          knight.apply(poseHoldProp([-1.65, 0.04, -2.15], t, 0.32, 0.18), { expr: "confident", lookX: 0.2, blink: autoBlink(f, 3) });
        },
      });
    }

    // 2. MIDNIGHT NOIR ALLEY — Over-The-Shoulder Depth Staging (FG Agent Valerie -> Mid Detective Mira -> BG Felix)
    {
      const loc = buildLocation("noirCityAlley");
      const spy = spawnCast("agent_valerie", { height: 1.82, hipY: 0.74 });
      const mira = spawnCast("detective_mira", { height: 1.80, hipY: 0.73 });
      const mag = spawnProp("magnifying_glass", { scale: 0.88 }).group;
      mag.rotation.set(0.28, 0, -0.2);
      mira.attachToNode("handR", mag, [0, -0.04, 0.04]);
      const thief = spawnCast("safecracker_felix", { height: 1.76, hipY: 0.72 });

      loc.group.add(spy.root, mira.root, thief.root);
      this.root.add(loc.group);
      this.slots.push({
        loc,
        poseFn: (t, f) => {
          spy.apply(poseConfident([-1.02, 0, 2.38], t, 2.35), { expr: "scheming", blink: autoBlink(f, 4) });
          const walkM = walkAlongPath([[0.05, 0, -0.55], [0.22, 0, 0.15], [0.36, 0, 0.95]], 1.25, 2.5, { lookAt: [-1.02, 1.5, 2.38] });
          mira.apply({ ...walkM, armR: poseHoldProp([0, 0, 0], t, 0, 0.22).armR }, { expr: "confident", talk: 0.45, blink: autoBlink(f, 5) });
          thief.apply(poseSneak([1.28, 0, -1.95], t, -0.45), { expr: "nervous", sweat: true, lookX: -0.3, blink: autoBlink(f, 6) });
        },
      });
    }

    // 3. SAMURAI TEMPLE COURTYARD — Kurosawa 3D Diagonal Duel Triangle (FG Kenji -> Mid Shogun -> BG Oracle under Torii)
    {
      const loc = buildLocation("samuraiTempleCourtyard");
      const kenji = spawnCast("samurai_kenji", { height: 1.84, hipY: 0.74 });
      const kat = spawnProp("katana_stand", { scale: 1.02 }).group;
      kat.rotation.set(0.15, 0.15, -0.35);
      kenji.attachToNode("handR", kat, [0, -0.02, 0.06]);
      const shogun = spawnCast("shogun_takeda", { height: 1.90, hipY: 0.76 });
      const oracle = spawnCast("oracle_pythia", { height: 1.78, hipY: 0.72 });

      loc.group.add(kenji.root, shogun.root, oracle.root);
      this.root.add(loc.group);
      this.slots.push({
        loc,
        poseFn: (t, f) => {
          kenji.apply(poseHoldProp([-0.82, 0, 1.85], t, 0.42, 0.28), { expr: "confident", lookX: 0.22, blink: autoBlink(f, 7) });
          shogun.apply(posePointUp([0.85, 0, -0.25], t, -0.42), { expr: "furious", talk: 0.58, blink: autoBlink(f, 8) });
          oracle.apply(poseConfident([-0.10, 0, -2.65], t, 0.08), { expr: "deadpan", lookX: 0, blink: autoBlink(f, 9) });
        },
      });
    }

    // 4. ORBITAL SPACE STATION — Sweeping Low-Angle Orbital Reveal (FG Cmdr. Neil -> Mid Cyber-Aria -> BG Priya)
    {
      const loc = buildLocation("orbitalSpaceStation");
      const neil = spawnCast("astro_neil", { height: 1.84, hipY: 0.74 });
      const aria = spawnCast("cyber_aria", { height: 1.78, hipY: 0.72 });
      const priya = spawnCast("inventor_priya", { height: 1.76, hipY: 0.71 });
      const flask = spawnProp("potion_flask_blue", { scale: 0.75 }).group;
      priya.attachToNode("handR", flask, [0, -0.04, 0.05]);

      loc.group.add(neil.root, aria.root, priya.root);
      this.root.add(loc.group);
      this.slots.push({
        loc,
        poseFn: (t, f) => {
          neil.apply(poseCheerVictory([0.56, 0, 1.88], t, -0.32), { expr: "confident", talk: 0.45, blink: autoBlink(f, 10) });
          aria.apply(posePointUp([-0.92, 0, -0.32], t, 0.30), { expr: "smug", lookX: 0.22, blink: autoBlink(f, 11) });
          priya.apply(poseHoldProp([-1.65, 0, -1.85], t, 0.38, 0.26), { expr: "confident", lookX: 0.25, blink: autoBlink(f, 12) });
        },
      });
    }
  }

  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const t = f / 30;
    const slotIdx = f >= 120 ? 0 : Math.max(0, Math.min(3, Math.floor(f / 30)));
    for (let i = 0; i < this.slots.length; i++) {
      this.slots[i].loc.group.visible = i === slotIdx;
    }
    const slot = this.slots[slotIdx];
    const M = MOODS[slot.loc.mood];
    HULL_INK.color.set(M.ink);

    const cp = GALLERY_TIMELINE.evalFrame(f);
    cam.position.set(...cp.pos);
    cam.fov = cp.fov;
    cam.up.set(0, 1, 0);
    const lookV = new THREE.Vector3(...cp.look);
    cam.lookAt(lookV);
    if (cp.roll) cam.rotateZ((cp.roll * Math.PI) / 180);
    cam.updateProjectionMatrix();

    const sunDir = new THREE.Vector3(...slot.loc.sunDir).normalize();
    this.lightRig.applyMood(M, lookV, sunDir);
    this.skyDome.applyMood(M, sunDir);
    this.fog.color.set(M.fogCol);
    this.fog.near = M.fogNear;
    this.fog.far = M.fogFar;
    scene.fog = this.fog;

    slot.loc.update(t, f, cam);
    slot.poseFn(t, f);
  }
}

export function createCinemaGallery() {
  return new CinemaGalleryScene();
}
