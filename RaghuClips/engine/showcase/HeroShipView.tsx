import React, { useMemo, useRef } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { HeroShipBenchmarkWorld } from "./HeroShipBenchmark";

const HeroShipDriver: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera, scene, gl } = useThree();
  const world = useMemo(() => new HeroShipBenchmarkWorld(), []);
  const mounted = useRef(false);
  if (!mounted.current) {
    gl.toneMapping = THREE.NeutralToneMapping;
    gl.toneMappingExposure = 1.03;
    gl.shadowMap.type = THREE.PCFShadowMap;
    scene.add(world.root);
    mounted.current = true;
  }
  useFrame(() => {
    world.update(frame, camera as THREE.PerspectiveCamera, scene);
  });
  world.update(frame, camera as THREE.PerspectiveCamera, scene);
  return null;
};

const WORDS = ["THE", "WIND", "IS", "OURS,"];

export const HeroShipBenchmarkView: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  return (
    <div style={{ width, height, position: "relative", background: "#cfe3f2", overflow: "hidden" }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        gl={{ antialias: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.03 }}
        camera={{ fov: 48, near: 0.08, far: 1500, position: [5, 3, 2] }}
      >
        <HeroShipDriver frame={frame} />
      </ThreeCanvas>
      {/* Subtle warm edge vignette pulling eye to the center */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: "radial-gradient(ellipse 82% 72% at 50% 48%, rgba(0,0,0,0) 60%, rgba(36,20,12,0.26) 100%)",
        }}
      />
      {/* Crisp Word-by-Word Active Caption Bar (matching viral benchmark readability!) */}
      <div
        style={{
          position: "absolute",
          left: "5%",
          right: "5%",
          top: "70%",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          pointerEvents: "none",
        }}
      >
        {WORDS.map((w, i) => {
          const active = i === 3;
          return (
            <span
              key={i}
              style={{
                fontFamily: "'Arial Black', Arial, sans-serif",
                fontWeight: 900,
                fontSize: 78,
                color: active ? "#ffd23a" : "#ffffff",
                WebkitTextStroke: "10px #1a1010",
                paintOrder: "stroke fill",
                transform: active ? "scale(1.08)" : "scale(1)",
                display: "inline-block",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};
