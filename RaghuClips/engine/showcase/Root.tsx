import React from "react";
import { Composition } from "remotion";
import { TryScene } from "./TryScene";

export const ShowcaseRoot: React.FC = () => (
  <Composition id="RaghuTryShowcase" component={TryScene} durationInFrames={150} fps={30} width={1080} height={1920} />
);
