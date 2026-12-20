import React from "react";
import { Composition } from "remotion";
import { FactoryShort } from "./FactoryShort";
import type { FactoryInputProps } from "./types";

const DEFAULT_PROPS: FactoryInputProps = {
  totalFrames: 1650,
  words: [],
  voiceRms: [],
  spec: {
    epNo: 0,
    id: "preview",
    category: "history",
    titleTe: "రఘు క్లిప్స్",
    titleEn: "Raghu Clips",
    uploadTitle100: "Raghu Clips #telugushorts",
    descriptionTe: "",
    tags: [],
    beatsTe: [],
    shots: [
      {
        set: "indian_village",
        lens: "35mm",
        mood: "editorialDay",
        cam: "wide_dolly",
        crowd: "admire",
        signTitle: "రఘు క్లిప్స్ 3D",
        actors: [{ role: "elder", slot: "center", pose: "confident", expr: "proud" }],
        a: 0,
        b: 1650,
      },
    ],
  },
};

export const Root: React.FC = () => (
  <Composition
    id="FactoryShort"
    component={FactoryShort}
    durationInFrames={1650}
    fps={30}
    width={1440}
    height={2560}
    defaultProps={DEFAULT_PROPS}
    calculateMetadata={({ props }) => ({
      durationInFrames: Math.max(60, props.totalFrames || 1650),
    })}
  />
);
