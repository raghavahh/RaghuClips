import React, { useMemo, useRef } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { CinemaGradeOverlay } from "../cinema/CinemaGrade";
import { ZERO_CUT_FRAMES, ZeroCutShowcaseWorld } from "./ZeroCutShowcase";

// Active Word-by-Word Seamless Loop-Bridge Captions (74% Vertical Safe Zone — ZERO face overlap!)
const LOOP_CAPTIONS: { f0: number; f1: number; words: string[]; activeIdx: number }[] = [
  { f0: 0,   f1: 30,  words: ["…a", "JESTER", "stole", "the", "KING'S"],       activeIdx: 1 },
  { f0: 30,  f1: 60,  words: ["ENTIRE", "throne", "while", "the", "QUEEN"],    activeIdx: 0 },
  { f0: 60,  f1: 96,  words: ["distracted", "EVERY", "ROYAL", "guard…"],       activeIdx: 1 },
  { f0: 96,  f1: 132, words: ["not", "ONE", "noticed", "the", "SWITCH"],       activeIdx: 4 },
  { f0: 132, f1: 180, words: ["—and", "THAT'S", "literally", "HOW…"],          activeIdx: 1 },
];

const ZeroCutDriver: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => new ZeroCutShowcaseWorld(), []);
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

export const ZeroCutSceneView: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const lf = ((frame % ZERO_CUT_FRAMES) + ZERO_CUT_FRAMES) % ZERO_CUT_FRAMES;
  const cap = LOOP_CAPTIONS.find((c) => lf >= c.f0 && lf < c.f1) ?? LOOP_CAPTIONS[0];

  return (
    <div style={{ width, height, position: "relative", background: "#14101c", overflow: "hidden" }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows="percentage"
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.08 }}
        camera={{ fov: 44, near: 0.12, far: 700, position: [0, 2, 5.2] }}
      >
        <ZeroCutDriver frame={frame} />
      </ThreeCanvas>
      <CinemaGradeOverlay mood="royalAmber" />

      {/* Viral Active Word-by-Word Seamless-Loop Caption Bar (74% Safe Zone!) */}
      <div
        style={{
          position: "absolute",
          left: "6%",
          right: "6%",
          top: "74%",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "14px",
          pointerEvents: "none",
        }}
      >
        {cap.words.map((w, idx) => {
          const isActive = idx === cap.activeIdx;
          return (
            <span
              key={idx}
              style={{
                fontFamily: "'Arial Black', Impact, system-ui, sans-serif",
                fontWeight: 900,
                fontSize: isActive ? 74 : 64,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                color: isActive ? "#ffe048" : "#ffffff",
                WebkitTextStroke: "5px #1a1326",
                paintOrder: "stroke fill",
                textShadow: isActive ? "0 8px 22px rgba(0,0,0,0.75)" : "0 6px 16px rgba(0,0,0,0.65)",
                transform: isActive ? "scale(1.08)" : "scale(1.0)",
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
