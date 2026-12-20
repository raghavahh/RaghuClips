// RaghuClips 100-Episode Universal 3D Factory Types
import type { CinemaPrimeId, MoodId } from "../engine";

export type SetId =
  | "indian_village"
  | "coastal_harbor"
  | "royal_palace"
  | "courtroom"
  | "modern_city"
  | "ice_arctic"
  | "desert_ancient"
  | "bank_office"
  | "police_station"
  | "underground_mine"
  | "mountain_forest"
  | "space_lab";

export type CastRoleId =
  | "elder"
  | "king"
  | "captain"
  | "police"
  | "judge"
  | "advocate"
  | "manager"
  | "engineer"
  | "scientist"
  | "astronaut"
  | "thief"
  | "soldier"
  | "explorer"
  | "merchant"
  | "farmer"
  | "doctor"
  | "woman"
  | "kid"
  | "scholar"
  | "worker";

export type PoseId = "confident" | "panic" | "pointUp" | "whisperLean" | "cheer" | "gavel";
export type ExprId = "confident" | "proud" | "shock" | "furious" | "nervous" | "smug";
export type VfxId = "none" | "snow" | "embers" | "waves" | "siren" | "sparkles" | "steam";
export type CamStyleId = "wide_dolly" | "med_left" | "med_right" | "closeup_left" | "closeup_right" | "hero_sweep";

export interface ShotActorSpec {
  role: CastRoleId;
  slot: "left" | "center" | "right";
  pose: PoseId;
  expr: ExprId;
  talking?: boolean;
  sweat?: boolean;
}

export interface FactoryShotSpec {
  set: SetId;
  lens: CinemaPrimeId;
  mood: MoodId;
  cam: CamStyleId;
  sunAz?: number;
  sunEl?: number;
  vfx?: VfxId;
  crowd?: "admire" | "shock" | "none";
  signTitle?: string;
  signLine2?: string;
  signBg?: string;
  actors: ShotActorSpec[];
  /** Start and end frame computed dynamically from exact Telugu word timings! */
  a?: number;
  b?: number;
}

export interface EpisodeSpec {
  epNo: number;
  id: string;
  category: string;
  titleTe: string;
  titleEn: string;
  uploadTitle100: string;
  descriptionTe: string;
  tags: string[];
  /** Exactly 6 narrative Telugu beat paragraphs (matching the 6 shots!) */
  beatsTe: string[];
  shots: FactoryShotSpec[];
  totalFrames?: number;
  sfxProfile?: "village" | "ocean" | "city" | "ice" | "court" | "mystery" | "space" | "battle";
}

export interface FactoryInputProps {
  spec: EpisodeSpec;
  words: { w: string; t: number; e: number }[];
  voiceRms: number[];
  totalFrames: number;
}
