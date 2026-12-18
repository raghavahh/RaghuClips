import React, { useMemo, useRef } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { ShowcaseWorld } from "./ShowcaseWorld";

const SceneDriver: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => new ShowcaseWorld(), []);
  const added = useRef(false);
  if (!added.current) {
    scene.add(world.root);
    added.current = true;
  }
  useFrame(() => {
    world.update(frame, camera as THREE.PerspectiveCamera, scene);
  });
  world.update(frame, camera as THREE.PerspectiveCamera, scene);
  return null;
};

export const RaghuV2Showcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  return (
    <div style={{ width, height, position: "relative", background: "#14111e", overflow: "hidden" }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows="percentage"
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
        camera={{ fov: 40, near: 0.15, far: 700, position: [0, 3, 6] }}
      >
        <SceneDriver frame={frame} />
      </ThreeCanvas>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "78%",
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily: "'Arial Black', 'Impact', sans-serif",
            fontWeight: 900,
            fontSize: 74,
            color: "#ffffff",
            WebkitTextStroke: "13px #1a1326",
            paintOrder: "stroke fill",
            textShadow: "0 8px 18px rgba(0,0,0,0.55)",
          }}
        >
          {frame < 60 ? "NEW STYLE" : frame < 120 ? "CODED PROPS" : "FLYING CAM"}
        </div>
      </div>
    </div>
  );
};
