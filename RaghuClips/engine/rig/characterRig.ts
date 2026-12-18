// RAGHUCLIPS · ENGINE/RIG · UNIFIED 3-LAYER CHARACTER RIG CONTROLLER
// Combines Layer 1 (Connected Three.js Skeleton Nodes + IK), Layer 2 (Sculpted 2.5D Outer Costume + FaceRig),
// and Layer 3 (Smooth-Normal Colored Ink Outlines) into one clean API for every main & side character!
import * as THREE from "three";
import { createFaceRig, FaceRig, FaceState } from "./faceRig";
import { attachOuterLayers, CharacterStyle } from "./outerLayers";
import {
  buildSkeletonNodes,
  DEFAULT_DIMS,
  RigDims,
  RigPose,
  setSkeletonDebugVisible,
  SkeletonNodes,
  updateSkeletonPose,
} from "./skeletonNodes";

export type FullCharacterRig = {
  style: CharacterStyle;
  dims: RigDims;
  root: THREE.Group;
  nodes: SkeletonNodes;
  face: FaceRig;
  /** Attach any CodedProp directly to a node (e.g. "handR", "handL", "hatMount")! */
  attachToNode: (nodeName: keyof SkeletonNodes, obj: THREE.Object3D, offset?: [number, number, number]) => void;
  /** Update full body IK pose + face expression + lip-sync in one deterministic call! */
  apply: (pose: RigPose, faceState?: FaceState) => void;
  /** World position of any skeleton node (handR, footL, head...) for checkers/contacts.ts! */
  worldPosOf: (nodeName: keyof SkeletonNodes) => [number, number, number];
  /** Toggle X-Ray connected skeleton node debugger */
  setDebug: (on: boolean) => void;
};

export function createCharacterRig(style: CharacterStyle, customDims?: Partial<RigDims>): FullCharacterRig {
  const dims: RigDims = { ...DEFAULT_DIMS, ...customDims };
  // Layer 1: Connected Three.js Skeleton Nodes
  const nodes = buildSkeletonNodes(dims);
  // Layer 2 & Layer 3: Sculpted 2.5D Outer Layers + Unified Smooth-Normal Ink Outline
  attachOuterLayers(nodes, dims, style);
  // Expressive 2D Graphic Face Rig mounted onto `nodes.faceMount`
  const face = createFaceRig(
    {
      skin: style.skin,
      hairColor: style.hairColor,
      eyeColor: style.eyeColor,
      moustache: style.moustache,
      glasses: style.glasses,
    },
    dims.headR
  );
  nodes.faceMount.add(face.mesh);

  const tmp = new THREE.Vector3();

  return {
    style,
    dims,
    root: nodes.root,
    nodes,
    face,
    attachToNode: (nodeName, obj, offset = [0, 0, 0]) => {
      const target = nodes[nodeName];
      obj.position.set(...offset);
      target.add(obj);
    },
    apply: (pose, faceState) => {
      updateSkeletonPose(nodes, dims, pose);
      if (faceState) face.update(faceState);
    },
    worldPosOf: (nodeName) => {
      nodes.root.updateMatrixWorld(true);
      nodes[nodeName].getWorldPosition(tmp);
      return [tmp.x, tmp.y, tmp.z];
    },
    setDebug: (on) => setSkeletonDebugVisible(nodes, on),
  };
}
