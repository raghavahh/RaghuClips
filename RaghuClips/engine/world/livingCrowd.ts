// RAGHUCLIPS · LIVING SPECTATOR CROWD SYSTEM ("world/livingCrowd.ts")
// Populates harbors, streets, plazas & courtrooms with 12-28+ expressive, physics-reactive spectators!
// Spectators cheer, wave, chat, point, gasp, recoil in staggered human reaction waves, and track the
// sinking ship or disaster in real time — making every world feel alive like a feature film!
import * as THREE from "three";
import { createCharacterRig, FullCharacterRig } from "../rig/characterRig";
import type { CharacterStyle, HairStyle, HatStyle } from "../rig/outerLayers";
import {
  autoBlink,
  poseCheerVictory,
  poseConfident,
  posePanic,
  posePointUp,
  poseShrug,
  poseWhisperLean,
} from "../rig/actingLibrary";
import { addContactShadow } from "../cinema/cinemaAtmosphere";
import { crowdReactionAt } from "../cinema/physicsEngine";
import type { V3 } from "../world/camera";

export interface CrowdMemberSpec {
  pos: V3;
  facingYaw: number;
  height?: number;
  seed: number;
  style: CharacterStyle;
  calmRole: "cheer" | "point" | "chat" | "watch";
}

export interface LivingCrowd {
  group: THREE.Group;
  members: { rig: FullCharacterRig; spec: CrowdMemberSpec }[];
  /**
   * Updates all spectators with natural breathing, cheering/pointing before disaster,
   * and staggered physics shock/recoil waves + head-tracking once disaster hits!
   */
  update: (
    f: number,
    eventTimeSec: number,
    focalPoint: V3,
    mode?: "cheer_to_shock" | "deadpan_stare" | "museum_admire"
  ) => void;
}

const CROWD_COATS = [
  "#2e5c8a", "#9c3832", "#3a7254", "#b87a2c", "#5e467c",
  "#4c6878", "#8e523a", "#345e6a", "#a66442", "#465a44",
];
const CROWD_VESTS = ["#e8dcc2", "#d8c498", "#f0e6d2", "#c8b48c", "#dcd0b8"];
const CROWD_SKINS = ["#f2c8a4", "#e4b28a", "#d29a72", "#f6d4b6", "#c68860"];
const CROWD_HAIRS: HairStyle[] = [
  "shortCrop", "wavyBob", "curls", "ponytail", "pompadour", "bun", "slickBack", "braids",
];
const CROWD_HATS: HatStyle[] = [
  "none", "none", "cap", "beret", "fedora", "tricorne", "turban", "none",
];

/**
 * Spawns a rich, varied crowd of N watching spectators along a pier, plaza, or street edge.
 * Uses full RaghuClips 3-layer node rigs with contact shadows and physics reaction waves.
 */
export function createLivingCrowd(
  count: number,
  layout: (index: number, total: number, rand: () => number) => { pos: V3; facingYaw: number },
  seed = 101
): LivingCrowd {
  const group = new THREE.Group();
  let s = seed >>> 0;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };

  const members: { rig: FullCharacterRig; spec: CrowdMemberSpec }[] = [];
  const roles: CrowdMemberSpec["calmRole"][] = ["cheer", "point", "chat", "watch"];

  for (let i = 0; i < count; i++) {
    const place = layout(i, count, rand);
    const height = 1.62 + rand() * 0.24;
    const style: CharacterStyle = {
      name: `spectator_${i}`,
      role: "Spectator",
      skin: CROWD_SKINS[i % CROWD_SKINS.length],
      hairColor: i % 3 === 0 ? "#3c281c" : i % 3 === 1 ? "#6e4624" : "#221c20",
      hair: CROWD_HAIRS[i % CROWD_HAIRS.length],
      eyeColor: i % 2 === 0 ? "#2c4c6e" : "#4a3222",
      coat: CROWD_COATS[i % CROWD_COATS.length],
      coatTrim: "#e2b84c",
      shirt: CROWD_VESTS[i % CROWD_VESTS.length],
      pants: i % 2 === 0 ? "#28303e" : "#3a2e26",
      boots: "#2c1e16",
      hat: CROWD_HATS[i % CROWD_HATS.length],
      hatColor: CROWD_COATS[(i + 3) % CROWD_COATS.length],
    };

    const rig = createCharacterRig(style, { height, hipY: height * 0.405 });
    group.add(rig.root);
    addContactShadow(group, place.pos[0], place.pos[1] + 0.02, place.pos[2], 0.48, 0.36, 0.34, "#1e2638");

    members.push({
      rig,
      spec: {
        pos: place.pos,
        facingYaw: place.facingYaw,
        height,
        seed: rand() * 10 + i * 0.37,
        style,
        calmRole: roles[i % roles.length],
      },
    });
  }

  return {
    group,
    members,
    update(f, eventTimeSec, focalPoint, mode = "cheer_to_shock") {
      const t = f / 30;
      for (let i = 0; i < members.length; i++) {
        const { rig, spec } = members[i];
        const dx = focalPoint[0] - spec.pos[0];
        const dz = focalPoint[2] - spec.pos[2];
        const dist = Math.hypot(dx, dz);
        const yawToFocal = Math.atan2(dx, dz);

        if (mode === "deadpan_stare") {
          const p = i % 2 === 0
            ? poseShrug(spec.pos, t + spec.seed, yawToFocal)
            : poseConfident(spec.pos, t + spec.seed, yawToFocal);
          rig.apply(p, { expr: "deadpan", blink: autoBlink(f, i + 10) });
          continue;
        }

        if (mode === "museum_admire") {
          const p = i % 2 === 0
            ? posePointUp(spec.pos, t + spec.seed, yawToFocal)
            : poseCheerVictory(spec.pos, t + spec.seed, yawToFocal);
          rig.apply(p, { expr: "proud", blink: autoBlink(f, i + 20) });
          continue;
        }

        // Physics reaction wave: calm cheering -> sudden staggered gasp & panic!
        const rx = crowdReactionAt(t, eventTimeSec, dist, spec.seed);
        const posNow: V3 = [spec.pos[0], spec.pos[1] + rx.startleJumpY, spec.pos[2]];

        if (rx.shock01 > 0.38) {
          const p = posePanic(posNow, t + spec.seed * 0.5, yawToFocal);
          p.leanX = (p.leanX ?? 0) + rx.recoilLean;
          rig.apply(p, {
            expr: i % 3 === 0 ? "nervous" : "shock",
            sweat: rx.shock01 > 0.72 && i % 2 === 0,
            blink: autoBlink(f, i + 30),
          });
        } else {
          const yaw = spec.calmRole === "chat" ? spec.facingYaw + Math.sin(t + spec.seed) * 0.25 : yawToFocal;
          const p =
            spec.calmRole === "cheer"
              ? poseCheerVictory(posNow, t + spec.seed, yaw)
              : spec.calmRole === "point"
                ? posePointUp(posNow, t + spec.seed, yaw)
                : spec.calmRole === "chat"
                  ? poseWhisperLean(posNow, t + spec.seed, yaw)
                  : poseConfident(posNow, t + spec.seed, yaw);
          rig.apply(p, { expr: "confident", blink: autoBlink(f, i + 40) });
        }
      }
    },
  };
}
