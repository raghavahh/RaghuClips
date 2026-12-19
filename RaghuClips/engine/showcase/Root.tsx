import React from "react";
import { Composition } from "remotion";
import { CinemaGalleryView } from "./CinemaGallerySceneView";
import { TryScene } from "./TryScene";

export const ShowcaseRoot: React.FC = () => (
  <>
    <Composition id="RaghuTryShowcase" component={TryScene} durationInFrames={150} fps={30} width={1080} height={1920} />
    <Composition id="RaghuCinemaGallery" component={CinemaGalleryView} durationInFrames={150} fps={30} width={1080} height={1920} />
  </>
);
