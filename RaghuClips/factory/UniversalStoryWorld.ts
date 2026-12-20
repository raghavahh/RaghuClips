// RaghuClips 100-Episode Factory — Universal Cinema Story World Driver
import * as THREE from "three";
import {
  addContactShadow,
  autoBlink,
  CamPose,
  clamp,
  createCinemaLightRig,
  createCinemaSkyDome,
  FullCharacterRig,
  MOODS,
  MoodId,
  poseCheerVictory,
  poseConfident,
  poseGavelSlam,
  posePanic,
  posePointUp,
  poseWhisperLean,
  primeDolly,
} from "../engine";
import { spawnFactoryActor } from "./castLibrary";
import { buildWorldSet, BuiltWorldSet, makeTeluguSignTexture } from "./worldSets";
import type { CamStyleId, CastRoleId, EpisodeSpec, FactoryShotSpec, PoseId, SetId } from "./types";

function shotCamPose(shot: FactoryShotSpec, df: number, dur: number): CamPose {
  const lens = shot.lens || "35mm";
  const style: CamStyleId = shot.cam || "wide_dolly";
  switch (style) {
    case "wide_dolly":
      return primeDolly(lens, [3.0, 2.50, 11.4], [0.8, 2.35, 10.2], [0, 1.85, -0.5], [0, 1.80, -0.5], df, dur, -0.35, 0.35);
    case "med_left":
      return primeDolly(lens, [-2.8, 2.30, 11.8], [-1.0, 2.20, 10.6], [-0.15, 1.90, -0.5], [-0.15, 1.90, -0.5], df, dur, 0.35, -0.35);
    case "med_right":
      return primeDolly(lens, [2.8, 2.30, 11.8], [1.0, 2.20, 10.6], [0.15, 1.90, -0.5], [0.15, 1.90, -0.5], df, dur, -0.35, 0.35);
    case "closeup_left":
      return primeDolly(lens, [-2.4, 2.10, 11.2], [-1.0, 2.02, 10.2], [-0.25, 1.95, -0.3], [-0.25, 1.95, -0.3], df, dur, 0.3, -0.3);
    case "closeup_right":
      return primeDolly(lens, [2.4, 2.10, 11.2], [1.0, 2.02, 10.2], [0.25, 1.95, -0.3], [0.25, 1.95, -0.3], df, dur, -0.3, 0.3);
    case "hero_sweep":
    default:
      return primeDolly(lens, [-2.6, 2.45, 11.8], [1.6, 2.28, 10.6], [0, 1.90, -0.5], [0, 1.90, -0.5], df, dur, -0.35, 0.35);
  }
}

function evalPose(pose: PoseId, pos: [number, number, number], t: number, yaw: number, f: number, shotStart: number) {
  switch (pose) {
    case "panic":
      return posePanic(pos, t, yaw);
    case "pointUp":
      return posePointUp(pos, t, yaw);
    case "whisperLean":
      return poseWhisperLean(pos, t, yaw);
    case "cheer":
      return poseCheerVictory(pos, t, yaw);
    case "gavel":
      return poseGavelSlam(pos, f, shotStart + 25, yaw);
    case "confident":
    default:
      return poseConfident(pos, t, yaw);
  }
}

export function getFactoryMood(spec: EpisodeSpec, f: number): MoodId {
  const shot = findShot(spec, f);
  return shot.mood || "editorialDay";
}

export function findShot(spec: EpisodeSpec, f: number): FactoryShotSpec {
  const shots = spec.shots;
  let cur = shots[shots.length - 1];
  for (const s of shots) {
    const a = s.a ?? 0;
    const b = s.b ?? 999999;
    if (f >= a && f < b) {
      cur = s;
      break;
    }
  }
  return cur;
}

export class UniversalStoryWorld {
  root = new THREE.Group();
  private lightRig = createCinemaLightRig(MOODS.editorialDay);
  private skyDome = createCinemaSkyDome(MOODS.editorialDay);
  private fog = new THREE.Fog("#d2e4f0", 38, 280);

  private sets = new Map<SetId, BuiltWorldSet>();
  private actors = new Map<string, FullCharacterRig>();
  private signMesh: THREE.Mesh;
  private signTextures = new Map<string, THREE.CanvasTexture>();
  private shadowGroup = new THREE.Group();

  private spec: EpisodeSpec;
  private voiceRms: number[];

