// RAGHUCLIPS · ENGINE BARREL EXPORT ("engine/index.ts")
// Clean single import surface for the complete Blender-grade Pure Three.js Studio Engine:
// 3-Layer Rig + 200 Cast + 25 IK Movements + 500 Animated Props + 20 Movie Locations + Checkers!

// 1. Blender-Grade Cinema Materials, Lighting, GPU Weather, Camera Director, Cinema Primes, Physics, Zero-Cut Flight, Grade & Motion
export * from "./cinema/cinemaMaterials";
export * from "./cinema/cinemaAtmosphere";
export * from "./cinema/cameraDirector";
export * from "./cinema/cinemaLenses";
export * from "./cinema/physicsEngine";
export * from "./cinema/zeroCutFlight";
export * from "./cinema/CinemaGrade";
export * from "./cinema/motionSystem";

// 2. 3-Layer Pure Three.js Connected Node Rig, 25 IK Poses & 200 Precoded Characters
export {
  DEFAULT_DIMS,
  buildSkeletonNodes,
  setSkeletonDebugVisible,
  solveIK2,
  updateSkeletonPose,
  type RigDims,
  type SkeletonNodes,
  type RigPose,
} from "./rig/skeletonNodes";
export * from "./rig/outerLayers";
export * from "./rig/faceRig";
export * from "./rig/characterRig";
export * from "./rig/actingLibrary";
export * from "./rig/castLibrary";
export * from "./rig/castRoster200";

// 3. 500 Precoded Animated Props, 20 Movie Locations, Painted World, Sea, Cloth, Ropes & Flying Camera
export * from "./world/palette";
export * from "./world/inkHull";
export * from "./world/painted";
export * from "./world/builder";
export * from "./world/props";
export * from "./world/propBuilders";
export * from "./world/propCatalog500";
export * from "./world/locationLibrary";
export * from "./world/livingCrowd";
export * from "./world/heroShip";
export * from "./world/sea";
export * from "./world/cloth";
export * from "./world/rope";
export * from "./world/setcraft";
export * from "./world/camera";
export * from "./world/vfx";
export * from "./world/Captions";

// 4. Story Blueprints (100% Telugu 35-40s Circular Question-Chain Engine + Legacy Viral Bank) & Checkers
export * from "./stories/teluguViralEngine";
export * from "./stories/storyRegistry";
export * from "./stories/storyBank25";
export * from "./stories/viralStoryEngine";
export * from "./stories/storyViralLoops";
export { checkCamera } from "./checkers/camera_check";
export { checkContacts, capsuleAir } from "./checkers/contacts";
