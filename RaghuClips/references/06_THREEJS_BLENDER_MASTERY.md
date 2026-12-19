# 06 · A–Z THREE.JS BLENDER-LEVEL CINEMA MASTERY (500 PROPS · 200 CAST · 20 SETS)

> This manual teaches every AI agent how to push **Pure Three.js** to **feature-film / near-Blender visual quality** inside RaghuClips — zero external `.glb` downloads, zero raw untextured primitives, zero flat stick figures.

---

## 1. Blender → Pure Three.js Feature Mapping

| Blender Feature | RaghuClips Pure Three.js Equivalent | Module |
| :--- | :--- | :--- |
| **Subdivision / Sculpted Curves** | `LatheGeometry` + `SplineCurve` (28-pt silky heads, coats, vases, rockets), beveled `roundedBox`, `CatmullRomCurve3` + `TubeGeometry` | `engine/world/builder.ts`, `engine/rig/outerLayers.ts` |
| **Shader-to-RGB + ColorRamp** | 2-band & 3-band `DataTexture` `MeshToonMaterial` + custom Fresnel rim + crisp specular band (`makeToonRimMat`, `makeMetalMat`) | `engine/cinema/cinemaMaterials.ts` |
| **Procedural Noise / Wood / Stone** | 1024px deterministic canvas textures + triplanar world-space UV mapping (`paintedWood`, `paintedStone`, `paintedPlaster`, `paintedTile`) | `engine/world/painted.ts` |
| **Freestyle / Grease Pencil Ink** | Smooth-averaged normal inverted-hull ink shader (`applyInkHull`, colored `#1a1326` — never muddy `#000000`) | `engine/world/inkHull.ts` |
| **Animated Shader Nodes** | Custom GLSL `ShaderMaterial`s for live ocean (`Sea`), fire flames, molten lava, hologram scanlines, aurora ribbons & water jets | `engine/cinema/cinemaMaterials.ts`, `engine/world/sea.ts` |
| **Geometry Nodes / Particle Instancing** | Zero-overhead GPU `THREE.InstancedMesh` weather systems (`rain`, `snow`, `petals`, `embers`, `dust`, `stars`, `fireflies`) | `engine/cinema/cinemaAtmosphere.ts` |
| **4-Point Studio Lighting + Practicals** | Key Sun (`2048px PCFSoftShadowMap`) + Hemisphere bounce + Cool Fill + Warm Rim + flickering `PointLight` halos + volumetric god-rays | `engine/cinema/cinemaAtmosphere.ts`, `engine/world/setcraft.ts` |
| **Armature + 2-Bone IK + Path Follow** | Connected `THREE.Group` hierarchy (`pelvis→spine→chest→neck→head`, `shoulder→elbow→wrist→hand`, `hip→knee→ankle→foot`) + analytic IK + `walkAlongPath` / `runAlongPath` | `engine/rig/skeletonNodes.ts`, `engine/cinema/motionSystem.ts` |
| **Asset Browser (Props, Cast, Sets)** | **500 precoded animated props** (`spawnProp`), **200 precoded named characters** (`spawnCast`), **20 movie-level 4-plane locations** (`buildLocation`) | `propCatalog500.ts`, `castRoster200.ts`, `locationLibrary.ts` |

---

## 2. Instant 1-Line APIs for Every Episode

### A. Spawn Any of the 20 Movie-Level 3D Locations
```ts
import { buildLocation, LOCATION_IDS } from "./engine";

const set = buildLocation("royalThroneHall");
// Also available:
// "noirCityAlley" | "samuraiTempleCourtyard" | "orbitalSpaceStation"
// "royalGalleonDeck" | "europeanCafePlaza" | "victorianLab" | "ancientRomanForum"
// "wildWestMainStreet" | "bankVaultHeist" | "submarineControlRoom" | "clockworkTrainStation"
// "medievalCastleCourtyard" | "arcticExpeditionCamp" | "tropicalPirateCove"
// "courtroomDrama" | "japaneseArcadeStreet" | "mineShaftTunnel" | "museumGallery" | "volcanoForge"

scene.add(set.group);
// Inside per-frame update(f, cam):
set.update(f / 30, f, cam);
```

