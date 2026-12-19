import React from "react";
import { useCurrentFrame } from "remotion";

export type WordItem = { w: string; t: number; e: number };

const TELUGU_FONT_STACK = "'Noto Sans Telugu', 'Nirmala UI', 'Gautami', 'Segoe UI', sans-serif";
const LATIN_FONT_STACK = "'Arial Black', 'Impact', 'Segoe UI', sans-serif";

function hasTeluguScript(text: string): boolean {
  return /[\u0C00-\u0C7F]/.test(text);
}

/**
 * RaghuClips Flagship Telugu-First Active Word-by-Word Chunk Captions!
 * - Renders 2-3 word natural Telugu phrases with the currently spoken word highlighted in warm gold (#ffd83b)
 * - Uses 'Noto Sans Telugu' / 'Nirmala UI' with letterSpacing: 0 and lineHeight: 1.32 so Telugu
 *   ottulu & gunintalu NEVER clip or break!
 * - Positioned safely in the lower third (74% height) so captions NEVER block character faces.
 */
export const ActiveCaptions: React.FC<{
  words: WordItem[];
  top?: string;
  fontSize?: number;
  strokeColor?: string;
  highlightColor?: string;
  chunkSize?: number;
}> = ({
  words,
  top = "74%",
  fontSize = 68,
  strokeColor = "#141022",
  highlightColor = "#ffd83b",
  chunkSize = 3,
}) => {
  const f = useCurrentFrame();
  const sec = f / 30;

  // Locate active word index (hold cleanly across <0.18s micro-pauses so captions never flicker)
  let activeIdx = -1;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const nextT = i + 1 < words.length ? words[i + 1].t : w.e + 0.35;
    const endWindow = Math.min(w.e + 0.18, nextT);
    if (sec >= w.t && sec < endWindow) {
      activeIdx = i;
      break;
    }
  }
  if (activeIdx < 0) return null;

  const size = Math.max(1, chunkSize);
  const chunkStart = Math.floor(activeIdx / size) * size;
  const chunk = words.slice(chunkStart, Math.min(words.length, chunkStart + size));
  const fullChunkText = chunk.map((c) => c.w).join(" ");
  const isTelugu = hasTeluguScript(fullChunkText);

  const activeWord = words[activeIdx];
  const ageFrames = Math.max(0, (sec - activeWord.t) * 30);
  const pop =
    ageFrames < 2
      ? 0.92 + (ageFrames / 2) * 0.13
      : ageFrames < 4
        ? 1.05 - ((ageFrames - 2) / 2) * 0.05
        : 1.0;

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
        padding: "0 56px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: isTelugu ? "16px" : "14px",
          fontFamily: isTelugu ? TELUGU_FONT_STACK : LATIN_FONT_STACK,
          fontWeight: 900,
          fontSize: isTelugu ? Math.round(fontSize * 0.96) : fontSize,
          lineHeight: isTelugu ? 1.32 : 1.08,
          letterSpacing: isTelugu ? "0px" : "-0.4px",
          textAlign: "center",
        }}
      >
        {chunk.map((item, idx) => {
          const isCurrent = chunkStart + idx === activeIdx;
          return (
            <span
              key={`${chunkStart + idx}-${item.w}`}
              style={{
                display: "inline-block",
                color: isCurrent ? highlightColor : "#ffffff",
                transform: isCurrent ? `scale(${pop.toFixed(3)})` : "scale(1)",
                WebkitTextStroke: `${isTelugu ? 12 : 14}px ${strokeColor}`,
                paintOrder: "stroke fill",
                textShadow: "0 8px 20px rgba(0,0,0,0.68)",
              }}
            >
              {item.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};
