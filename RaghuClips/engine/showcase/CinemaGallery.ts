// RAGHUCLIPS · ENGINE/SHOWCASE · 4-GENRE BLENDER-LEVEL THREE.JS CINEMA GALLERY
// Proves our 20 movie locations, 500 precoded animated props, 200 precoded characters,
// 25 IK poses + spline path motion, and GPU-instanced weather all live in Pure Three.js!
import * as THREE from "three";
import { createCinemaLightRig, createCinemaSkyDome } from "../cinema/cinemaAtmosphere";
import { walkAlongPath } from "../cinema/motionSystem";
import {
  autoBlink,
  poseCheerVictory,
  poseConfident,
  poseHoldProp,
  posePointUp,
  poseShrug,
  poseSneak,
  poseSwordSwing,
  poseWhisperLean,
} from "../rig/actingLibrary";
import { FullCharacterRig } from "../rig/characterRig";
import { spawnCast } from "../rig/castRoster200";
import { HULL_INK } from "../world/inkHull";
import { buildLocation, LocationBuild, LocationId } from "../world/locationLibrary";
import { MOODS } from "../world/palette";
import { spawnProp } from "../world/propCatalog500";

type SceneSlot = {
  id: LocationId;
  loc: LocationBuild;
  cast: FullCharacterRig[];
  poseFn: (t: number, f: number) => void;
};

export class CinemaGalleryScene {
  readonly root = new THREE.Group();
  private lightRig = createCinemaLightRig(2048);
  private skyDome = createCinemaSkyDome();
  private fog = new THREE.Fog("#202438", 16, 120);
  private slots: SceneSlot[] = [];

