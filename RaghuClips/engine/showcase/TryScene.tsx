import React, { useMemo, useRef } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { TryShowcaseWorld } from "./TryShowcase";

const Driver: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => new TryShowcaseWorld(), []);
  const mounted = useRef(false);
  if (!mounted.current) {
    scene.add(world.root);
    mounted.current = true;
  }
  useFrame(() => {
    world.update(frame, camera as THREE.PerspectiveCamera, scene);
  });
  world.update(frame, camera as THREE.PerspectiveCamera, scene);
  return null;
};

export const TryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  return (
    <div style={{ width, height, position: "relative", background: "#14111e", overflow: "hidden" }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows="percentage"
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
        camera={{ fov: 40, near: 0.12, far: 700, position: [0, 3.8, 5] }}
      >
        <Driver frame={frame} />
      </ThreeCanvas>
    </div>
  );
};
