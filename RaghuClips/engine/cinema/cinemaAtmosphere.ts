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
};

/** Blender-Style 4-Point Cinema Lighting Rig (Key Shadow Sun + Hemisphere Sky/Ground + Cool Fill + Warm Rim) */
export function createCinemaLightRig(shadowMapSize = 2048): CinemaLightRig {
  const group = new THREE.Group();
  const hemi = new THREE.HemisphereLight("#d8ecff", "#b8906c", 1.15);
  const sun = new THREE.DirectionalLight("#fff2d6", 2.1);
  sun.castShadow = true;
  sun.shadow.mapSize.set(shadowMapSize, shadowMapSize);
  const d = 18;
  sun.shadow.camera.left = -d;
  sun.shadow.camera.right = d;
  sun.shadow.camera.top = d;
  sun.shadow.camera.bottom = -d;
  sun.shadow.bias = -0.0005;

  const fill = new THREE.DirectionalLight("#98ccff", 0.72);
  fill.position.set(-14, 10, 14);

  const rim = new THREE.DirectionalLight("#ffd892", 0.88);
  rim.position.set(10, 12, -16);

  group.add(hemi, sun, sun.target, fill, rim);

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
      sun.intensity = m.sunIntensity * 0.84;
      hemi.color.set(m.fillSky);
      hemi.groundColor.set(m.fillGround);
      hemi.intensity = m.fillIntensity * 1.48;
      rim.color.set(m.rimCol);
    },
  };
}

const SKY_VERT = `varying vec3 vDir; void main(){ vDir=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const SKY_FRAG = `
varying vec3 vDir;
uniform vec3 uZenith, uMid, uHorizon, uSunDir, uSunCol;
void main(){
  float h = clamp(vDir.y, -0.25, 1.0);
  vec3 c = h > 0.0
    ? mix(mix(uHorizon, uMid, smoothstep(0.0, 0.28, h)), uZenith, smoothstep(0.22, 0.82, h))
    : mix(uHorizon, uMid * 0.45, smoothstep(0.0, -0.25, h));
  float sd = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);
  c += uSunCol * (pow(sd, 16.0) * 0.35 + smoothstep(0.9965, 0.9992, sd) * 1.1);
  gl_FragColor = vec4(c, 1.0);
}`;

/** Procedural Multi-Stop Atmospheric Sky Dome with Sun Disc & Horizon Haze */
export function createCinemaSkyDome(): {
  mesh: THREE.Mesh;
  applyMood: (m: MoodPalette, sunDir: THREE.Vector3) => void;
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
    },
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(480, 32, 20), mat);
  mesh.userData.noInk = true;

  return {
    mesh,
    applyMood: (m, sunDir) => {
      mat.uniforms.uZenith.value.set(m.skyZenith);
      mat.uniforms.uMid.value.set(m.skyMid);
      mat.uniforms.uHorizon.value.set(m.skyHorizon);
      mat.uniforms.uSunDir.value.copy(sunDir);
      mat.uniforms.uSunCol.value.set(m.sunCol);
    },
  };
}
