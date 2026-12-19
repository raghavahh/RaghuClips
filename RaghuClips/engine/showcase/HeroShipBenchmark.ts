// RAGHUCLIPS · ENGINE/SHOWCASE · HEAD-TO-HEAD CURVED HERO SHIP BENCHMARK ("HeroShipBenchmark.ts")
// Combines ALL best world secrets (NeutralToneMapping, 4096px frustum-fitted shadows, contact shadows,
// 5-octave painted cumulus clouds, curved HeroShip with honey deck, stanchions, ratlines, foreground barrel & rope)
// WITH RaghuClips' superior 3-Layer Sculpted 2.5D Characters, Brush-Wobble Shader & Continuous Deck-Mounted Camera!
import * as THREE from "three";
import { addContactShadow, createCinemaLightRig, createCinemaSkyDome } from "../cinema/cinemaAtmosphere";
import { lookAtTarget } from "../cinema/motionSystem";
import { autoBlink, poseConfident, poseHoldProp, posePointSide } from "../rig/actingLibrary";
import { spawnCast } from "../rig/castRoster200";
import { buildHeroShip } from "../world/heroShip";
import { HULL_INK } from "../world/inkHull";
import { MOODS } from "../world/palette";
import { spawnProp } from "../world/propCatalog500";
import { Sea } from "../world/sea";

export class HeroShipBenchmarkWorld {
  readonly root = new THREE.Group();
  private lightRig = createCinemaLightRig(4096);
  private skyDome = createCinemaSkyDome();
  private sea: Sea;
  private ship = buildHeroShip();
  private captain = spawnCast("captain_henrik", { height: 1.86, hipY: 0.75 });
  private deckhand = spawnCast("lookout_pippin", { height: 1.72, hipY: 0.70 });
  private fog = new THREE.Fog("#d8e6ef", 36, 260);

  constructor() {
    this.root.add(this.lightRig.group, this.skyDome.mesh);
    this.sea = new Sea(this.root);
    this.root.add(this.ship.group);

    // Mount spyglass cleanly to Captain Henrik's hand node!
    const spy = spawnProp("brass_spyglass", { scale: 0.92 }).group;
    spy.rotation.set(-0.2, 0.35, 0);
    this.captain.attachToNode("handR", spy, [0, -0.04, 0.04]);

    // Mount characters AND soft Gaussian contact shadows directly onto `ship.deck` so they pitch & roll with the waves!
    this.ship.deck.add(this.captain.root, this.deckhand.root);
    addContactShadow(this.ship.deck, 1.92, 0, -0.68, 0.56, 0.44, 0.40, "#2a3250");
    addContactShadow(this.ship.deck, 0.86, 0, 0.14, 0.52, 0.40, 0.38, "#2a3250");
    addContactShadow(this.ship.deck, 2.35, 0, -1.25, 0.58, 0.54, 0.42, "#2a3250");
  }

  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const t = 3.0 + f / 30;
    const M = MOODS.editorialDay;
    HULL_INK.color.set("#261510");

    // 1. Live wave buoyancy pitching & rolling on the curved ship hull!
    const fl = this.sea.floatHull(0, 0, 0, this.ship.length, this.ship.beam, t);
    this.ship.group.position.set(0, fl.y - 0.05, 0);
    this.ship.group.rotation.set(fl.rx, 0, fl.rz, "YXZ");
    this.root.updateMatrixWorld(true);

    // 2. Deck-mounted continuous sweeping camera (starts from bow quarter, pushing in with gentle arc & roll!)
    const k = Math.min(1, Math.max(0, f / 120));
    const e = k * (1.2 - 0.2 * k);
    const localPos = new THREE.Vector3(
      5.65 - 1.05 * e,
      2.06 - 0.22 * e,
      1.68 - 0.22 * e + 0.22 * Math.sin(Math.PI * e)
    );
    const localTarget = new THREE.Vector3(
      1.38 + 0.15 * e,
      1.00 + 0.08 * e,
      -0.62 + 0.10 * e
    );
    const worldPos = localPos.clone().applyMatrix4(this.ship.deck.matrixWorld);
    const worldTarget = localTarget.clone().applyMatrix4(this.ship.deck.matrixWorld);
    cam.position.copy(worldPos);
    cam.fov = 48 - 4 * e;
    cam.up.set(0, 1, 0);
    cam.lookAt(worldTarget);
    cam.rotateZ((1.4 * Math.sin(k * Math.PI) * Math.PI) / 180);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();

    // 3. Warm-Sun + Cool-Sky 4096px Frustum-Fitted Shadows + Painted Cumulus Cloud Sky + Turquoise Sea!
    const sunDir = new THREE.Vector3(-0.55, 0.52, 0.58).normalize();
    this.lightRig.applyMood(M, worldTarget, sunDir);
    this.lightRig.fitShadowToCam(cam, sunDir, 28, 14);
    this.skyDome.applyMood(M, sunDir, 1.0);
    this.fog.color.set(M.fogCol);
    this.fog.near = M.fogNear;
    this.fog.far = M.fogFar;
    scene.fog = this.fog;

    this.sea.foam = [{ a: [-this.ship.length / 2, 0], b: [this.ship.length * 0.46, 0], r: this.ship.beam * 0.44, k: 1 }];
    this.sea.update(t, cam, {
      sun: sunDir,
      sunCol: new THREE.Color(M.sunCol),
      near: "#1398b2",
      far: "#165c8c",
      crest: "#6ae4e6",
      sky: M.skyMid,
      horizon: "#f7dcb4",
      foam: "#ffffff",
      stroke: 0.95,
      sunGlint: 0.9,
      fog: M.fogCol,
      fogD: [M.fogNear, M.fogFar],
      warm: 0.22,
    });
    this.ship.update(t, f, sunDir, new THREE.Color(M.sunCol), cam);

    // 4. Expressive Sculpted 3-Layer Characters Posed in Deck Space with Live Camera/Conversation Tracking!
    const capPos: [number, number, number] = [1.92, 0, -0.68];
    const ladPos: [number, number, number] = [0.86, 0, 0.14];
    const capYaw = 1.05;
    const ladYaw = 1.48;
    const capLook = lookAtTarget(capPos, capYaw, [localPos.x, localPos.y, localPos.z]);
    const ladLook = lookAtTarget(ladPos, ladYaw, [capPos[0], 1.5, capPos[2]]);

    this.captain.apply({ ...poseHoldProp(capPos, t, capYaw, 0.16), ...capLook }, {
      expr: "smug",
      talk: 0.62,
      blink: autoBlink(f, 3),
    });
    this.deckhand.apply({ ...poseConfident(ladPos, t, ladYaw), ...ladLook, armL: posePointSide([0, 0, 0], t, 0, -1).armL }, {
      expr: "confident",
      talk: 0.0,
      lookX: 0.25,
      blink: autoBlink(f, 9),
    });
  }
}
