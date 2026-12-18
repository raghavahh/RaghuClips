import React from "react";
import { Composition } from "remotion";
import { RaghuV2Showcase } from "./Showcase";

export const ShowcaseRoot: React.FC = () => (
  <Composition id="RaghuV2Showcase" component={RaghuV2Showcase} durationInFrames={180} fps={30} width={1080} height={1920} />
);
