import React from "react";
import { useCurrentFrame } from "remotion";

export type WordItem = { w: string; t: number; e: number };

// Active word-by-word pop caption overlay matching the RaghuClips v2.0 standard:
// Bold white extra-heavy sans, thick crisp #1a1326 ink stroke + drop shadow, centered at 74% height
// (lower-third safe zone so captions NEVER cover character faces), snappy 3-frame pop scale.
export const ActiveCaptions: React.FC<{ words: WordItem[]; top?: string; fontSize?: number; strokeColor?: string }> = ({
  words,
  top = "74%",
  fontSize = 80,
  strokeColor = "#1a1326",
}) => {
  const f = useCurrentFrame();
  const sec = f / 30;

  // Find active word (hold previous word across tiny <0.16s micro-gaps so text doesn't blink)
  let active: WordItem | null = null;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const nextT = i + 1 < words.length ? words[i + 1].t : w.e + 0.25;
    const endWindow = Math.min(w.e + 0.16, nextT);
    if (sec >= w.t && sec < endWindow) {
      active = w;
      break;
    }
  }
  if (!active) return null;

  const ageFrames = Math.max(0, (sec - active.t) * 30);
  const pop = ageFrames < 2 ? 0.88 + (ageFrames / 2) * 0.18 : ageFrames < 4 ? 1.06 - ((ageFrames - 2) / 2) * 0.06 : 1.0;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        padding: "0 48px",
      }}
    >
      <div
        style={{
          fontFamily: "'Arial Black', 'Impact', 'Segoe UI', sans-serif",
          fontWeight: 900,
          fontSize,
          lineHeight: 1.05,
          color: "#ffffff",
          textAlign: "center",
          letterSpacing: "-0.5px",
          transform: `scale(${pop.toFixed(3)})`,
          WebkitTextStroke: `14px ${strokeColor}`,
          paintOrder: "stroke fill",
          textShadow: "0 8px 18px rgba(0,0,0,0.55)",
        }}
      >
        {active.w}
      </div>
    </div>
  );
};