### B. Spawn Any of the 200 Precoded Named Characters (10 Genres × 20)
```ts
import { spawnCast, listCastByGenre, CAST_COUNT } from "./engine";
// CAST_COUNT === 200 across:
// "historical" | "urban" | "science" | "nautical" | "ancient"
// "western" | "noir" | "everyday" | "scifi" | "fantasy"

const samurai = spawnCast("samurai_kenji");
const astro = spawnCast("astro_valentina");
const spy = spawnCast("agent_valerie");
const wizard = spawnCast("wizard_merlin");
scene.add(samurai.root, astro.root, spy.root, wizard.root);
```
Every character supports **12 sculpted hairstyles** (`pompadour`, `slickBack`, `curls`, `wavyBob`, `shortCrop`, `bald`, `ponytail`, `braids`, `mohawk`, `longFlow`, `afro`, `bun`), **16 sculpted 3D hats** (`crown`, `tricorne`, `beret`, `wig`, `fedora`, `helmet`, `topHat`, `chefHat`, `astronautHelmet`, `wizardHat`, `cowboyHat`, `samuraiKabuto`, `hardHat`, `turban`, `cap`), plus `cape`, `scarf`, `apron`, `armorPlate`, `goggles`, `glasses`, `beard`, and `moustache`!

### C. Spawn Any of the 500 Precoded Animated Props (10 Categories × 50)
```ts
import { spawnProp, searchProps, listPropsByCategory, PROP_COUNT } from "./engine";
// PROP_COUNT === 500 across:
// "nautical" | "urban" | "palace" | "science" | "nature"
// "interior" | "industrial" | "ancient" | "food" | "cinema"

const throne = spawnProp("golden_throne", { pos: [0, 0, -4.5], scale: 1.15 });
const neon = spawnProp("neon_bar_sign", { pos: [-3, 3.2, -2], rotY: Math.PI / 2 });
const coil = spawnProp("tesla_coil", { pos: [2.2, 0, -2.6] });

// Attach any prop directly to a character's moving hand node!
const katana = spawnProp("katana_stand", { scale: 0.72 });
samurai.attachToNode("handR", katana.group, [0, -0.04, 0.05]);
```

### D. Choreograph Any of the 25 IK Movements & Spline Walk/Run Paths
```ts
import {
  poseConfident, posePointUp, posePointSide, poseHoldProp, posePanic,
  poseShrug, poseWhisperLean, poseWalk, poseRun, poseSneak, poseJump,
  poseSit, poseBow, poseSalute, poseSwordSwing, poseAimProp,
  poseTypeKeyboard, poseWriteNotes, poseDrinkCup, poseCarryBox,
  poseFacepalm, poseDoubleTake, poseCheerVictory, poseCollapseDefeat,
  poseGavelSlam, blendPose, autoBlink, walkAlongPath, runAlongPath, lookAtTarget,
} from "./engine";

// Example: Detective Mira walks smoothly along a curve while looking at a clue, ZERO foot-slide!
const walkPose = walkAlongPath(
  [[-2.5, 0, 1.8], [-1.0, 0, 1.0], [0.2, 0, 0.6]],
  t, 3.2,
  { lookAt: [1.5, 1.2, -1.5] }
);
mira.apply(walkPose, { expr: "scheming", talk: rms, blink: autoBlink(f, 2) });
```

---

## 3. Blender-Level Visual Craft Rules (Non-Negotiable)

1. **Always Use `ACESFilmicToneMapping` + `SRGBColorSpace` + `PCFSoftShadowMap (2048px)`:**
   - Never render raw linear WebGL. Set `renderer.toneMapping = THREE.ACESFilmicToneMapping`, `renderer.toneMappingExposure = 1.08`, `renderer.shadowMap.type = THREE.PCFSoftShadowMap`.
2. **Never Leave Unlit Black Shadows on Characters:**
   - Always drive lighting through `createCinemaLightRig()` (`sun` key + `hemi` sky/ground bounce >= `1.1` + cool `fill` + warm `rim`), so shadow sides stay rich cool indigo/amber instead of dead black!
3. **Never Leave Static Air:**
   - Every location must have at least 1 living atmospheric layer (`createWeatherSystem`: dust motes, rain streaks, sakura petals, falling snow, embers, or starfield) + 1–2 diagonal volumetric `addGodRay()` shafts or `addPracticalGlow()` practical lights.
4. **Prevent Silhouettes & Tangents:**
   - Space foreground actors at least `0.95m` apart in X when standing side-by-side (`CLEAR >= 5cm` enforced by `contacts.ts`).
   - Never place a vertical spire, fountain spout, or lamp pole directly behind a character's head center — offset background landmarks into the open negative space between actors!
5. **Prevent Foot Slide on Moving Actors:**
   - Always use `walkAlongPath()` / `runAlongPath()` which ties `walkPhase` directly to exact curve arc-length distance traveled (`distTraveled / strideLen`).
6. **Check Performance:**
   - Never spawn 300 separate `THREE.Mesh` particles for rain/snow/petals/stars — always use `THREE.InstancedMesh` (`createWeatherSystem`) so 2K (`1440×2560`) renders stay at ~1.4 s/frame!
