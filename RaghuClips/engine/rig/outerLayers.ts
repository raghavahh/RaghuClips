// RAGHUCLIPS · ENGINE/RIG · TRY 2 UPGRADED LAYER 2 (SCULPTED 2.5D OUTER LAYERS) + LAYER 3 (INK HULL)
// Upgrades from Try 1 visual critique:
//  1. Sculpted Lathe 2.5D Head with tapered editorial jawline (no balloon spheres!)
//  2. Fixed hair cap swept cleanly behind forehead + sculpted bangs/sideburns/pompadour/curls ABOVE brows!
//  3. Sculpted curved Admiral Tricorne with gold-trimmed brims + crimson feather plume!
//  4. Seamless tailored double-breasted coat with winged shirt collar, clean lapel/button spacing & gold belt buckle!
//  5. Richer 2-tone cel shading + warm colored rim highlight across all 2.5D costume nodes!
import * as THREE from "three";
import { applyInkHull } from "../world/inkHull";
import { roundedBox } from "../world/builder";
import { RigDims, SkeletonNodes } from "./skeletonNodes";

export type HairStyle =
  | "pompadour"
  | "slickBack"
  | "curls"
  | "wavyBob"
  | "shortCrop"
  | "bald"
  | "ponytail"
  | "braids"
  | "mohawk"
  | "longFlow"
  | "afro"
  | "bun";

export type HatStyle =
  | "none"
  | "crown"
  | "tricorne"
  | "beret"
  | "wig"
  | "fedora"
  | "helmet"
  | "topHat"
  | "chefHat"
  | "astronautHelmet"
  | "wizardHat"
  | "cowboyHat"
  | "samuraiKabuto"
  | "hardHat"
  | "turban"
  | "cap";

export type CharacterStyle = {
  name: string;
  role: string;
  skin: string;
  hairColor: string;
  hair: HairStyle;
  eyeColor: string;
  coat: string;
  coatTrim: string;
  shirt: string;
  tie?: string;
  pants: string;
  boots: string;
  belt?: string;
  cape?: string;
  epaulettes?: string;
  scarf?: string;
  apron?: string;
  armorPlate?: string;
  hat?: HatStyle;
  hatColor?: string;
  moustache?: string;
  beard?: string;
  glasses?: boolean;
  goggles?: boolean;
  rimColor?: string;
  build?: "hero" | "broad" | "slim";
};

/** Hand-Painted Brush-Wobble Graphic-Novel Cel Material:
 *  - Soft brush-stroke shadow wobble along the terminator (never flat plastic!)
 *  - Warm sunlit side vs. cool lavender-indigo shadow split + luminous Fresnel rim + painted sheen patch! */
export function makeCelMat(color: string, rimHex = "#ffe6a8", rimPower = 2.2, rimStrength = 0.52): THREE.MeshToonMaterial {
  const data = new Uint8Array([146, 144, 168, 255, 255, 252, 246, 255]);
  const grad = new THREE.DataTexture(data, 2, 1);
  grad.minFilter = THREE.NearestFilter;
  grad.magFilter = THREE.NearestFilter;
  grad.needsUpdate = true;

  const mat = new THREE.MeshToonMaterial({ color, gradientMap: grad });
  const rimCol = new THREE.Color(rimHex);
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uRimCol = { value: rimCol };
    sh.uniforms.uRimPow = { value: rimPower };
    sh.uniforms.uRimStr = { value: rimStrength };
    sh.fragmentShader =
      "uniform vec3 uRimCol; uniform float uRimPow, uRimStr;\n" +
      sh.fragmentShader.replace(
        "#include <dithering_fragment>",
        `{
          vec3 n = normalize(vNormal);
          vec3 v = normalize(vViewPosition);
          vec3 keyL = normalize(vec3(0.45, 0.68, 0.58));
          // Silky-smooth painterly warm-to-cool shift & subtle brush-edge softening (ZERO face striping!)
          float brush = 0.025 * sin(vNormal.x * 4.5 + vNormal.y * 3.5);
          float nl = dot(n, keyL) + brush;
          float paintTone = smoothstep(-0.25, 0.50, nl);
          gl_FragColor.rgb *= mix(vec3(0.86, 0.87, 0.96), vec3(1.05, 1.02, 0.98), paintTone);
          // Soft top-lit painterly highlight patch
          vec3 h = normalize(v + keyL);
          float sheen = smoothstep(0.88, 0.96, dot(n, h));
          gl_FragColor.rgb += (gl_FragColor.rgb * 0.28 + vec3(0.10, 0.09, 0.07)) * sheen * 0.34;
          // Crisp colored graphic-novel Fresnel rim light
          float fres = pow(1.0 - abs(dot(n, v)), uRimPow);
          gl_FragColor.rgb += uRimCol * smoothstep(0.42, 0.72, fres) * uRimStr;
        }
        #include <dithering_fragment>`
      );
  };
  mat.customProgramCacheKey = () => `rc_paintcel3_${rimHex}`;
  return mat;
}

