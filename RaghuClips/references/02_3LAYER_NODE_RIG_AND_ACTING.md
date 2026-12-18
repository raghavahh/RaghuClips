# Reference 02 — Pure Three.js 3-Layer Node Rig & Procedural Acting (`RaghuClips`)

> **ZERO Tall-Tale White-Circle Stick Figures. ZERO Flat Cardboard Cutouts.**
> Every character is a connected Three.js `Object3D` skeleton hierarchy wearing smooth sculpted 2.5D graphic-novel outer costume layers wrapped in a unified mood-synced colored ink outline!

---

## 1. The 3-Layer Connected Node Architecture (`engine/rig/`)

```text
Layer 1: skeletonNodes.ts  -> Connected THREE.Group bone tree + analytic 2-bone IK (solveIK2)
  root
  └── pelvis (hipY, walkBob, hip twist)
      ├── spine (lower leanX/leanZ)
      │   └── chest (upper lean + living breath)
      │       ├── neck -> head
      │       │   ├── faceMount  (curved 2.5D faceRig.ts canvas: irises, brows, sweat, VOICE_RMS lip-sync)
      │       │   ├── hairMount  (sculpted 3D hair dome, sideburns, curls, pompadour, wavyBob)
      │       │   └── hatMount   (sculpted crown, curved feathered tricorne, beret, wig, fedora)
      │       ├── capeMount      (articulated flowing velvet cape + ermine collar)
      │       ├── shoulderL -> elbowL -> wristL -> handL   (2-bone IK arm + prop socket!)
      │       └── shoulderR -> elbowR -> wristR -> handR   (2-bone IK arm + prop socket!)
      ├── hipL -> kneeL -> ankleL -> footL                 (2-bone IK planted leg, 0.0mm slide!)
      └── hipR -> kneeR -> ankleR -> footR                 (2-bone IK planted leg, 0.0mm slide!)

Layer 2: outerLayers.ts    -> 28-pt spline Lathe head, seamless tailored Lathe coat, winged collar,
                              lapels, brass buttons, belt buckle, cuffs, boots, shaded with makeCelMat()!
Layer 3: inkHull.ts        -> applyInkHull(nodes.root, { width: 0.014, min: 1.8, max: 4.6 })
```

---

## 2. One-Line Character Creation & Node-Attached Hand Props

```ts
import {
  CAST_ROSTER, createCharacterRig, propSpyglass, propBlueprintScroll,
  poseHoldProp, poseWhisperLean, autoBlink
} from "../../RaghuClips/engine";

// 1. Spawn a named cast member (or pass a custom CharacterStyle!)
const henrik = createCharacterRig(CAST_ROSTER.henrik);
const spyglass = propSpyglass().group;
spyglass.rotation.set(-0.25, 0.35, 0);
henrik.attachToNode("handR", spyglass, [0, -0.04, 0.04]);
scene.add(henrik.root);

// 2. Drive every frame deterministically (pure function of frame f!)
henrik.apply(
  poseHoldProp([0.65, deckY, 1.4], f / 30, -0.25, 0.3),
  { expr: "confident", talk: VOICE_RMS[f], blink: autoBlink(f, 1), lookX: -0.15 }
);
```

---

## 3. Procedural Acting Library (`engine/rig/actingLibrary.ts`)

Never leave characters frozen like plastic statues! Combine `actingLibrary.ts` poses with `blendPose(poseA, poseB, u)`:

| Helper | Best Used For | Key Visual Signal |
| :--- | :--- | :--- |
| `poseConfident(pos, t, turn)` | Narrator intro, hero standing tall | Slight chest lift, steady breathing, hand near hip |
| `posePointUp(pos, t, turn)` | *"Aha!"*, *"Wait a second..."*, punchlines | Raised right forearm pulsing subtly on beat |
| `posePointSide(pos, t, turn, side)` | Introducing a prop, map, or second actor | Arm extended + head turned toward subject |
| `poseHoldProp(pos, t, turn, raise)` | Holding spyglass, scroll, scepter, gavel | Clean forward grip keeping prop inside 9:16 safe frame |
| `posePanic(pos, t, turn)` | Storms, crashes, sudden disasters | Both arms flung up shaking + torso leaned back + `sweat: true` |
| `poseShrug(pos, t, turn)` | Deadpan sarcasm (*"Nope."*, *"Nobody guilty."*) | Palms turned out + tilted head + `expr: "deadpan"` |
| `poseWhisperLean(pos, t, turn, dir)` | Anxious warnings, conspiracies | Forward torso lean + sideways shifty gaze + `expr: "nervous"` |
| `poseWalk(pos, t, turn, speed)` | Striding across deck/street | Analytic 2-bone IK planted walk cycle (`0 mm` foot slide!) |
| `poseGavelSlam(pos, f, hitFrame)` | Courtroom gavel / table slam | 12-frame anticipation wind-up -> 4-frame strike -> elastic settle! |

---

## 4. Acting Directing Laws
1. **Anticipation -> Strike -> Settle:** Every physical action winds up `6–12 frames` before the spoken hit, strikes `0–2 frames` before the word/SFX transient, and settles cleanly.
2. **Never Freeze a Face:** Always pass `blink: autoBlink(f, seed)` and `breathe: f / 30`.
3. **True Audio-RMS Lip-Sync:** Pass `talk: VOICE_RMS[f]` ONLY to the character currently speaking (keep listeners at `talk: 0` reacting with `expr` & `lookX`!).
4. **3-Point Painterly Lighting Law:** Always light characters with **Key Sun + Hemisphere (`1.15+`) + Cool Fill (`#98ccff`) + Warm Rim (`M.rimCol`)**, and set `castShadow = false` on overhead sails/roofs so harsh black shadows NEVER blotch across a character's face!
5. **X-Ray Rig Verification:** Call `rig.setDebug(true)` on frame 0 during dev to visually inspect every cyan joint node and gold bone connection!
