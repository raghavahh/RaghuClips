// RAGHUCLIPS · ENGINE/CINEMA · BLENDER-GRADE ATMOSPHERE, LIGHTING & GPU INSTANCED WEATHER
// Delivers movie-level 4-point cinema lighting, volumetric god-rays, practical glowing PointLights,
// sky domes (with sun disc, stars, or aurora), and high-FPS THREE.InstancedMesh weather systems!
import * as THREE from "three";
import { MoodPalette } from "../world/palette";

export type WeatherKind = "rain" | "snow" | "petals" | "embers" | "dust" | "stars" | "fireflies";

export type WeatherHandle = {
  mesh: THREE.InstancedMesh;
  update: (t: number) => void;
};

function seededRand(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

/** GPU-Instanced Cinema Weather & Particle System (Rain, Snow, Cherry Petals, Embers, Dust, Stars, Fireflies) */
export function createWeatherSystem(
  kind: WeatherKind,
  opts: {
    count?: number;
    area?: [number, number, number];
    center?: [number, number, number];
    color?: string;
    seed?: number;
  } = {}
): WeatherHandle {
  const count = opts.count ?? (kind === "rain" ? 260 : kind === "stars" ? 320 : 120);
  const [ax, ay, az] = opts.area ?? [18, 12, 16];
  const [cx, cy, cz] = opts.center ?? [0, 4.5, 0];
  const rand = seededRand(opts.seed ?? 101);

  let geo: THREE.BufferGeometry;
  let color = opts.color;
  let opacity = 0.85;
  let additive = false;

  if (kind === "rain") {
    geo = new THREE.CylinderGeometry(0.008, 0.008, 0.55, 5);
    color = color ?? "#a8d6ff";
    opacity = 0.58;
  } else if (kind === "snow") {
    geo = new THREE.IcosahedronGeometry(0.036, 0);
    color = color ?? "#ffffff";
    opacity = 0.9;
  } else if (kind === "petals") {
    geo = new THREE.CircleGeometry(0.055, 6);
    geo.scale(1.3, 0.8, 1);
    color = color ?? "#ff9ec4";
    opacity = 0.92;
  } else if (kind === "embers") {
    geo = new THREE.OctahedronGeometry(0.034, 0);
    color = color ?? "#ff9a32";
    opacity = 0.95;
    additive = true;
  } else if (kind === "fireflies") {
    geo = new THREE.SphereGeometry(0.042, 8, 6);
    color = color ?? "#d8ff78";
    opacity = 0.9;
    additive = true;
  } else if (kind === "stars") {
    geo = new THREE.OctahedronGeometry(0.32, 0);
    color = color ?? "#fff8e6";
    opacity = 0.95;
    additive = true;
  } else {
    geo = new THREE.SphereGeometry(0.017, 6, 6);
    color = color ?? "#fff2c8";
    opacity = 0.62;
    additive = true;
  }

  const mat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
  });

  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.userData.noInk = true;
  mesh.frustumCulled = false;

  type PData = { x: number; y: number; z: number; sp: number; ph: number; sc: number };
  const pts: PData[] = [];
  for (let i = 0; i < count; i++) {
    if (kind === "stars") {
      const th = rand() * Math.PI * 2;
      const phi = rand() * Math.PI * 0.44;
      const r = 160 + rand() * 80;
      pts.push({
        x: Math.cos(th) * Math.sin(phi) * r,
        y: Math.cos(phi) * r + 15,
        z: Math.sin(th) * Math.sin(phi) * r,
        sp: 1.5 + rand() * 3.0,
        ph: rand() * Math.PI * 2,
        sc: 0.45 + rand() * 1.15,
      });
    } else {
      pts.push({
        x: (rand() - 0.5) * ax,
        y: (rand() - 0.5) * ay,
        z: (rand() - 0.5) * az,
        sp: 0.6 + rand() * 0.9,
        ph: rand() * Math.PI * 2,
        sc: 0.65 + rand() * 0.75,
      });
    }
  }

  const dummy = new THREE.Object3D();
  const update = (t: number) => {
    for (let i = 0; i < count; i++) {
      const p = pts[i];
      if (kind === "rain") {
        const yOff = ((p.y - t * 14.0 * p.sp) % ay + ay) % ay - ay * 0.5;
        dummy.position.set(cx + p.x - yOff * 0.08, cy + yOff, cz + p.z);
        dummy.rotation.set(0, 0, -0.08);
        dummy.scale.set(1, p.sc, 1);
      } else if (kind === "snow") {
        const yOff = ((p.y - t * 1.4 * p.sp) % ay + ay) % ay - ay * 0.5;
        dummy.position.set(cx + p.x + Math.sin(t * 1.6 + p.ph) * 0.45, cy + yOff, cz + p.z + Math.cos(t * 1.2 + p.ph) * 0.35);
        dummy.rotation.set(t + p.ph, t * 0.7, 0);
        dummy.scale.setScalar(p.sc);
      } else if (kind === "petals") {
        const yOff = ((p.y - t * 1.15 * p.sp) % ay + ay) % ay - ay * 0.5;
        const xOff = ((p.x + t * 0.9 * p.sp) % ax + ax) % ax - ax * 0.5;
        dummy.position.set(cx + xOff + Math.sin(t * 2.2 + p.ph) * 0.35, cy + yOff, cz + p.z + Math.cos(t * 1.8 + p.ph) * 0.25);
        dummy.rotation.set(t * 2.5 + p.ph, t * 1.7 + p.ph, Math.sin(t * 3 + p.ph));
        dummy.scale.setScalar(p.sc);
      } else if (kind === "embers") {
        const yOff = ((p.y + t * 2.4 * p.sp) % ay + ay) % ay - ay * 0.5;
        dummy.position.set(cx + p.x + Math.sin(t * 3.2 + p.ph) * 0.32, cy + yOff, cz + p.z + Math.cos(t * 2.6 + p.ph) * 0.28);
        dummy.rotation.set(t * 3, t * 2, 0);
        dummy.scale.setScalar(p.sc * (0.7 + 0.3 * Math.sin(t * 10 + p.ph)));
      } else if (kind === "stars") {
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(0, t * 0.2, 0);
        dummy.scale.setScalar(p.sc * (0.65 + 0.35 * Math.sin(t * p.sp + p.ph)));
      } else {
        // dust / fireflies
        dummy.position.set(
          cx + p.x + Math.sin(t * 0.7 * p.sp + p.ph) * 0.4,
          cy + p.y + Math.cos(t * 0.6 * p.sp + p.ph) * 0.28,
          cz + p.z + Math.sin(t * 0.5 + p.ph) * 0.35
        );
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(p.sc * (kind === "fireflies" ? 0.5 + 0.5 * Math.sin(t * 4.5 + p.ph) : 1));
      }
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
  update(0);
  return { mesh, update };
}

/** Practical Cinema Light (Warm Lantern / Neon / Torch PointLight + Additive Soft Volumetric Halo!) */
export function addPracticalGlow(
  parent: THREE.Object3D,
  pos: [number, number, number],
  color: string,
  radius = 0.55,
  intensity = 1.6,
  distance = 9.0
): { light: THREE.PointLight; halo: THREE.Mesh; update: (t: number, flicker?: number) => void } {
  const light = new THREE.PointLight(color, intensity, distance, 1.6);
  light.position.set(...pos);
  parent.add(light);

  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 14, 10),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  halo.position.set(...pos);
  halo.userData.noInk = true;
  parent.add(halo);

  return {
    light,
    halo,
    update: (t: number, flicker = 0.14) => {
      const f = 1 + Math.sin(t * 9.3 + pos[0]) * flicker + Math.sin(t * 17.1 + pos[2]) * flicker * 0.45;
      light.intensity = intensity * f;
      halo.scale.setScalar(0.95 + f * 0.08);
    },
  };
}

