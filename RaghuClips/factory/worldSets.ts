// RaghuClips 100-Episode Factory — 12 Rich Distinct Cinema-Grade 3D World Sets
import * as THREE from "three";
import {
  applyInkHull,
  createLivingCrowd,
  LivingCrowd,
  makeEmissiveMat,
  makeMetalMat,
  makeToonRimMat,
  paintedPlaster,
  paintedStone,
  paintedTile,
  paintedWood,
  SmoothBuilder,
} from "../engine";
import type { SetId } from "./types";

export interface BuiltWorldSet {
  group: THREE.Group;
  crowd: LivingCrowd;
  signPos: [number, number, number];
  animate: (t: number) => void;
}

export function makeTeluguSignTexture(
  title: string,
  line2: string,
  bg = "#163b64",
  border = "#ffd44a"
): THREE.CanvasTexture {
  const w = 920;
  const h = 300;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  g.strokeStyle = border;
  g.lineWidth = 14;
  g.strokeRect(12, 12, w - 24, h - 24);
  g.textAlign = "center";
  g.textBaseline = "middle";

  const fitFont = (txt: string, maxPx: number, maxW: number): number => {
    let sz = maxPx;
    while (sz > 26) {
      g.font = `900 ${sz}px 'Noto Sans Telugu', 'Nirmala UI', 'Gautami', sans-serif`;
      if (g.measureText(txt).width <= maxW) break;
      sz -= 4;
    }
    return sz;
  };

  if (line2) {
    const s1 = fitFont(title, 54, w - 84);
    g.font = `900 ${s1}px 'Noto Sans Telugu', 'Nirmala UI', 'Gautami', sans-serif`;
    g.fillStyle = "#ffd84d";
    g.fillText(title, w / 2, 102);

    const s2 = fitFont(line2, 44, w - 84);
    g.font = `900 ${s2}px 'Noto Sans Telugu', 'Nirmala UI', 'Gautami', sans-serif`;
    g.fillStyle = "#ffffff";
    g.fillText(line2, w / 2, 206);
  } else {
    const s1 = fitFont(title, 60, w - 84);
    g.font = `900 ${s1}px 'Noto Sans Telugu', 'Nirmala UI', 'Gautami', sans-serif`;
    g.fillStyle = "#fff8e4";
    g.fillText(title, w / 2, 152);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function buildWorldSet(id: SetId): BuiltWorldSet {
  const group = new THREE.Group();
  const anims: ((t: number) => void)[] = [];
  let signPos: [number, number, number] = [0, 3.35, -3.1];
  let crowdY = 0.08;
  let crowdZ = -1.6;

  const sb = new SmoothBuilder();

  switch (id) {
    case "indian_village": {
      sb.box(34, 0.4, 34, paintedStone({ base: "#c8aa82", seed: 101 }), 0, -0.2, 0, 0);
      sb.box(22, 0.16, 12, paintedTile({ a: "#e4d6be", b: "#d4c4a8", grout: "#9c8d76", metres: 1.8, count: 4 }), 0, 0.04, -1.2, 0.02);
      // Warm Indian ochre village homes with arches + pitched terracotta roofs
      for (const [hx, col] of [[-5.6, "#e8c89c"], [0, "#f2dca8"], [5.6, "#f4e2c2"]] as [number, string][]) {
        sb.box(4.6, 3.2, 3.4, paintedPlaster(col, 3), hx, 1.68, -5.2, 0.05);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(3.5, 1.45, 4), makeToonRimMat("#b84a2c"));
        roof.rotation.y = Math.PI / 4;
        roof.position.set(hx, 3.95, -5.2);
        applyInkHull(roof, { width: 0.015 });
        group.add(roof);
        // Arch doorway
        const arch = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.2, 0.2), makeToonRimMat("#463020"));
        arch.position.set(hx, 1.18, -3.48);
        group.add(arch);
      }
      // Lush village trees
      for (const tx of [-8.8, 8.8]) {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 2.8, 10), makeToonRimMat("#6c4424"));
        trunk.position.set(tx, 1.4, -3.6);
        const canopy = new THREE.Mesh(new THREE.SphereGeometry(1.65, 14, 12), makeToonRimMat("#3c8442"));
        canopy.position.set(tx, 3.4, -3.6);
        applyInkHull(trunk, { width: 0.012 });
        applyInkHull(canopy, { width: 0.015 });
        group.add(trunk, canopy);
      }
      signPos = [0, 2.95, -2.52];
      break;
    }

    case "coastal_harbor": {
      // Wooden harbor pier + animated turquoise sea + stylized sailing warship!
      sb.box(22, 0.45, 9.5, paintedWood({ base: "#7c5432", seed: 102 }), 0, -0.1, 1.2, 0.03);
      for (let bx = -5; bx <= 5; bx += 2.5) {
        sb.box(0.32, 0.9, 0.32, makeToonRimMat("#4c321c"), bx, 0.52, -3.2, 0.02);
      }
      const sea = new THREE.Mesh(new THREE.PlaneGeometry(60, 40, 20, 14), makeToonRimMat("#206c8a"));
      sea.rotation.x = -Math.PI / 2;
      sea.position.set(0, -0.35, -18);
      group.add(sea);

      // Stylized tall sailing ship gently rocking on the sea!
      const ship = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.8, 2.2), makeToonRimMat("#7a4626"));
      hull.position.y = 0.7;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(5.7, 0.35, 2.25), makeToonRimMat("#f4c438"));
      stripe.position.y = 1.2;
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 6.2, 10), makeToonRimMat("#543018"));
      mast.position.y = 4.2;
      const sail = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.8, 0.18), makeToonRimMat("#fff4dc"));
      sail.position.set(0, 4.6, 0.3);
      ship.add(hull, stripe, mast, sail);
      applyInkHull(ship, { width: 0.018 });
      ship.position.set(0, -0.2, -9.8);
      group.add(ship);

      anims.push((t) => {
        ship.rotation.z = Math.sin(t * 1.4) * 0.07;
        ship.position.y = -0.2 + Math.sin(t * 2.1) * 0.16;
        sea.position.y = -0.35 + Math.sin(t * 2.4) * 0.06;
      });
      signPos = [0, 3.6, -3.5];
      break;
    }

    case "royal_palace": {
      sb.box(26, 0.4, 26, paintedTile({ a: "#f2e6d0", b: "#e0cfb4", grout: "#a69272", metres: 1.8, count: 4 }), 0, -0.2, 0, 0);
      sb.box(22, 8.2, 0.8, paintedPlaster("#d8b88c", 4), 0, 4.1, -5.2, 0.06);
      // Crimson royal carpet
      sb.box(3.4, 0.06, 12, makeToonRimMat("#9e1c24"), 0, 0.04, 0.5, 0.01);
      // Gilded columns
      for (const px of [-4.6, -2.6, 2.6, 4.6]) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 6.6, 14), makeToonRimMat("#f0e4cc"));
        col.position.set(px, 3.3, -4.2);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.36, 1.0), makeMetalMat("#e8b838", 0.25, 0.85));
        cap.position.set(px, 6.6, -4.2);
        applyInkHull(col, { width: 0.014 });
        applyInkHull(cap, { width: 0.012 });
        group.add(col, cap);
      }
      // Golden throne
      sb.box(2.0, 0.5, 1.6, makeToonRimMat("#8c1e24"), 0, 0.25, -3.4, 0.03);
      sb.box(1.5, 2.2, 0.4, makeMetalMat("#e8b838", 0.28, 0.85), 0, 1.5, -4.0, 0.04);
      signPos = [0, 3.55, -3.9];
      break;
    }

    case "courtroom": {
      sb.box(24, 0.4, 24, paintedTile({ a: "#ece4d4", b: "#d8ccb8", grout: "#9a8e7a", metres: 1.8, count: 4 }), 0, -0.2, 0, 0);
      sb.box(20, 7.6, 0.7, paintedWood({ base: "#6e4224", seed: 104 }), 0, 3.8, -4.8, 0.05);
      // Judge mahogany bench
      sb.box(4.6, 1.35, 1.4, paintedWood({ base: "#4c2a14", seed: 105 }), 0, 0.68, -2.6, 0.04);
      // Golden Scales of Justice emblem above
      const beam = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.09, 0.09), makeMetalMat("#f0be38", 0.25, 0.88));
      beam.position.set(0, 4.95, -4.35);
      group.add(beam);
      signPos = [0, 3.45, -4.15];
      break;
    }

    case "modern_city": {
      sb.box(38, 0.4, 38, paintedStone({ base: "#525864", seed: 105 }), 0, -0.2, 0, 0);
      sb.box(26, 0.2, 12, paintedTile({ a: "#dfd8cc", b: "#cfc6b8", grout: "#968e82", metres: 1.8, count: 4 }), 0, 0.06, -1.8, 0.02);
      const specs: [number, number, string][] = [
        [-7.2, 7.8, "#b65840"],
        [-2.2, 6.4, "#5c7a96"],
        [2.6, 8.6, "#c4945a"],
        [7.4, 7.0, "#766a5e"],
      ];
      for (const [bx, bh, bcol] of specs) {
        sb.box(3.8, bh, 3.4, makeToonRimMat(bcol), bx, bh / 2, -6.2, 0.06);
        for (let wy = 1.6; wy < bh - 0.8; wy += 1.1) {
          for (const wx of [-0.95, 0, 0.95]) {
            const win = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.58, 0.1), makeEmissiveMat("#ffe6a0", 0.65));
            win.position.set(bx + wx, wy, -4.48);
            win.userData.noInk = true;
            group.add(win);
          }
        }
      }
      signPos = [0, 3.55, -3.5];
      break;
    }

    case "ice_arctic": {
      sb.box(36, 0.4, 36, makeToonRimMat("#e8f4fc"), 0, -0.2, 0, 0);
      // Snow-covered wooden Siberian log cabins + icicles + snowy pines!
      for (const cx of [-5.2, 0, 5.2]) {
        sb.box(3.8, 2.7, 3.2, paintedWood({ base: "#7c563c", seed: 106 }), cx, 1.35, -5.4, 0.05);
        const sRoof = new THREE.Mesh(new THREE.ConeGeometry(3.1, 1.4, 4), makeToonRimMat("#f4faff"));
        sRoof.rotation.y = Math.PI / 4;
        sRoof.position.set(cx, 3.35, -5.4);
        applyInkHull(sRoof, { width: 0.014 });
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.9, 0.12), makeEmissiveMat("#ffd064", 0.9));
        win.position.set(cx, 1.5, -3.76);
        win.userData.noInk = true;
        group.add(sRoof, win);
      }
      // Snow-covered evergreens
      for (const px of [-8.4, 8.4]) {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(1.3, 3.6, 8), makeToonRimMat("#2a5e52"));
        cone.position.set(px, 2.0, -3.8);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.3, 8), makeToonRimMat("#f4faff"));
        cap.position.set(px, 3.2, -3.8);
        applyInkHull(cone, { width: 0.012 });
        group.add(cone, cap);
      }
      // Falling snowflakes
      const flakes: THREE.Mesh[] = [];
      for (let i = 0; i < 36; i++) {
        const fl = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), makeEmissiveMat("#ffffff", 0.8));
        fl.position.set(((i * 3.7) % 14) - 7, ((i * 2.3) % 7) + 0.5, ((i * 1.9) % 8) - 4);
        fl.userData.noInk = true;
        flakes.push(fl);
        group.add(fl);
      }
      anims.push((t) => {
        flakes.forEach((fl, i) => {
          fl.position.y = 7.5 - ((t * 1.35 + i * 0.47) % 7.5);
          fl.position.x += Math.sin(t * 2 + i) * 0.004;
        });
      });
      signPos = [0, 3.55, -3.3];
      break;
    }

    case "desert_ancient": {
      sb.box(40, 0.4, 40, paintedStone({ base: "#e4c282", seed: 107 }), 0, -0.2, 0, 0);
      // Iconic golden pyramids & sandstone temple gate!
      const pyr1 = new THREE.Mesh(new THREE.ConeGeometry(5.8, 6.2, 4), makeToonRimMat("#d8a85c"));
      pyr1.rotation.y = Math.PI / 4;
      pyr1.position.set(-5.8, 3.1, -10.5);
      const pyr2 = new THREE.Mesh(new THREE.ConeGeometry(4.4, 4.8, 4), makeToonRimMat("#cca054"));
      pyr2.rotation.y = Math.PI / 4;
      pyr2.position.set(5.4, 2.4, -11.5);
      applyInkHull(pyr1, { width: 0.02 });
      applyInkHull(pyr2, { width: 0.02 });
      group.add(pyr1, pyr2);
      // Ancient stone archway
      sb.box(1.1, 3.8, 1.1, makeToonRimMat("#d4b47c"), -2.2, 1.9, -4.6, 0.05);
      sb.box(1.1, 3.8, 1.1, makeToonRimMat("#d4b47c"), 2.2, 1.9, -4.6, 0.05);
      sb.box(6.0, 0.9, 1.3, makeToonRimMat("#c8a46a"), 0, 4.15, -4.6, 0.05);
      signPos = [0, 3.55, -3.6];
      break;
    }

    case "bank_office": {
      sb.box(24, 0.4, 24, paintedTile({ a: "#ece8e0", b: "#dcd6ca", grout: "#9a9488", metres: 1.8, count: 4 }), 0, -0.2, 0, 0);
      sb.box(20, 7.2, 0.6, paintedPlaster("#d8e4f0", 3), 0, 3.6, -4.6, 0.05);
      sb.box(18, 0.9, 0.8, makeToonRimMat("#1a487c"), 0, 4.6, -4.5, 0.04);
      // Executive desk + bookshelves
      sb.box(3.8, 0.95, 1.2, paintedWood({ base: "#6e4424", seed: 108 }), 0, 0.48, -1.6, 0.04);
      for (const bx of [-4.4, 4.4]) {
        sb.box(2.2, 3.8, 0.7, paintedWood({ base: "#52321a", seed: 109 }), bx, 1.9, -3.9, 0.04);
      }
      signPos = [0, 3.35, -3.95];
      break;
    }

    case "police_station": {
      sb.box(30, 0.4, 30, paintedStone({ base: "#68707a", seed: 110 }), 0, -0.2, 0, 0);
      sb.box(22, 0.2, 9.5, paintedTile({ a: "#e4dcd0", b: "#d4ccc0", grout: "#989084", metres: 1.8, count: 4 }), 0, 0.06, -2.5, 0.02);
      sb.box(10.5, 4.8, 3.8, paintedPlaster("#f4e8d2", 3), 0, 2.4, -5.2, 0.05);
      sb.box(10.8, 0.9, 4.0, makeToonRimMat("#a82424"), 0, 4.4, -5.2, 0.04);
      // Flashing red/blue siren beacon mounted on station roof!
      const redB = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.28), makeEmissiveMat("#ff2430", 1.2));
      redB.position.set(-0.35, 5.05, -3.5);
      const blueB = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.28), makeEmissiveMat("#2484ff", 1.2));
      blueB.position.set(0.35, 5.05, -3.5);
      redB.userData.noInk = blueB.userData.noInk = true;
      group.add(redB, blueB);
      anims.push((t) => {
        const flip = Math.floor(t * 7) % 2 === 0;
        redB.scale.setScalar(flip ? 1.2 : 0.7);
        blueB.scale.setScalar(flip ? 0.7 : 1.2);
      });
      signPos = [0, 2.95, -2.52];
      break;
    }

    case "underground_mine": {
      sb.box(30, 0.4, 30, paintedStone({ base: "#3a3638", seed: 111 }), 0, -0.2, 0, 0);
      // Timber mine beams + glowing lava/coal fissure in back!
      for (const mx of [-4.4, 4.4]) {
        sb.box(0.55, 5.6, 0.55, paintedWood({ base: "#52321a", seed: 112 }), mx, 2.8, -3.6, 0.03);
      }
      sb.box(9.6, 0.55, 0.65, paintedWood({ base: "#52321a", seed: 113 }), 0, 5.4, -3.6, 0.03);
      sb.box(22, 8.0, 1.0, paintedStone({ base: "#2c282c", seed: 114 }), 0, 4.0, -5.8, 0.1);
      // Glowing ember pit + rising ember sparks
      const pit = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.2, 2.4), makeEmissiveMat("#ff5a14", 1.4));
      pit.position.set(0, 0.05, -3.8);
      pit.userData.noInk = true;
      group.add(pit);
      const embers: THREE.Mesh[] = [];
      for (let i = 0; i < 24; i++) {
        const em = new THREE.Mesh(new THREE.SphereGeometry(0.065, 6, 6), makeEmissiveMat("#ffaa22", 1.5));
        em.position.set(((i * 2.1) % 7) - 3.5, 0.4 + (i % 5) * 0.8, -3.5);
        em.userData.noInk = true;
        embers.push(em);
        group.add(em);
      }
      anims.push((t) => {
        embers.forEach((em, i) => {
          em.position.y = 0.2 + ((t * 1.6 + i * 0.35) % 5.2);
        });
      });
      signPos = [0, 3.55, -3.3];
      break;
    }

    case "mountain_forest": {
      sb.box(36, 0.4, 36, makeToonRimMat("#5e8a48"), 0, -0.2, 0, 0);
      // Stone pathway + background mountain peaks + forest pines!
      sb.box(4.6, 0.14, 16, paintedStone({ base: "#b4a68e", seed: 115 }), 0, 0.04, 0, 0.02);
      const pk1 = new THREE.Mesh(new THREE.ConeGeometry(6.8, 8.5, 5), makeToonRimMat("#4e6878"));
      pk1.position.set(-6.5, 4.2, -13);
      const pk2 = new THREE.Mesh(new THREE.ConeGeometry(7.4, 9.6, 5), makeToonRimMat("#425c6e"));
      pk2.position.set(5.5, 4.8, -14);
      applyInkHull(pk1, { width: 0.02 });
      applyInkHull(pk2, { width: 0.02 });
      group.add(pk1, pk2);
      for (const [tx, tz] of [[-5.6, -3.6], [-3.8, -5.2], [3.8, -5.2], [5.6, -3.6]]) {
        const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 2.2, 8), makeToonRimMat("#6a4224"));
        tr.position.set(tx, 1.1, tz);
        const foliage = new THREE.Mesh(new THREE.ConeGeometry(1.35, 3.2, 8), makeToonRimMat("#2e743c"));
        foliage.position.set(tx, 3.1, tz);
        applyInkHull(tr, { width: 0.01 });
        applyInkHull(foliage, { width: 0.014 });
        group.add(tr, foliage);
      }
      signPos = [0, 3.55, -3.6];
      break;
    }

    case "space_lab": {
      sb.box(24, 0.4, 24, paintedTile({ a: "#cfd8e2", b: "#bcc6d2", grout: "#7a8694", metres: 1.8, count: 4 }), 0, -0.2, 0, 0);
      sb.box(20, 7.4, 0.6, makeToonRimMat("#243248"), 0, 3.7, -4.8, 0.05);
      // Giant glowing Earth horizon viewport + sci-fi console!
      const earth = new THREE.Mesh(new THREE.SphereGeometry(2.6, 20, 16), makeEmissiveMat("#2684e8", 0.72));
      earth.position.set(0, 1.6, -6.5);
      earth.userData.noInk = true;
      const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.0, 0.9), makeMetalMat("#4a586c", 0.3, 0.8));
      consoleBox.position.set(0, 0.5, -2.4);
      applyInkHull(consoleBox, { width: 0.012 });
      group.add(earth, consoleBox);

      const leds: THREE.Mesh[] = [];
      for (let i = -3; i <= 3; i++) {
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.14), makeEmissiveMat(i % 2 === 0 ? "#38bdf8" : "#4ade80", 1.2));
        led.position.set(i * 0.52, 1.08, -2.1);
        led.userData.noInk = true;
        leds.push(led);
        group.add(led);
      }
      anims.push((t) => {
        earth.rotation.y = t * 0.18;
        leds.forEach((l, i) => l.scale.setScalar(0.8 + 0.3 * Math.sin(t * 6 + i)));
      });
      signPos = [0, 3.45, -3.9];
      break;
    }
  }

  const baseMesh = sb.done();
  applyInkHull(baseMesh, { width: 0.016 });
  group.add(baseMesh);

  const crowd = createLivingCrowd(
    6,
    (i) => ({
      pos: [-3.6 + i * 1.44, crowdY, crowdZ + (i % 2) * 0.38],
      facingYaw: 0.0,
    }),
    300 + id.length * 17
  );
  group.add(crowd.group);

  return {
    group,
    crowd,
    signPos,
    animate: (t: number) => {
      for (const fn of anims) fn(t);
    },
  };
}
