# Reference 03 — 21 Coded Animated Props & 4-Plane Setcraft (`RaghuClips`)

> **ZERO LOW-POLY. ZERO EMPTY WALLS. ZERO BARE FLOORS. ZERO EMPTY HORIZONS.**
> Every single 3D prop and set piece in `RaghuClips` is coded with beveled smooth geometry, hand-painted triplanar textures, harmonized color tokens, crisp corner-sealed ink outlines, exact contact anchors, and living procedural animation!

---

## 1. Strict 5-Law `CodedProp` Contract (`engine/world/props.ts`)

Every prop (built-in or custom episode prop) MUST return:
```ts
export type CodedProp = {
  group: THREE.Group;
  anchors: Record<string, [number, number, number]>; // Local contact points for checkers/contacts.ts
  animate: (t: number, f?: number) => void;          // Deterministic living animation
};
```
1. **Smooth Geometry (`SmoothBuilder`):** Use `b.box(..., r = 0.025)` (`RoundedBoxGeometry`), `LatheGeometry` (`24+` segs), `CylinderGeometry` (`16–24` segs), `SphereGeometry` (`16–22` segs) — NEVER sharp raw boxes or low-poly faceted cones!
2. **Painted Surfaces (`painted.ts`):** Use `paintedWood` (planks, nails, knots, seam bump), `paintedStone` (ashlar blocks / strata), `paintedTile`, `paintedPlaster`, `paintedMetal`, or `flatPaint` — zero external image downloads needed!
3. **Palette Harmony (`palette.ts`):** Pull colors from `SWATCH` and set `HULL_INK.color.set(MOODS[mood].ink)` per shot.
4. **Crisp Ink Outlines (`inkHull.ts`):** Call `applyInkHull(group, { width, min, max })` ONCE after building. Mark glowing cores, flames, water jets, god-rays, dust motes, and distant ratlines with `mesh.userData.noInk = true`.
5. **Named Contact Anchors (`contacts.ts`):** Export exact local coordinates (`top`, `seat`, `gripRight`, `muzzle`, `counter`) derived mathematically from the prop's dimensions.

---

## 2. Complete Built-In Coded Prop Catalog (21 Props in `engine/world/props.ts`)

| Category | Coded Prop Functions | Built-In Animations & Anchors |
| :--- | :--- | :--- |
| **Nautical & Maritime** | `propShipWheel`, `propCannonCarriage`, `propBarrel`, `propCrate`, `propAnchor`, `propLantern` | Spinning helm wheel, cannon `.recoil(k)`, swinging/pulsing HDR lantern, `gripRight`/`muzzle`/`top` |
| **Palace & Interior** | `propRoyalThrone`, `propColumn`, `propBookshelf`, `propCutawayBox` | Fluted stone columns, colorful library volumes, reusable 2.5D cross-section cutaway frame |
| **City, Street & Café** | `propStreetLamp`, `propWoodenBench`, `propMarketStall`, `propCafeTable`, `propTavernSign`, `propFountain`, `propEditorialTree` | Swinging tavern sign, animated fountain water jet, swaying street lamp lantern, breathing organic foliage |
| **Node-Mounted Hand Props** | `propSpyglass`, `propBlueprintScroll`, `propRoyalScepter`, `propGavel` | Attach directly to `rig.attachToNode("handR", prop.group)` with `0 cm` gap! |

---

## 3. The 4-Plane Background & Depth Law

Every single shot MUST populate all **4 depth planes** visible inside the vertical `9:16` frame:
1. **Plane 1 — Foreground Lens Frame (`0.6 – 2.2 m`):** Coiled deck rope (`Ropes.coil`), steering wheel rim, grocery shelf edge, stone column edge, café table corner, or streetlamp post framing the bottom/side border.
2. **Plane 2 — Hero Stage (`2.2 – 5.8 m`):** Node-rigged `CharacterRig` heroes (`35–55%` frame height) + readable high-DPI in-world documents/blueprints/signs (`makeReadableCard`).
3. **Plane 3 — Midground Architecture (`5.5 – 18 m`):** Ribbed crimson bulwarks + cannons + billowing backlit `buildAnimatedCloth` sails, OR vaulted stone halls with `addArchedWindow` + `addHeraldicBanner`, OR stocked supermarket aisles / cobblestone European storefronts!
4. **Plane 4 — Horizon & Living Atmosphere (`18 – 140 m`):** Live GLSL `Sea` (buoyancy + wakes + comma strokes), flanking rocky sea-stacks topped with `propEditorialTree`, distant city silhouettes, **diagonal volumetric god-rays (`addGodRay`)**, curling 3D storm wave walls (`buildCurlingWaveWall`), and drifting golden `THREE.Points` dust/spray motes!