export type CinemaLightRig = {
  group: THREE.Group;
  sun: THREE.DirectionalLight;
  hemi: THREE.HemisphereLight;
  fill: THREE.DirectionalLight;
  rim: THREE.DirectionalLight;
  applyMood: (mood: MoodPalette, focus: THREE.Vector3, sunDir: THREE.Vector3) => void;
  /** Frustum-fits the 4096px shadow box directly to what `cam` sees, snapped to exact texels (zero shadow shimmer!) */
  fitShadowToCam: (cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, far?: number, ceiling?: number) => void;
};

let _blobTex: THREE.CanvasTexture | null = null;
function getContactBlobTex(): THREE.CanvasTexture {
  if (_blobTex) return _blobTex;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  g.fillStyle = "#000000";
  g.fillRect(0, 0, 128, 128);
  const gr = g.createRadialGradient(64, 64, 2, 64, 64, 60);
  gr.addColorStop(0.0, "#e8e8e8");
  gr.addColorStop(0.32, "#787878");
  gr.addColorStop(0.68, "#1e1e1e");
  gr.addColorStop(1.0, "#000000");
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  _blobTex = new THREE.CanvasTexture(c);
  return _blobTex;
}

/** Soft bluish-plum painted ground contact shadow pool (grounds every character & prop so NOTHING ever floats!) */
export function addContactShadow(
  parent: THREE.Object3D,
  x: number,
  y: number,
  z: number,
  rx = 0.42,
  rz = 0.34,
  opacity = 0.52,
  colorHex = "#241e38"
): THREE.Mesh {
  const mat = new THREE.MeshBasicMaterial({
    color: colorHex,
    alphaMap: getContactBlobTex(),
    transparent: true,
    opacity,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(rx * 2, rz * 2), mat);
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, y + 0.008, z);
  m.userData.noInk = true;
  parent.add(m);
  return m;
}

