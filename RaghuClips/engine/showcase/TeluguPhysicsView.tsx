import React, { useMemo, useRef } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { CinemaGradeOverlay } from "../cinema/CinemaGrade";
import { ActiveCaptions, WordItem } from "../world/Captions";
import { TeluguPhysicsBenchmarkWorld } from "./TeluguPhysicsBenchmark";

const TELUGU_SAMPLE_WORDS: WordItem[] = [
  { w: "వెయ్యి", t: 0.0, e: 0.45 },
  { w: "మంది", t: 0.45, e: 0.85 },
  { w: "చూస్తుండగా...", t: 0.85, e: 1.35 },
  { w: "ఒక్క", t: 1.35, e: 1.75 },
  { w: "చిన్న", t: 1.75, e: 2.15 },
  { w: "గాలికే", t: 2.15, e: 2.7 },
  { w: "ఎందుకు", t: 2.7, e: 3.15 },
  { w: "మునిగిపోయింది?", t: 3.15, e: 4.0 },
];

const TeluguPhysicsDriver: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera, scene, gl } = useThree();
  const world = useMemo(() => new TeluguPhysicsBenchmarkWorld(), []);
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

export const TeluguPhysicsBenchmarkView: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const lensTag = frame < 40 ? "35mm PRIME · 38°" : frame < 80 ? "50mm PRIME · 27°" : "65mm PRIME · 21°";

  return (
    <div style={{ width, height, position: "relative", background: "#cfe3f2", overflow: "hidden" }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        gl={{ antialias: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.03 }}
        camera={{ fov: 38, near: 0.1, far: 1500, position: [7, 5, 13] }}
      >
        <TeluguPhysicsDriver frame={frame} />
      </ThreeCanvas>
      <CinemaGradeOverlay mood="editorialDay" />
      <div
        style={{
          position: "absolute",
          top: 44,
          right: 44,
          padding: "10px 20px",
          borderRadius: 12,
          background: "rgba(18, 22, 34, 0.72)",
          color: "#ffd83b",
          fontFamily: "'Segoe UI', Arial, sans-serif",
          fontWeight: 800,
          fontSize: 28,
          letterSpacing: "1px",
        }}
      >
        {lensTag}
      </div>
      <ActiveCaptions words={TELUGU_SAMPLE_WORDS} top="74%" fontSize={66} chunkSize={3} />
    </div>
  );
};
