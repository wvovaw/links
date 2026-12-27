export type MotionMode = "off" | "css" | "js";

export type MotionSupport = {
  reducedMotion: boolean;
  scrollDriven: boolean;
  intersectionObserver: boolean;
};

export function resolveMotion(input: MotionSupport): MotionMode {
  if (input.reducedMotion) return "off";
  if (input.scrollDriven) return "css";
  if (input.intersectionObserver) return "js";
  return "off";
}

export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function activeSceneStep(progress: number, count: number): number {
  if (count <= 0) return 0;
  return Math.min(count - 1, Math.floor(clamp01(progress) * count));
}