/** Builds a silky-smooth 28-point spline sculpted 2.5D head via LatheGeometry — ZERO angular faceting! */
function buildSculptedHeadGeo(r: number): THREE.BufferGeometry {
  const ctrl = [
    new THREE.Vector2(0.002, -r * 1.05),     // soft chin tip
    new THREE.Vector2(r * 0.44, -r * 0.94),  // jawline curve
    new THREE.Vector2(r * 0.78, -r * 0.64),  // lower cheek
    new THREE.Vector2(r * 0.96, -r * 0.16),  // full cheek
    new THREE.Vector2(r * 1.00, r * 0.26),   // temple
    new THREE.Vector2(r * 0.90, r * 0.68),   // forehead curve
    new THREE.Vector2(r * 0.56, r * 0.96),   // crown
    new THREE.Vector2(0.002, r * 1.04),      // crown apex
  ];
  const curve = new THREE.SplineCurve(ctrl);
  const pts = curve.getPoints(28).map((p) => new THREE.Vector2(Math.max(0.002, p.x), p.y));
  const g = new THREE.LatheGeometry(pts, 32);
  g.scale(0.98, 1.0, 0.80);
  g.computeVertexNormals();
  return g;
}

/** Builds a seamless tailored coat silhouette (flared coat-tails -> cinched waist -> broad shoulders!) */
function buildTailoredCoatGeo(torsoLen: number, wMul: number): THREE.BufferGeometry {
  const ctrl = [
    new THREE.Vector2(0.22 * wMul, -0.18),          // flared coat hem
    new THREE.Vector2(0.185 * wMul, -0.02),         // hip flare
    new THREE.Vector2(0.155 * wMul, 0.08),          // cinched waist
    new THREE.Vector2(0.182 * wMul, torsoLen * 0.55),
    new THREE.Vector2(0.215 * wMul, torsoLen * 0.92), // broad chest
    new THREE.Vector2(0.175 * wMul, torsoLen * 1.04), // shoulder slope
    new THREE.Vector2(0.002, torsoLen * 1.06),        // collar neck closure
  ];
  const curve = new THREE.SplineCurve(ctrl);
  const pts = curve.getPoints(20).map((p) => new THREE.Vector2(Math.max(0.002, p.x), p.y));
  const g = new THREE.LatheGeometry(pts, 28);
  g.scale(1.16, 1.0, 0.62);
  g.computeVertexNormals();
  return g;
}

const addMesh = (
  parent: THREE.Object3D,
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  pos: [number, number, number] = [0, 0, 0],
  rot: [number, number, number] = [0, 0, 0],
  scale: [number, number, number] = [1, 1, 1]
) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(...pos);
  m.rotation.set(...rot);
  m.scale.set(...scale);
  m.castShadow = true;
  m.receiveShadow = false; // Keeps cel-shaded 2.5D character faces & coats 100% silky-smooth (zero shadow acne!) while casting crisp 4096px shadows onto the ground!
  parent.add(m);
  return m;
};

