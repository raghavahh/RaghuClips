// RAGHUCLIPS · ENGINE/CINEMA · BLENDER/DAVINCI-STYLE FILM GRADE & VIGNETTE COMPOSITOR OVERLAY
// Drop directly inside any Remotion scene right on top of <ThreeCanvas> for theatrical color polish,
// soft atmospheric bloom, radial cinema vignette, and crisp depth contrast!
import React from "react";
import { MoodId } from "../world/palette";

const GRADE_STYLES: Record<MoodId, { topGlow: string; botShade: string; vignette: string }> = {
  editorialDay: {
    topGlow: "rgba(255, 240, 200, 0.14)",
    botShade: "rgba(22, 16, 36, 0.22)",
    vignette: "rgba(18, 14, 30, 0.28)",
  },
  royalAmber: {
    topGlow: "rgba(255, 212, 130, 0.20)",
    botShade: "rgba(28, 12, 20, 0.34)",
    vignette: "rgba(26, 12, 18, 0.40)",
  },
  stormLantern: {
    topGlow: "rgba(110, 195, 255, 0.14)",
    botShade: "rgba(10, 14, 28, 0.38)",
    vignette: "rgba(8, 12, 24, 0.44)",
  },
  sunsetCoral: {
    topGlow: "rgba(255, 174, 110, 0.22)",
    botShade: "rgba(32, 14, 28, 0.30)",
    vignette: "rgba(26, 12, 26, 0.36)",
  },
  noirMidnight: {
    topGlow: "rgba(88, 224, 255, 0.14)",
    botShade: "rgba(6, 8, 20, 0.46)",
    vignette: "rgba(4, 6, 18, 0.52)",
  },
};

export const CinemaGradeOverlay: React.FC<{ mood: MoodId }> = ({ mood }) => {
  const g = GRADE_STYLES[mood];
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        background: `
          radial-gradient(ellipse 84% 76% at 50% 46%, rgba(0,0,0,0) 54%, ${g.vignette} 100%),
          linear-gradient(180deg, ${g.topGlow} 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 74%, ${g.botShade} 100%)
        `,
        mixBlendMode: "normal",
      }}
    />
  );
};