  constructor(spec: EpisodeSpec, voiceRms: number[]) {
    this.spec = spec;
    this.voiceRms = voiceRms;
    this.root.add(this.lightRig.group, this.skyDome.mesh);

    // Lazily instantiate ONLY the sets actually used by this episode (super fast!)
    const neededSets = new Set<SetId>(spec.shots.map((s) => s.set));
    for (const sid of neededSets) {
      const built = buildWorldSet(sid);
      built.group.visible = false;
      this.sets.set(sid, built);
      this.root.add(built.group);
    }

    // Lazily instantiate ONLY the actor role+slot rigs used by this episode
    for (const sh of spec.shots) {
      for (const act of sh.actors) {
        const key = `${act.role}_${act.slot}`;
        if (!this.actors.has(key)) {
          const rig = spawnFactoryActor(act.role as CastRoleId);
          rig.root.visible = false;
          this.actors.set(key, rig);
          this.root.add(rig.root);
        }
      }
    }

    // Dynamic in-world Telugu Signboard (sized safely for 35mm/50mm/65mm 9:16 framing with clean side margins!)
    this.signMesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.85, 0.96, 0.08),
      new THREE.MeshBasicMaterial({ color: "#ffffff" })
    );
    this.signMesh.userData.noInk = true;
    this.signMesh.visible = false;
    this.root.add(this.signMesh);

    // Ground contact shadows for left/center/right actor slots
    addContactShadow(this.shadowGroup, -1.05, 0.10, 1.05, 0.54, 0.42, 0.32);
    addContactShadow(this.shadowGroup, 0.0, 0.10, 1.05, 0.54, 0.42, 0.32);
    addContactShadow(this.shadowGroup, 1.05, 0.10, 1.05, 0.54, 0.42, 0.32);
    this.root.add(this.shadowGroup);
  }

  private rmsAt(f: number): number {
    if (!this.voiceRms.length) return 0;
    const i = Math.max(0, Math.min(this.voiceRms.length - 1, Math.floor(f)));
    return clamp((this.voiceRms[i] ?? 0) * 3.4, 0, 1);
  }

  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene): void {
    const shot = findShot(this.spec, f);
    const a = shot.a ?? 0;
    const b = shot.b ?? (this.spec.totalFrames || 1700);
    const df = Math.max(0, f - a);
    const dur = Math.max(1, b - a);
    const t = f / 30;
    const talk = this.rmsAt(f);

    // 1. Locked Prime Lens Camera
    const cp = shotCamPose(shot, df, dur);
    cam.position.set(cp.pos[0], cp.pos[1], cp.pos[2]);
    cam.fov = cp.fov;
    cam.up.set(0, 1, 0);
    const lookV = new THREE.Vector3(cp.look[0], cp.look[1], cp.look[2]);
    cam.lookAt(lookV);
    if (cp.roll) cam.rotateZ((cp.roll * Math.PI) / 180);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();

    // 2. Cinema Lighting & Sky Mood
    const mood = MOODS[shot.mood || "editorialDay"];
    const az = ((shot.sunAz ?? 55) * Math.PI) / 180;
    const el = ((shot.sunEl ?? 44) * Math.PI) / 180;
    const sunDir = new THREE.Vector3(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)).normalize();
    this.lightRig.applyMood(mood, lookV, sunDir);
    this.lightRig.fitShadowToCam(cam, sunDir, 44, 22);
    this.skyDome.applyMood(mood, sunDir, 1.0);
    this.fog.color.set(mood.fogCol);
    this.fog.near = mood.fogNear;
    this.fog.far = mood.fogFar;
    scene.fog = this.fog;

    // 3. Activate Current Set & Animate Living Crowd + Set Props
    let activeSet: BuiltWorldSet | undefined;
    for (const [sid, built] of this.sets.entries()) {
      const isCur = sid === shot.set;
      built.group.visible = isCur;
      if (isCur) activeSet = built;
    }

    if (activeSet) {
      activeSet.animate(t);
      const crowdMode = shot.crowd ?? "admire";
      activeSet.crowd.group.visible = crowdMode !== "none";
      if (crowdMode !== "none") {
        activeSet.crowd.update(
          f,
          crowdMode === "shock" ? (a + 10) / 30 : 999,
          [0, 1.65, 1.0],
          crowdMode === "shock" ? "cheer_to_shock" : "museum_admire"
        );
      }

      // 4. Dynamic In-World Telugu Signboard
      if (shot.signTitle) {
        const skey = `${shot.signTitle}||${shot.signLine2 || ""}||${shot.signBg || "#163b64"}`;
        let tex = this.signTextures.get(skey);
        if (!tex) {
          tex = makeTeluguSignTexture(shot.signTitle, shot.signLine2 || "", shot.signBg || "#163b64");
          this.signTextures.set(skey, tex);
        }
        const mat = this.signMesh.material as THREE.MeshBasicMaterial;
        if (mat.map !== tex) {
          mat.map = tex;
          mat.needsUpdate = true;
        }
        this.signMesh.position.set(activeSet.signPos[0], activeSet.signPos[1], activeSet.signPos[2]);
        this.signMesh.visible = true;
      } else {
        this.signMesh.visible = false;
      }
    }

    // 5. Position & Animate Shot Actors With Real Lip-Sync & Blink
    for (const rig of this.actors.values()) rig.root.visible = false;

    const slotCoords: Record<"left" | "center" | "right", { pos: [number, number, number]; yaw: number }> = {
      left: { pos: [-1.05, 0.12, 1.05], yaw: 0.38 },
      center: { pos: [0.0, 0.12, 1.05], yaw: 0.05 },
      right: { pos: [1.05, 0.12, 1.05], yaw: -0.38 },
    };

    shot.actors.forEach((act, idx) => {
      const key = `${act.role}_${act.slot}`;
      const rig = this.actors.get(key);
      if (!rig) return;
      rig.root.visible = true;
      const sc = slotCoords[act.slot] || slotCoords.center;
      const poseData = evalPose(act.pose, sc.pos, t, sc.yaw, f, a);
      rig.apply(poseData, {
        expr: act.expr,
        talk: act.talking ? talk : 0,
        sweat: Boolean(act.sweat),
        blink: autoBlink(f, idx + 1),
      });
    });
  }
}
