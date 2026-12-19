import React from "react";
import { Composition } from "remotion";
import { CinemaGalleryView } from "./CinemaGallerySceneView";
import { HeroShipBenchmarkView } from "./HeroShipView";
import { TeluguPhysicsBenchmarkView } from "./TeluguPhysicsView";
import { TryScene } from "./TryScene";
import { ZERO_CUT_FRAMES } from "./ZeroCutShowcase";
import { ZeroCutSceneView } from "./ZeroCutSceneView";

export const ShowcaseRoot: React.FC = () => (
  <>
    <Composition id="RaghuTryShowcase" component={TryScene} durationInFrames={150} fps={30} width={1080} height={1920} />
    <Composition id="RaghuCinemaGallery" component={CinemaGalleryView} durationInFrames={150} fps={30} width={1080} height={1920} />
    <Composition id="RaghuZeroCut" component={ZeroCutSceneView} durationInFrames={ZERO_CUT_FRAMES + 1} fps={30} width={1080} height={1920} />
    <Composition id="RaghuHeroShip" component={HeroShipBenchmarkView} durationInFrames={120} fps={30} width={1080} height={1920} />
    <Composition id="RaghuTeluguPhysics" component={TeluguPhysicsBenchmarkView} durationInFrames={120} fps={30} width={1080} height={1920} />
  </>
);