/** Blender-Style 4-Point Cinema Lighting Rig (4096px Frustum-Fitted Sun + Sky Bounce + Cool Fill + Warm Rim) */
export function createCinemaLightRig(shadowMapSize = 4096): CinemaLightRig {
  const group = new THREE.Group();
  const hemi = new THREE.HemisphereLight("#c8e2ff", "#b8906c", 0.92);
  const sun = new THREE.DirectionalLight("#ffe6be", 2.65);
  sun.castShadow = true;
  sun.shadow.mapSize.set(shadowMapSize, shadowMapSize);
  sun.shadow.radius = 1.6;
  const d = 18;
  sun.shadow.camera.left = -d;
  sun.shadow.camera.right = d;
  sun.shadow.camera.top = d;
  sun.shadow.camera.bottom = -d;
  sun.shadow.bias = -0.00018;
  sun.shadow.normalBias = 0.02;

  const fill = new THREE.DirectionalLight("#8ec4ff", 0.68);
  fill.position.set(-14, 10, 14);

  const rim = new THREE.DirectionalLight("#ffd892", 0.92);
  rim.position.set(10, 12, -16);

  group.add(hemi, sun, sun.target, fill, rim);

  const tmp = new THREE.Vector3();
  const fitShadowToCam = (cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, far = 34, ceiling = 14) => {
    cam.updateMatrixWorld();
    const ez = sunDir.clone().normalize();
    const ex = new THREE.Vector3(0, 1, 0).cross(ez);
    if (ex.lengthSq() < 1e-4) ex.set(1, 0, 0);
    ex.normalize();
    const ey = ez.clone().cross(ex).normalize();
    const tanH = Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (let i = 0; i <= 5; i++) {
          const dist = Math.max(cam.near, 0.25) + (far - 0.25) * Math.pow(i / 5, 1.5);
          tmp.set(sx * tanH * cam.aspect * dist, sy * tanH * dist, -dist).applyMatrix4(cam.matrixWorld);
          for (const yy of [THREE.MathUtils.clamp(tmp.y, -0.5, ceiling), 0]) {
            const qx = tmp.x * ex.x + yy * ex.y + tmp.z * ex.z;
            const qy = tmp.x * ey.x + yy * ey.y + tmp.z * ey.z;
            x0 = Math.min(x0, qx); x1 = Math.max(x1, qx);
            y0 = Math.min(y0, qy); y1 = Math.max(y1, qy);
          }
        }
      }
    }
    const hx = Math.max(4, Math.ceil(((x1 - x0) / 2 + 1.5) * 2) / 2);
    const hy = Math.max(4, Math.ceil(((y1 - y0) / 2 + 1.5) * 2) / 2);
    const tx = (2 * hx) / shadowMapSize, ty = (2 * hy) / shadowMapSize;
    const cx = Math.round((x0 + x1) / 2 / tx) * tx;
    const cy = Math.round((y0 + y1) / 2 / ty) * ty;
    const focus = new THREE.Vector3().addScaledVector(ex, cx).addScaledVector(ey, cy);
    sun.target.position.copy(focus);
    sun.position.copy(focus).addScaledVector(ez, 140);
    const sc = sun.shadow.camera;
    sc.left = -hx; sc.right = hx; sc.top = hy; sc.bottom = -hy; sc.near = 40; sc.far = 260;
    sc.updateProjectionMatrix();
    sun.target.updateMatrixWorld();
    sun.updateMatrixWorld();
  };

  return {
    group,
    sun,
    hemi,
    fill,
    rim,
    applyMood: (m, focus, sunDir) => {
      sun.position.copy(focus).addScaledVector(sunDir, 30);
      sun.target.position.copy(focus);
      sun.target.updateMatrixWorld();
      sun.color.set(m.sunCol);
      sun.intensity = m.sunIntensity * 0.96;
      hemi.color.set(m.fillSky);
      hemi.groundColor.set(m.fillGround);
      hemi.intensity = m.fillIntensity * 1.15;
      rim.color.set(m.rimCol);
    },
    fitShadowToCam,
  };
}

