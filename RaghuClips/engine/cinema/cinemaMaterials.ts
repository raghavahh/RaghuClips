// RAGHUCLIPS · ENGINE/CINEMA · BLENDER-GRADE PROCEDURAL THREE.JS MATERIALS & GLSL SHADERS
// Brings Blender's Shader-to-RGB ColorRamp, anisotropic metallic specular strips, Fresnel rim lighting,
// stylized translucent glass, and animated GLSL magma/hologram/fire/aurora shaders directly into Pure Three.js.
import * as THREE from "three";

const gradCache = new Map<string, THREE.DataTexture>();

function makeStepGradient(stops: number[]): THREE.DataTexture {
  const key = stops.join("_");
  const hit = gradCache.get(key);
  if (hit) return hit;
  const data = new Uint8Array(stops.length * 4);
  for (let i = 0; i < stops.length; i++) {
    const v = Math.max(0, Math.min(255, Math.round(stops[i])));
    data[i * 4] = v;
    data[i * 4 + 1] = Math.round(v * 0.99);
    data[i * 4 + 2] = Math.min(255, Math.round(v * 1.04)); // subtle cool shadow tint!
    data[i * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, stops.length, 1);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  gradCache.set(key, tex);
  return tex;
}

export type ToonRimOpts = {
  bands?: 2 | 3;
  rimHex?: string;
  rimPower?: number;
  rimStrength?: number;
  specStrength?: number;
  specSharpness?: number;
  emissive?: string;
  emissiveIntensity?: number;
};

/** 2-band or 3-band Graphic-Novel Cel Shader with Fresnel Rim + crisp specular highlight */
export function makeToonRimMat(color: string, opts: ToonRimOpts = {}): THREE.MeshToonMaterial {
  const bands = opts.bands ?? 3;
  const grad = bands === 3 ? makeStepGradient([118, 188, 255]) : makeStepGradient([148, 255]);
  const mat = new THREE.MeshToonMaterial({
    color,
    gradientMap: grad,
    emissive: opts.emissive ? new THREE.Color(opts.emissive) : new THREE.Color(0x000000),
    emissiveIntensity: opts.emissiveIntensity ?? 0,
  });

  const rimCol = new THREE.Color(opts.rimHex ?? "#ffe6a8");
  const rimPow = opts.rimPower ?? 2.5;
  const rimStr = opts.rimStrength ?? 0.36;
  const specStr = opts.specStrength ?? 0.16;
  const specSharp = opts.specSharpness ?? 28.0;

  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uRimCol = { value: rimCol };
    sh.uniforms.uRimPow = { value: rimPow };
    sh.uniforms.uRimStr = { value: rimStr };
    sh.uniforms.uSpecStr = { value: specStr };
    sh.uniforms.uSpecSharp = { value: specSharp };
    sh.fragmentShader =
      "uniform vec3 uRimCol; uniform float uRimPow, uRimStr, uSpecStr, uSpecSharp;\n" +
      sh.fragmentShader.replace(
        "#include <dithering_fragment>",
        `{
          vec3 n = normalize(vNormal);
          vec3 v = normalize(vViewPosition);
          float fres = pow(1.0 - abs(dot(n, v)), uRimPow);
          gl_FragColor.rgb += uRimCol * smoothstep(0.42, 0.72, fres) * uRimStr;
          vec3 h = normalize(v + normalize(vec3(0.45, 0.75, 0.55)));
          float sp = smoothstep(0.75, 0.85, pow(max(dot(n, h), 0.0), uSpecSharp));
          gl_FragColor.rgb += vec3(1.0, 0.98, 0.92) * sp * uSpecStr;
        }
        #include <dithering_fragment>`
      );
  };
  mat.customProgramCacheKey = () => `rc_toon_${bands}_${opts.rimHex ?? "def"}_${specStr.toFixed(2)}`;
  return mat;
}

/** Stylized Brushed Metal Shader (Brass, Gold, Forged Steel, Chrome, Copper) with sharp highlight band! */
export function makeMetalMat(color: string, rimHex = "#fff4cc"): THREE.MeshToonMaterial {
  return makeToonRimMat(color, {
    bands: 3,
    rimHex,
    rimPower: 2.0,
    rimStrength: 0.48,
    specStrength: 0.52,
    specSharpness: 42.0,
  });
}

/** Luminous Practical Material (Lantern Glass, Neon Sign Tube, Laser Beam, Glowing Rune, Hologram) */
export function makeEmissiveMat(color: string, opacity = 1.0): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({
    color,
    transparent: opacity < 1,
    opacity,
    side: THREE.DoubleSide,
  });
}

