import React, { useMemo, useRef } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { CinemaGradeOverlay } from "../cinema/CinemaGrade";
import { createCinemaGallery, getGalleryMood } from "./CinemaGallery";

const GalleryDriver: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => createCinemaGallery(), []);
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

export const CinemaGalleryView: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  return (
    <div style={{ width, height, position: "relative", background: "#0e101c", overflow: "hidden" }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows="percentage"
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.08 }}
        camera={{ fov: 40, near: 0.12, far: 700, position: [0, 2, 6.8] }}
      >
        <GalleryDriver frame={frame} />
      </ThreeCanvas>
      <CinemaGradeOverlay mood={getGalleryMood(frame)} />
    </div>
  );
};
