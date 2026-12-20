import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { ActiveCaptions, CinemaGradeOverlay } from "../engine";
import { getFactoryMood, UniversalStoryWorld } from "./UniversalStoryWorld";
import type { FactoryInputProps } from "./types";

const Driver: React.FC<{ frame: number; spec: FactoryInputProps["spec"]; voiceRms: number[] }> = ({
  frame,
  spec,
  voiceRms,
}) => {
  const { camera, scene, gl } = useThree();
  const world = useMemo(() => new UniversalStoryWorld(spec, voiceRms), [spec, voiceRms]);
  const mounted = useRef(false);
  if (!mounted.current) {
    gl.toneMapping = THREE.NeutralToneMapping;
    gl.toneMappingExposure = 1.04;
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

export const FactoryShort: React.FC<FactoryInputProps> = ({ spec, words, voiceRms }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const mood = getFactoryMood(spec, frame);

  return (
    <AbsoluteFill style={{ background: "#c8dff0", overflow: "hidden" }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        gl={{ antialias: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.04 }}
        camera={{ fov: 38, near: 0.1, far: 1500, position: [3.0, 2.5, 11.4] }}
      >
        <Driver frame={frame} spec={spec} voiceRms={voiceRms} />
      </ThreeCanvas>
      <CinemaGradeOverlay mood={mood} />
      <ActiveCaptions words={words} top="74%" fontSize={86} chunkSize={3} />
    </AbsoluteFill>
  );
};
