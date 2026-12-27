import { clamp01, type MotionMode } from "./mode";

export type DrawUpdate = (progress: number) => void;

export function initDraw(mode: Exclude<MotionMode, "off">): DrawUpdate {
  if (mode !== "js") return () => {};

  const paths = Array.from(document.querySelectorAll<SVGPathElement>("[data-draw]"));
  if (paths.length === 0) return () => {};

  const apply = (progress: number) => {
    const offset = String(1 - clamp01(progress));
    for (const path of paths) {
      path.style.strokeDasharray = "1";
      path.style.strokeDashoffset = offset;
    }
  };

  apply(0);
  return apply;
}
