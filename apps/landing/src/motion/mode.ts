export type MotionMode = "off" | "css" | "js";

export interface MotionInput {
  reducedMotion: boolean;
  scrollDriven: boolean;
  intersectionObserver: boolean;
}

export function resolveMotion(input: MotionInput): MotionMode {
  if (input.reducedMotion) return "off";
  if (input.scrollDriven) return "css";
  if (input.intersectionObserver) return "js";
  return "off";
}

export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}