export function attachOuterLayers(nodes: SkeletonNodes, d: RigDims, s: CharacterStyle) {
  const wMul = s.build === "broad" ? 1.16 : s.build === "slim" ? 0.88 : 1.0;
  const rim = s.rimColor ?? "#ffe4a0";

  const skinM = makeCelMat(s.skin, rim, 2.6, 0.36);
  const hairM = makeCelMat(s.hairColor, rim, 2.4, 0.28);
  const coatM = makeCelMat(s.coat, rim, 2.3, 0.38);
  const coatLiteM = makeCelMat(s.coat, "#ffffff", 2.0, 0.45);
  const trimM = makeCelMat(s.coatTrim, "#fff4c8", 2.1, 0.42);
  const shirtM = makeCelMat(s.shirt, "#ffffff", 3.0, 0.22);
  const pantsM = makeCelMat(s.pants, rim, 2.8, 0.22);
  const bootsM = makeCelMat(s.boots, rim, 2.8, 0.2);

  // ---- 1. SEAMLESS TAILORED 2.5D LATHE COAT (Zero chest/waist seam!) ----
  addMesh(nodes.pelvis, buildTailoredCoatGeo(d.torsoLen, wMul), coatM, [0, 0, 0]);
  // Crisp inner dress shirt + winged collar + tie + tailored lapels!
  addMesh(nodes.chest, roundedBox(0.115, 0.18, 0.04, 0.014), shirtM, [0, -0.055, 0.105]);
  for (const side of [-1, 1]) {
    addMesh(nodes.chest, roundedBox(0.068, 0.05, 0.036, 0.012), shirtM, [side * 0.052, 0.032, 0.10], [0, 0, side * -0.35]);
    addMesh(nodes.chest, roundedBox(0.085, 0.20, 0.036, 0.014), coatLiteM, [side * 0.082, -0.065, 0.11], [0, 0, side * 0.24]);
  }
  if (s.tie) {
    const tieM = makeCelMat(s.tie, rim, 2.5, 0.22);
    addMesh(nodes.chest, roundedBox(0.038, 0.17, 0.026, 0.01), tieM, [0, -0.075, 0.122]);
  }
  // Cleanly spaced double-breasted brass buttons (below lapels, above belt!)
  for (const bx of [-0.056, 0.056]) {
    for (const by of [-0.19, -0.27]) {
      addMesh(nodes.chest, new THREE.SphereGeometry(0.018, 10, 8), trimM, [bx, by, 0.122]);
    }
  }
  // Waist belt + metallic buckle wrapping seamlessly around cinched waist!
  if (s.belt) {
    const beltM = makeCelMat(s.belt, rim, 2.6, 0.25);
    addMesh(nodes.pelvis, new THREE.CylinderGeometry(0.165 * wMul, 0.172 * wMul, 0.066, 24), beltM, [0, 0.07, 0], [0, 0, 0], [1.18, 1, 0.66]);
    addMesh(nodes.pelvis, roundedBox(0.086, 0.078, 0.044, 0.014), trimM, [0, 0.07, 0.118]);
  }
  // Gold shoulder epaulettes with brass trim
  if (s.epaulettes) {
    const epM = makeCelMat(s.epaulettes, "#fff6cc", 2.0, 0.45);
    for (const side of [-1, 1]) {
      addMesh(nodes.chest, new THREE.SphereGeometry(0.072, 16, 12), epM, [side * (d.shoulderW + 0.005), 0.032, 0], [0, 0, side * -0.18], [1.3, 0.48, 0.92]);
    }
  }
  // Articulated Royal Mantle Cape on `nodes.capeMount`
  if (s.cape) {
    const capeM = makeCelMat(s.cape, rim, 2.4, 0.32);
    addMesh(nodes.capeMount, roundedBox(0.52 * wMul, 0.98, 0.048, 0.02), capeM, [0, -0.48, -0.03], [0.12, 0, 0]);
    addMesh(nodes.chest, new THREE.TorusGeometry(0.145, 0.034, 10, 20), shirtM, [0, 0.045, -0.02], [Math.PI * 0.48, 0, 0]);
  }
  // Optional Scarf wrapped around neck + trailing tail
  if (s.scarf) {
    const scM = makeCelMat(s.scarf, rim, 2.5, 0.28);
    addMesh(nodes.chest, new THREE.TorusGeometry(0.125, 0.042, 10, 20), scM, [0, 0.055, 0.01], [Math.PI * 0.48, 0, 0]);
    addMesh(nodes.chest, roundedBox(0.085, 0.26, 0.032, 0.012), scM, [0.06, -0.10, 0.13], [0.05, 0, -0.12]);
  }
  // Optional Craft/Chef/Barista Apron
  if (s.apron) {
    const apM = makeCelMat(s.apron, "#ffffff", 2.8, 0.22);
    addMesh(nodes.pelvis, roundedBox(0.32 * wMul, 0.48, 0.04, 0.014), apM, [0, -0.04, 0.125]);
    addMesh(nodes.chest, roundedBox(0.20 * wMul, 0.22, 0.035, 0.012), apM, [0, -0.10, 0.128]);
  }
  // Optional Sculpted V-Tapered Knight / Samurai / Sci-Fi Chest Cuirass + Gold Crest + Layered Pauldrons!
  if (s.armorPlate) {
    const armM = makeCelMat(s.armorPlate, "#ffffff", 1.8, 0.58);
    // Contoured upper breastplate + tapered waist fauld + raised collar gorget + central gold crest!
    addMesh(nodes.chest, roundedBox(0.40 * wMul, 0.22, 0.17, 0.065), armM, [0, -0.07, 0.055]);
    addMesh(nodes.chest, roundedBox(0.32 * wMul, 0.16, 0.15, 0.052), armM, [0, -0.22, 0.05]);
    addMesh(nodes.chest, new THREE.TorusGeometry(0.125, 0.032, 10, 18), trimM, [0, 0.035, 0.01], [Math.PI * 0.48, 0, 0]);
    addMesh(nodes.chest, new THREE.OctahedronGeometry(0.058, 0), trimM, [0, -0.10, 0.155], [0, 0, 0], [0.85, 1.25, 0.45]);
    for (const side of [-1, 1]) {
      addMesh(nodes.chest, new THREE.SphereGeometry(0.098, 16, 12), armM, [side * (d.shoulderW + 0.015), 0.02, 0], [0, 0, side * -0.22], [1.22, 0.82, 1.05]);
      addMesh(nodes.chest, new THREE.TorusGeometry(0.078, 0.016, 8, 16), trimM, [side * (d.shoulderW + 0.015), -0.01, 0], [Math.PI * 0.46, side * 0.22, 0]);
    }
  }

  // ---- 2. SEAMLESS TAPERED SLEEVED ARMS + CUFFS + ARTICULATED HANDS ----
  for (const [sh, el, wr, side] of [[nodes.shoulderL, nodes.elbowL, nodes.wristL, -1], [nodes.shoulderR, nodes.elbowR, nodes.wristR, 1]] as const) {
    // Broad shoulder cap blending seamlessly into chest yoke
    addMesh(sh, new THREE.SphereGeometry(0.072 * wMul, 16, 12), coatM, [0, 0.005, 0]);
    addMesh(sh, new THREE.CylinderGeometry(0.064 * wMul, 0.052 * wMul, d.upperArm, 16), coatM, [0, -d.upperArm * 0.5, 0]);
    addMesh(el, new THREE.SphereGeometry(0.052 * wMul, 14, 10), coatM, [0, 0, 0]);
    addMesh(el, new THREE.CylinderGeometry(0.052 * wMul, 0.042 * wMul, d.foreArm, 16), coatM, [0, -d.foreArm * 0.5, 0]);
    addMesh(el, new THREE.CylinderGeometry(0.048 * wMul, 0.047 * wMul, 0.046, 16), trimM, [0, -d.foreArm + 0.025, 0]);
    // Articulated sculpted hand + thumb
    addMesh(wr, roundedBox(0.064, 0.088, 0.05, 0.022), skinM, [0, -0.042, 0.01]);
    addMesh(wr, new THREE.SphereGeometry(0.025, 10, 8), skinM, [-side * 0.034, -0.03, 0.025]);
  }

  // ---- 3. TAILORED TROUSERS + SCULPTED HEELED BOOTS ----
  for (const [hp, kn, ft] of [[nodes.hipL, nodes.kneeL, nodes.footL], [nodes.hipR, nodes.kneeR, nodes.footR]] as const) {
    addMesh(hp, new THREE.CylinderGeometry(0.078 * wMul, 0.062 * wMul, d.thigh, 16), pantsM, [0, -d.thigh * 0.5, 0]);
    addMesh(kn, new THREE.SphereGeometry(0.062 * wMul, 14, 10), pantsM, [0, 0, 0]);
    addMesh(kn, new THREE.CylinderGeometry(0.062 * wMul, 0.048 * wMul, d.shin, 16), pantsM, [0, -d.shin * 0.5, 0]);
    addMesh(ft, roundedBox(0.106, d.footH * 1.15, 0.22, 0.032), bootsM, [0, 0, 0.035]);
  }

  // ---- 4. NECK + SCULPTED LATHE 2.5D HEAD + EARS + CLEAN FOREHEAD HAIRLINES + SCULPTED HATS ----
  addMesh(nodes.neck, new THREE.CylinderGeometry(0.056, 0.064, d.neckLen + 0.06, 16), skinM, [0, d.neckLen * 0.5, 0]);
  addMesh(nodes.head, buildSculptedHeadGeo(d.headR), skinM, [0, 0, 0]);
  for (const side of [-1, 1]) {
    addMesh(nodes.head, new THREE.SphereGeometry(0.044, 14, 10), skinM, [side * (d.headR * 0.94), -0.01, -0.01], [0, 0, side * 0.14], [0.62, 1.12, 0.62]);
  }

  // CLEAN BACK/CROWN HAIR CAP (Swept cleanly ABOVE forehead & brows — ZERO Zorro-mask overlap!!)
  if (s.hair !== "bald" && s.hat !== "wig") {
    // Rear & top skull hair dome tilted back (-0.62 rad) so forehead & eyes sit 100% on warm sunlit skin!
    addMesh(
      nodes.hairMount,
      new THREE.SphereGeometry(d.headR * 1.07, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.46),
      hairM,
      [0, 0.032, -0.038],
      [-0.62, 0, 0],
      [0.98, 1.02, 0.86]
    );
    // Crisp sculpted sideburns framing temples cleanly
    for (const side of [-1, 1]) {
      addMesh(nodes.hairMount, roundedBox(0.042, 0.12, 0.085, 0.018), hairM, [side * (d.headR * 0.91), 0.055, -0.012]);
    }
    if (s.hair === "pompadour") {
      // Sculpted layered editorial quiff (swept organic crest + temple fade — zero boxy bricks!)
      addMesh(nodes.hairMount, new THREE.SphereGeometry(d.headR * 1.05, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.46), hairM, [0, 0.04, -0.025], [-0.40, 0, 0], [0.98, 1.0, 0.86]);
      addMesh(nodes.hairMount, new THREE.SphereGeometry(0.115, 18, 14), hairM, [-0.04, d.headR * 0.86, 0.045], [0.1, 0, 0.18], [1.28, 0.72, 1.08]);
      addMesh(nodes.hairMount, new THREE.SphereGeometry(0.105, 18, 14), hairM, [0.07, d.headR * 0.92, 0.065], [-0.15, 0, -0.22], [1.25, 0.78, 1.12]);
      addMesh(nodes.hairMount, new THREE.SphereGeometry(0.08, 16, 12), hairM, [0.145, d.headR * 0.78, 0.04], [0, 0, -0.35], [0.95, 0.72, 0.95]);
    } else if (s.hair === "curls") {
      // Layered sculpted curls sitting high along hairline ABOVE eyebrows!
      for (const [cx, cy, cz, r] of [[-0.14, 0.18, 0.04, 0.072], [-0.04, 0.225, 0.055, 0.082], [0.07, 0.215, 0.05, 0.080], [0.15, 0.165, 0.035, 0.068]] as const) {
        addMesh(nodes.hairMount, new THREE.SphereGeometry(r, 14, 12), hairM, [cx, cy, cz]);
      }
    } else if (s.hair === "wavyBob") {
      // Full chic sculpted wavy bob: lush crown volume + side-swept bangs + curved temple waves!
      addMesh(nodes.hairMount, new THREE.SphereGeometry(d.headR * 1.09, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.50), hairM, [0, 0.035, -0.02], [-0.28, 0, 0], [1.03, 1.04, 0.92]);
      // Side-swept bangs sitting cleanly above eyebrows
      addMesh(nodes.hairMount, new THREE.SphereGeometry(0.115, 18, 14), hairM, [-0.085, d.headR * 0.72, 0.095], [0, 0, 0.28], [1.35, 0.56, 0.85]);
      addMesh(nodes.hairMount, new THREE.SphereGeometry(0.095, 18, 14), hairM, [0.095, d.headR * 0.68, 0.092], [0, 0, -0.32], [1.22, 0.54, 0.82]);
      // Tapered flowing shoulder waves curving cleanly along cheeks & back
      for (const side of [-1, 1]) {
        addMesh(nodes.hairMount, new THREE.SphereGeometry(0.085, 16, 12), hairM, [side * 0.185, 0.05, -0.02], [0, 0, side * 0.18], [0.78, 1.48, 0.95]);
        addMesh(nodes.hairMount, new THREE.SphereGeometry(0.088, 16, 12), hairM, [side * 0.175, -0.10, -0.045], [0, 0, side * -0.14], [0.85, 1.25, 0.95]);
      }
      addMesh(nodes.hairMount, new THREE.SphereGeometry(0.165, 18, 14), hairM, [0, -0.05, -0.125], [0, 0, 0], [1.22, 1.15, 0.72]);
    } else if (s.hair === "ponytail") {
      addMesh(nodes.hairMount, new THREE.SphereGeometry(d.headR * 1.06, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.48), hairM, [0, 0.035, -0.02], [-0.30, 0, 0], [1.0, 1.02, 0.9]);
      addMesh(nodes.hairMount, new THREE.SphereGeometry(0.095, 16, 12), hairM, [-0.05, d.headR * 0.72, 0.088], [0, 0, 0.25], [1.3, 0.55, 0.85]);
      addMesh(nodes.hairMount, new THREE.SphereGeometry(0.09, 16, 12), hairM, [0, 0.06, -0.24], [0.35, 0, 0], [0.85, 1.75, 0.85]);
      addMesh(nodes.hairMount, new THREE.TorusGeometry(0.045, 0.015, 8, 16), trimM, [0, 0.14, -0.20], [Math.PI * 0.4, 0, 0]);
    } else if (s.hair === "bun") {
      // Smooth sculpted royal crown + chic sweeping side-part bangs + high sculpted back chignon bun!
      addMesh(nodes.hairMount, new THREE.SphereGeometry(d.headR * 1.08, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.48), hairM, [0, 0.042, -0.025], [-0.36, 0, 0], [1.02, 1.03, 0.90]);
      addMesh(nodes.hairMount, new THREE.SphereGeometry(0.10, 16, 12), hairM, [0, d.headR * 0.96, -0.15]);
      addMesh(nodes.hairMount, new THREE.SphereGeometry(0.11, 18, 14), hairM, [-0.08, d.headR * 0.76, 0.088], [0, 0, 0.28], [1.32, 0.52, 0.85]);
      addMesh(nodes.hairMount, new THREE.SphereGeometry(0.095, 18, 14), hairM, [0.09, d.headR * 0.72, 0.085], [0, 0, -0.32], [1.20, 0.50, 0.82]);
    } else if (s.hair === "braids") {
      addMesh(nodes.hairMount, new THREE.SphereGeometry(d.headR * 1.06, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.48), hairM, [0, 0.035, -0.02], [-0.30, 0, 0], [1.0, 1.02, 0.9]);
      for (const side of [-1, 1]) {
        for (let k = 0; k < 4; k++) {
          addMesh(nodes.hairMount, new THREE.SphereGeometry(0.048 - k * 0.004, 12, 10), hairM, [side * 0.19, 0.02 - k * 0.085, -0.03]);
        }
      }
    } else if (s.hair === "mohawk") {
      for (let k = 0; k < 5; k++) {
        addMesh(nodes.hairMount, new THREE.ConeGeometry(0.055, 0.16, 10), hairM, [0, d.headR * 0.96 - k * 0.02, 0.07 - k * 0.06], [-0.25 - k * 0.18, 0, 0]);
      }
    } else if (s.hair === "longFlow") {
      addMesh(nodes.hairMount, new THREE.SphereGeometry(d.headR * 1.08, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.50), hairM, [0, 0.035, -0.02], [-0.26, 0, 0], [1.02, 1.04, 0.92]);
      addMesh(nodes.hairMount, roundedBox(0.36, 0.52, 0.14, 0.06), hairM, [0, -0.18, -0.12]);
      for (const side of [-1, 1]) {
        addMesh(nodes.hairMount, roundedBox(0.09, 0.42, 0.12, 0.04), hairM, [side * 0.19, -0.12, -0.02]);
      }
    } else if (s.hair === "afro") {
      addMesh(nodes.hairMount, new THREE.SphereGeometry(d.headR * 1.32, 22, 16), hairM, [0, 0.11, -0.07], [0, 0, 0], [1.08, 0.98, 0.96]);
    } else if (s.hair === "shortCrop" || s.hair === "slickBack") {
      if (s.hat === "crown") {
        // Regal swept royal side-parted hairline neatly below crown rim!
        addMesh(nodes.hairMount, new THREE.SphereGeometry(d.headR * 1.04, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.40), hairM, [0, 0.048, -0.022], [-0.42, 0, 0], [0.98, 1.0, 0.85]);
        addMesh(nodes.hairMount, roundedBox(0.24, 0.055, 0.12, 0.024), hairM, [0.02, d.headR * 0.72, 0.082], [-0.15, 0, -0.10]);
      } else {
        addMesh(nodes.hairMount, roundedBox(0.27, 0.075, 0.16, 0.035), hairM, [0.01, d.headR * 0.82, 0.055], [-0.18, 0, -0.06]);
      }
    }
  }

  // SCULPTED 3D HEADWEAR ON `nodes.hatMount`!
  if (s.hat === "crown") {
    const goldM = makeCelMat("#f5c43b", "#fff8c8", 2.0, 0.45);
    const velM = makeCelMat("#9e1c2b", rim, 2.5, 0.25);
    addMesh(nodes.hatMount, new THREE.CylinderGeometry(0.16, 0.145, 0.085, 22), goldM, [0, 0.05, 0]);
    addMesh(nodes.hatMount, new THREE.SphereGeometry(0.135, 16, 12), velM, [0, 0.072, 0], [0, 0, 0], [1, 0.58, 0.9]);
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 - Math.PI * 0.5;
      addMesh(nodes.hatMount, new THREE.ConeGeometry(0.04, 0.12, 10), goldM, [Math.cos(a) * 0.145, 0.13, Math.sin(a) * 0.125]);
      addMesh(nodes.hatMount, new THREE.SphereGeometry(0.022, 10, 8), makeCelMat(k % 2 === 0 ? "#d93232" : "#2484d8", "#fff", 2.2, 0.3), [Math.cos(a) * 0.155, 0.052, Math.sin(a) * 0.135]);
    }
  } else if (s.hat === "tricorne") {
    // Sculpted Curved Admiral Tricorne: smooth crown + arched turned-up front/side brims + gold rim trim + crimson cockade!
    const hatM = makeCelMat(s.hatColor ?? "#1b2b4d", rim, 2.4, 0.32);
    const goldM = makeCelMat("#f2c444", "#fff6cc", 2.0, 0.45);
    addMesh(nodes.hatMount, new THREE.SphereGeometry(0.195, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), hatM, [0, 0.02, -0.01], [0, 0, 0], [1.05, 0.85, 0.92]);
    // Sweeping front upturned peak brim (curved arched brim!)
    addMesh(nodes.hatMount, roundedBox(0.46, 0.145, 0.055, 0.025), hatM, [0, 0.10, 0.13], [-0.26, 0, 0]);
    // Gold lace trim piping along the arched tricorne top edge
    addMesh(nodes.hatMount, roundedBox(0.47, 0.028, 0.062, 0.012), goldM, [0, 0.165, 0.142], [-0.26, 0, 0]);
    // Upturned left & right swept side brims
    for (const side of [-1, 1]) {
      addMesh(nodes.hatMount, roundedBox(0.06, 0.135, 0.34, 0.024), hatM, [side * 0.21, 0.085, -0.01], [0, side * 0.22, side * 0.24]);
    }
    // Crimson royal cockade + white plume feather!
    addMesh(nodes.hatMount, new THREE.CylinderGeometry(0.036, 0.036, 0.025, 16), makeCelMat("#d93232", "#fff", 2.4, 0.25), [0, 0.105, 0.162], [Math.PI / 2, 0, 0]);
    addMesh(nodes.hatMount, new THREE.SphereGeometry(0.045, 12, 10), shirtM, [0.14, 0.20, 0.05], [0, 0, -0.45], [0.6, 2.2, 0.5]);
  } else if (s.hat === "beret") {
    const berM = makeCelMat(s.hatColor ?? "#543b30", rim, 2.6, 0.28);
    addMesh(nodes.hatMount, new THREE.SphereGeometry(0.24, 20, 14), berM, [-0.03, 0.095, -0.01], [0, 0, 0.18], [1.14, 0.38, 1.0]);
  } else if (s.hat === "wig") {
    const wigM = makeCelMat("#f2eee8", "#ffffff", 2.6, 0.25);
    addMesh(nodes.hatMount, new THREE.SphereGeometry(0.21, 20, 14), wigM, [0, 0.05, -0.02], [0, 0, 0], [1.05, 0.65, 0.9]);
    for (const side of [-1, 1]) {
      for (const wy of [-0.04, -0.14, -0.24]) {
        addMesh(nodes.hatMount, new THREE.SphereGeometry(0.072, 14, 10), wigM, [side * 0.21, wy, -0.01]);
      }
    }
  } else if (s.hat === "fedora") {
    const fedM = makeCelMat(s.hatColor ?? "#363042", rim, 2.5, 0.3);
    addMesh(nodes.hatMount, new THREE.CylinderGeometry(0.30, 0.31, 0.028, 24), fedM, [0, 0.04, 0.01], [0.06, 0, 0], [1.05, 1, 0.96]);
    addMesh(nodes.hatMount, new THREE.CylinderGeometry(0.16, 0.19, 0.14, 20), fedM, [0, 0.11, 0.0], [0.06, 0, 0]);
    addMesh(nodes.hatMount, new THREE.CylinderGeometry(0.185, 0.192, 0.032, 20), trimM, [0, 0.065, 0.0], [0.06, 0, 0]);
  } else if (s.hat === "topHat") {
    const topM = makeCelMat(s.hatColor ?? "#1d1a26", rim, 2.4, 0.32);
    addMesh(nodes.hatMount, new THREE.CylinderGeometry(0.28, 0.29, 0.026, 24), topM, [0, 0.035, 0]);
    addMesh(nodes.hatMount, new THREE.CylinderGeometry(0.185, 0.17, 0.28, 22), topM, [0, 0.18, 0]);
    addMesh(nodes.hatMount, new THREE.CylinderGeometry(0.178, 0.175, 0.042, 22), trimM, [0, 0.07, 0]);
  } else if (s.hat === "chefHat") {
    const chM = makeCelMat("#faf8f2", "#ffffff", 2.8, 0.22);
    addMesh(nodes.hatMount, new THREE.CylinderGeometry(0.18, 0.175, 0.12, 20), chM, [0, 0.08, 0]);
    for (const [cx, cy, cz, r] of [[-0.08, 0.19, 0.02, 0.11], [0.08, 0.19, 0.02, 0.11], [0, 0.22, -0.02, 0.125], [0, 0.18, 0.08, 0.10]] as const) {
      addMesh(nodes.hatMount, new THREE.SphereGeometry(r, 14, 12), chM, [cx, cy, cz]);
    }
  } else if (s.hat === "wizardHat") {
    const wzM = makeCelMat(s.hatColor ?? "#2c2266", rim, 2.4, 0.35);
    addMesh(nodes.hatMount, new THREE.CylinderGeometry(0.36, 0.37, 0.028, 24), wzM, [0, 0.03, 0]);
    addMesh(nodes.hatMount, new THREE.ConeGeometry(0.19, 0.44, 20), wzM, [0, 0.24, -0.02], [-0.14, 0, 0.10]);
    addMesh(nodes.hatMount, new THREE.CylinderGeometry(0.19, 0.195, 0.04, 20), trimM, [0, 0.06, 0]);
  } else if (s.hat === "cowboyHat") {
    const cwM = makeCelMat(s.hatColor ?? "#6e4628", rim, 2.5, 0.3);
    addMesh(nodes.hatMount, new THREE.CylinderGeometry(0.35, 0.36, 0.025, 24), cwM, [0, 0.04, 0], [0.04, 0, 0], [1.12, 1, 0.92]);
    addMesh(nodes.hatMount, new THREE.CylinderGeometry(0.15, 0.185, 0.15, 20), cwM, [0, 0.12, 0]);
    addMesh(nodes.hatMount, new THREE.CylinderGeometry(0.185, 0.19, 0.032, 20), trimM, [0, 0.065, 0]);
  } else if (s.hat === "samuraiKabuto") {
    const kbM = makeCelMat(s.hatColor ?? "#26222c", "#fff0c8", 2.0, 0.44);
    const goldM = makeCelMat("#f2c444", "#fff6cc", 2.0, 0.48);
    addMesh(nodes.hatMount, new THREE.SphereGeometry(0.215, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.58), kbM, [0, 0.02, -0.01]);
    addMesh(nodes.hatMount, roundedBox(0.42, 0.14, 0.18, 0.02), kbM, [0, -0.05, -0.14], [0.22, 0, 0]);
    // Iconic crescent gold maedate crest!
    for (const side of [-1, 1]) {
      addMesh(nodes.hatMount, roundedBox(0.035, 0.24, 0.025, 0.01), goldM, [side * 0.09, 0.19, 0.17], [0, 0, side * -0.45]);
    }
    addMesh(nodes.hatMount, new THREE.SphereGeometry(0.038, 12, 10), goldM, [0, 0.12, 0.18]);
  } else if (s.hat === "helmet") {
    const hlM = makeCelMat(s.hatColor ?? "#788496", "#ffffff", 1.9, 0.52);
    addMesh(nodes.hatMount, new THREE.SphereGeometry(0.215, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.58), hlM, [0, 0.02, 0]);
    addMesh(nodes.hatMount, roundedBox(0.055, 0.16, 0.28, 0.02), makeCelMat("#c62c2c", rim, 2.4, 0.3), [0, 0.21, -0.02]);
  } else if (s.hat === "astronautHelmet") {
    // Pixar-style clear bubble space helmet: white collar ring + sleek rear shell + crystal-clear glass dome showing character face!
    const spM = makeCelMat("#eef3f8", "#ffffff", 2.2, 0.35);
    const visM = new THREE.MeshPhysicalMaterial({ color: "#b8ecff", roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.24, depthWrite: false });
    addMesh(nodes.hatMount, new THREE.TorusGeometry(0.20, 0.036, 12, 24), spM, [0, -0.38, 0], [Math.PI / 2, 0, 0]);
    addMesh(nodes.hatMount, new THREE.SphereGeometry(0.285, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.44), spM, [0, -0.16, -0.05], [-0.95, 0, 0]);
    const visor = addMesh(nodes.hatMount, new THREE.SphereGeometry(0.278, 22, 16), visM, [0, -0.17, 0.01]);
    visor.userData.noInk = true;
    visor.castShadow = false;
  } else if (s.hat === "hardHat") {
    const hhM = makeCelMat(s.hatColor ?? "#f2b824", "#fff4c0", 2.1, 0.42);
    addMesh(nodes.hatMount, new THREE.SphereGeometry(0.21, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.54), hhM, [0, 0.02, 0]);
    addMesh(nodes.hatMount, roundedBox(0.26, 0.025, 0.14, 0.01), hhM, [0, 0.035, 0.16]);
    addMesh(nodes.hatMount, roundedBox(0.05, 0.06, 0.28, 0.018), hhM, [0, 0.19, 0]);
  } else if (s.hat === "turban") {
    const tbM = makeCelMat(s.hatColor ?? "#c63c44", rim, 2.5, 0.32);
    addMesh(nodes.hatMount, new THREE.SphereGeometry(0.23, 20, 14), tbM, [0, 0.09, -0.01], [0, 0, 0], [1.08, 0.72, 1.02]);
    addMesh(nodes.hatMount, new THREE.SphereGeometry(0.04, 12, 10), trimM, [0, 0.12, 0.20]);
  } else if (s.hat === "cap") {
    const cpM = makeCelMat(s.hatColor ?? "#2a4e88", rim, 2.5, 0.3);
    addMesh(nodes.hatMount, new THREE.SphereGeometry(0.205, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), cpM, [0, 0.02, 0]);
    addMesh(nodes.hatMount, roundedBox(0.24, 0.022, 0.16, 0.01), cpM, [0, 0.035, 0.16], [0.1, 0, 0]);
  }
  // Optional Brass Goggles resting on forehead/hat!
  if (s.goggles) {
    const ggM = makeCelMat("#d89c36", "#fff4c0", 2.0, 0.45);
    const glM = makeCelMat("#74d8ff", "#ffffff", 2.0, 0.5);
    for (const side of [-1, 1]) {
      addMesh(nodes.hatMount, new THREE.TorusGeometry(0.048, 0.014, 10, 16), ggM, [side * 0.065, 0.04, 0.18]);
      addMesh(nodes.hatMount, new THREE.CylinderGeometry(0.042, 0.042, 0.018, 14), glM, [side * 0.065, 0.04, 0.176], [Math.PI / 2, 0, 0]);
    }
  }
  // Optional Full Sculpted Beard on Head Chin
  if (s.beard) {
    const bdM = makeCelMat(s.beard, rim, 2.6, 0.25);
    addMesh(nodes.head, new THREE.SphereGeometry(d.headR * 0.72, 16, 12), bdM, [0, -d.headR * 0.74, 0.065], [0, 0, 0], [1.05, 0.85, 0.72]);
  }

  // ---- LAYER 3: UNIFIED SMOOTH-NORMAL INVERTED-HULL INK OUTLINE ----
  applyInkHull(nodes.root, { width: 0.014, min: 1.8, max: 4.6 });
}