/** Stylized Translucent Cinema Glass (Astronaut Visor, Lab Beaker, Crystal, Display Case, Ice) */
export function makeGlassMat(color = "#9be4ff", opacity = 0.44): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    transparent: true,
    opacity,
    roughness: 0.12,
    metalness: 0.05,
    reflectivity: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
}

export type AnimatedShaderKind = "fire" | "lava" | "hologram" | "aurora" | "waterJet";

export type CinemaShaderHandle = {
  mat: THREE.ShaderMaterial;
  update: (t: number) => void;
};

/** Custom GLSL Procedural Animated Cinema Shaders (Zero textures needed — 100% Pure Three.js GLSL!) */
export function makeAnimatedShaderMat(
  kind: AnimatedShaderKind,
  primaryHex = "#ff7a22",
  secondaryHex = "#ffe868"
): CinemaShaderHandle {
  const uTime = { value: 0 };
  const uColA = { value: new THREE.Color(primaryHex) };
  const uColB = { value: new THREE.Color(secondaryHex) };

  const vert = `
    varying vec2 vUv;
    varying vec3 vPos;
    varying vec3 vNorm;
    uniform float uTime;
    void main() {
      vUv = uv;
      vNorm = normalize(normalMatrix * normal);
      vec3 p = position;
      ${kind === "fire" ? "p.x += sin(p.y * 9.0 - uTime * 9.0) * 0.06 * uv.y; p.z += cos(p.y * 7.0 - uTime * 8.0) * 0.05 * uv.y;" : ""}
      ${kind === "waterJet" ? "p.x += sin(p.y * 12.0 - uTime * 11.0) * 0.025;" : ""}
      vPos = p;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }
  `;

  let fragBody = "";
  if (kind === "fire") {
    fragBody = `
      float n = sin(vUv.x * 14.0 + uTime * 7.0) * cos(vUv.y * 10.0 - uTime * 11.0) * 0.5 + 0.5;
      float band = step(0.32, (1.0 - vUv.y) * 0.85 + n * 0.35);
      vec3 col = mix(uColA, uColB, smoothstep(0.15, 0.72, (1.0 - vUv.y) + n * 0.25));
      float alpha = clamp((1.0 - vUv.y * 0.88) * (0.65 + 0.35 * band), 0.0, 0.96);
      gl_FragColor = vec4(col, alpha);
    `;
  } else if (kind === "lava") {
    fragBody = `
      float w = sin(vUv.x * 16.0 + uTime * 1.6) * sin(vUv.y * 16.0 - uTime * 1.2);
      float crust = smoothstep(-0.25, 0.45, w + sin((vUv.x + vUv.y) * 22.0 + uTime) * 0.4);
      vec3 col = mix(vec3(0.16, 0.07, 0.08), mix(uColA, uColB, crust), smoothstep(0.1, 0.8, crust));
      gl_FragColor = vec4(col, 1.0);
    `;
  } else if (kind === "hologram") {
    fragBody = `
      float scan = 0.65 + 0.35 * sin(vUv.y * 90.0 - uTime * 12.0);
      float pulse = 0.85 + 0.15 * sin(uTime * 5.0);
      vec3 col = mix(uColA, uColB, scan * 0.5);
      gl_FragColor = vec4(col * pulse, 0.68 * scan);
    `;
  } else if (kind === "aurora") {
    fragBody = `
      float wave = sin(vUv.x * 12.0 + uTime * 1.2) * 0.5 + sin(vUv.x * 23.0 - uTime * 0.9) * 0.3;
      float ribbon = exp(-pow((vUv.y - 0.5 + wave * 0.18) * 4.5, 2.0));
      vec3 col = mix(uColA, uColB, clamp(vUv.x + wave * 0.2, 0.0, 1.0));
      gl_FragColor = vec4(col, ribbon * 0.72);
    `;
  } else {
    // waterJet
    fragBody = `
      float streak = 0.5 + 0.5 * sin(vUv.y * 28.0 - uTime * 16.0 + sin(vUv.x * 14.0));
      vec3 col = mix(uColA, uColB, smoothstep(0.45, 0.85, streak));
      gl_FragColor = vec4(col, 0.82);
    `;
  }

  const frag = `
    varying vec2 vUv;
    varying vec3 vPos;
    varying vec3 vNorm;
    uniform float uTime;
    uniform vec3 uColA;
    uniform vec3 uColB;
    void main() {
      ${fragBody}
    }
  `;

  const mat = new THREE.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: frag,
    uniforms: { uTime, uColA, uColB },
    transparent: kind !== "lava",
    side: THREE.DoubleSide,
    depthWrite: kind === "lava",
  });

  return {
    mat,
    update: (t: number) => {
      uTime.value = t;
    },
  };
}