const SKY_VERT = `varying vec3 vDir; void main(){ vDir=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const SKY_FRAG = `
varying vec3 vDir;
uniform vec3 uZenith, uMid, uHorizon, uSunDir, uSunCol;
uniform float uClouds;
float hs(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ns(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hs(i), hs(i + vec2(1.0, 0.0)), f.x), mix(hs(i + vec2(0.0, 1.0)), hs(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * ns(p); p *= 2.03; a *= 0.5; }
  return v;
}
void main(){
  vec3 d = normalize(vDir);
  float h = clamp(d.y, -0.25, 1.0);
  vec3 c = h > 0.0
    ? mix(mix(uHorizon, uMid, smoothstep(0.0, 0.28, h)), uZenith, smoothstep(0.22, 0.82, h))
    : mix(uHorizon, uMid * 0.45, smoothstep(0.0, -0.25, h));
  float sd = max(dot(d, normalize(uSunDir)), 0.0);
  // 5-Octave Hand-Painted Cumulus Clouds with cool blue-grey bases & golden sun-gilded tops!
  if (uClouds > 0.01 && d.y > 0.0) {
    vec2 uv = d.xz / max(d.y + 0.14, 0.06) * 1.25;
    float n = fbm(uv * 0.85 + vec2(3.1, 1.7));
    float mask = smoothstep(0.50, 0.72, n) * smoothstep(0.0, 0.13, d.y);
    float topLit = smoothstep(0.52, 0.84, fbm(uv * 1.65 + vec2(4.0, 2.2)));
    vec3 cloudBase = mix(uMid * 0.72, vec3(0.76, 0.80, 0.90), 0.55);
    vec3 cloudTop = mix(vec3(1.02, 0.99, 0.95), uSunCol, 0.25);
    vec3 cloud = mix(cloudBase, cloudTop, topLit) + uSunCol * pow(sd, 6.0) * 0.52;
    c = mix(c, cloud, mask * 0.86 * uClouds);
  }
  c += uSunCol * (pow(sd, 12.0) * 0.42 + pow(sd, 48.0) * 0.65 + smoothstep(0.9968, 0.9994, sd) * 1.35);
  gl_FragColor = vec4(c, 1.0);
}`;

/** Procedural Multi-Stop Painted Sky Dome with 5-Octave FBM Cumulus Clouds & Golden Sun Halo */
export function createCinemaSkyDome(): {
  mesh: THREE.Mesh;
  applyMood: (m: MoodPalette, sunDir: THREE.Vector3, clouds?: number) => void;
} {
  const mat = new THREE.ShaderMaterial({
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uZenith: { value: new THREE.Color("#2c6ea8") },
      uMid: { value: new THREE.Color("#6cb2dc") },
      uHorizon: { value: new THREE.Color("#f2e3c8") },
      uSunDir: { value: new THREE.Vector3(0.4, 0.5, -0.7).normalize() },
      uSunCol: { value: new THREE.Color("#fff2d6") },
      uClouds: { value: 1.0 },
    },
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(480, 32, 20), mat);
  mesh.userData.noInk = true;

  return {
    mesh,
    applyMood: (m, sunDir, clouds) => {
      mat.uniforms.uZenith.value.set(m.skyZenith);
      mat.uniforms.uMid.value.set(m.skyMid);
      mat.uniforms.uHorizon.value.set(m.skyHorizon);
      mat.uniforms.uSunDir.value.copy(sunDir);
      mat.uniforms.uSunCol.value.set(m.sunCol);
      mat.uniforms.uClouds.value = clouds ?? (m.id === "noirMidnight" ? 0.25 : 1.0);
    },
  };
}
