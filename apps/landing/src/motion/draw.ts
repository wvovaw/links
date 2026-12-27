import type { MotionMode } from "./mode.ts";

import { observeOnce } from "./reveal.ts";

export function setupDraw(mode: MotionMode): () => void {
  if (mode !== "js") return () => {};

  const strokes = [...document.querySelectorAll<SVGPathElement>("[data-draw]")];
  for (const stroke of strokes) stroke.setAttribute("pathLength", "1");

  return observeOnce(strokes, (stroke) => stroke.classList.add("is-drawn"));
}