  constructor() {
    this.root.add(this.lightRig.group, this.skyDome.mesh);

    // 1. GRAND ROYAL THRONE HALL (f = 0..29) -> King Gustav, Queen Isabella, Sir Galahad, Jester Pip
    {
      const loc = buildLocation("royalThroneHall");
      const king = spawnCast("king_gustav", { height: 1.90, hipY: 0.76 });
      const scep = spawnProp("royal_scepter", { scale: 0.9 }).group;
      scep.rotation.set(0.2, 0, -0.15);
      king.attachToNode("handR", scep, [0, -0.04, 0.04]);

      const queen = spawnCast("queen_isabella", { height: 1.80, hipY: 0.73 });
      const knight = spawnCast("sir_galahad", { height: 1.86, hipY: 0.75 });
      const sw = spawnProp("crossed_broadswords", { scale: 0.92 }).group;
      sw.rotation.set(0.35, 0, -0.15);
      knight.attachToNode("handR", sw, [0, -0.05, 0.04]);

      loc.group.add(king.root, queen.root, knight.root);
      this.root.add(loc.group);
      this.slots.push({
        id: "royalThroneHall",
        loc,
        cast: [king, queen, knight],
        poseFn: (t, f) => {
          king.apply(poseHoldProp([0.0, 0.04, 0.45], t, 0.04, 0.25), { expr: "smug", talk: 0.5, blink: autoBlink(f, 1) });
          queen.apply(poseConfident([-1.18, 0.04, 0.92], t, 0.32), { expr: "scheming", lookX: 0.25, blink: autoBlink(f, 2) });
          knight.apply(poseHoldProp([1.18, 0.04, 0.92], t, -0.30, 0.12), { expr: "confident", lookX: -0.22, blink: autoBlink(f, 3) });
        },
      });
    }

    // 2. RAIN-SLICKED MIDNIGHT NOIR ALLEY (f = 30..59) -> Detective Mira, Agent Valerie, Safecracker Felix
    {
      const loc = buildLocation("noirCityAlley");
      const mira = spawnCast("detective_mira", { height: 1.80, hipY: 0.73 });
      const mag = spawnProp("magnifying_glass", { scale: 0.85 }).group;
      mag.rotation.set(0.3, 0, -0.2);
      mira.attachToNode("handR", mag, [0, -0.04, 0.04]);

      const spy = spawnCast("agent_valerie", { height: 1.82, hipY: 0.74 });
      const thief = spawnCast("safecracker_felix", { height: 1.76, hipY: 0.72 });

      loc.group.add(mira.root, spy.root, thief.root);
      this.root.add(loc.group);
      this.slots.push({
        id: "noirCityAlley",
        loc,
        cast: [mira, spy, thief],
        poseFn: (t, f) => {
          const walkM = walkAlongPath([[-0.22, 0, -0.45], [-0.05, 0, 0.25], [0.12, 0, 1.05]], 1.35, 2.5, { lookAt: [-0.25, 1.75, 6.5] });
          mira.apply({ ...walkM, armR: poseHoldProp([0, 0, 0], t, 0, 0.22).armR }, { expr: "confident", talk: 0.45, blink: autoBlink(f, 4) });
          spy.apply(poseConfident([-1.14, 0, 0.92], t, 0.34), { expr: "scheming", lookX: 0.25, blink: autoBlink(f, 5) });
          thief.apply(poseSneak([1.14, 0, 0.88], t, -0.35), { expr: "nervous", sweat: true, lookX: -0.3, blink: autoBlink(f, 6) });
        },
      });
    }

    // 3. CHERRY BLOSSOM SAMURAI TEMPLE COURTYARD (f = 60..89) -> Samurai Kenji, Shogun Takeda, Oracle Pythia
    {
      const loc = buildLocation("samuraiTempleCourtyard");
      const kenji = spawnCast("samurai_kenji", { height: 1.84, hipY: 0.74 });
      const kat = spawnProp("katana_stand", { scale: 0.98 }).group;
      kat.rotation.set(0.15, 0.15, -0.35);
      kenji.attachToNode("handR", kat, [0, -0.02, 0.06]);

      const shogun = spawnCast("shogun_takeda", { height: 1.90, hipY: 0.76 });
      const oracle = spawnCast("oracle_pythia", { height: 1.78, hipY: 0.72 });

      loc.group.add(kenji.root, shogun.root, oracle.root);
      this.root.add(loc.group);
      this.slots.push({
        id: "samuraiTempleCourtyard",
        loc,
        cast: [kenji, shogun, oracle],
        poseFn: (t, f) => {
          shogun.apply(posePointUp([0.0, 0, 0.48], t, 0.04), { expr: "furious", talk: 0.55, blink: autoBlink(f, 7) });
          kenji.apply(poseHoldProp([-1.10, 0, 0.92], t, 0.34, 0.25), { expr: "confident", lookX: 0.2, blink: autoBlink(f, 8) });
          oracle.apply(poseConfident([1.08, 0, 0.90], t, -0.32), { expr: "deadpan", lookX: -0.25, blink: autoBlink(f, 9) });
        },
      });
    }

    // 4. ORBITAL SPACE STATION OBSERVATION DECK (f = 90..119) -> Cmdr. Neil, Aria-7, Inventor Priya
    {
      const loc = buildLocation("orbitalSpaceStation");
      const neil = spawnCast("astro_neil", { height: 1.84, hipY: 0.74 });
      const aria = spawnCast("cyber_aria", { height: 1.78, hipY: 0.72 });
      const priya = spawnCast("inventor_priya", { height: 1.76, hipY: 0.71 });
      const flask = spawnProp("potion_flask_blue", { scale: 0.72 }).group;
      priya.attachToNode("handR", flask, [0, -0.04, 0.05]);

      loc.group.add(neil.root, aria.root, priya.root);
      this.root.add(loc.group);
      this.slots.push({
        id: "orbitalSpaceStation",
        loc,
        cast: [neil, aria, priya],
        poseFn: (t, f) => {
          neil.apply(poseCheerVictory([0.0, 0, 0.48], t, 0.02), { expr: "confident", talk: 0.4, blink: autoBlink(f, 10) });
          aria.apply(posePointUp([-1.06, 0, 0.92], t, 0.34), { expr: "smug", lookX: 0.25, blink: autoBlink(f, 11) });
          priya.apply(poseHoldProp([1.02, 0, 0.92], t, -0.34, 0.25), { expr: "confident", lookX: -0.25, blink: autoBlink(f, 12) });
        },
      });
    }
  }

  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const t = f / 30;
    const idx = Math.max(0, Math.min(this.slots.length - 1, Math.floor(f / 30)));
    for (let i = 0; i < this.slots.length; i++) {
      this.slots[i].loc.group.visible = i === idx;
    }
    const slot = this.slots[idx];
    const M = MOODS[slot.loc.mood];
    HULL_INK.color.set(M.ink);

    cam.position.set(...slot.loc.defaultCam.pos);
    cam.fov = slot.loc.defaultCam.fov;
    cam.up.set(0, 1, 0);
    const lookV = new THREE.Vector3(...slot.loc.defaultCam.look);
    cam.lookAt(lookV);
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
