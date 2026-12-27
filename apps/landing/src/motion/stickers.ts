import type { MotionMode } from "./mode.ts";

import { clamp01 } from "./mode.ts";

export function setupStickers(mode: MotionMode): () => void {
  if (mode !== "js") return () => {};

  const scene = document.querySelector<HTMLElement>('[data-motion-scene="assembly"]');
  const track = scene?.parentElement;
  if (!scene || !track) return () => {};

  const root = document.documentElement;
  let frame = 0;

  const update = () => {
    frame = 0;
    root.style.setProperty("--page-progress", String(clamp01(window.scrollY / window.innerHeight)));

    const rect = track.getBoundingClientRect();
    const travel = rect.height - scene.offsetHeight;
    const top = Number.parseFloat(getComputedStyle(scene).top) || 0;
    const progress = travel > 0 ? (top - rect.top) / travel : 0;
    track.style.setProperty("--assembly-progress", String(clamp01(progress)));
  };

  const schedule = () => {
    if (frame) return;
    frame = requestAnimationFrame(update);
  };

  update();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });

  return () => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    if (frame) cancelAnimationFrame(frame);
    root.style.removeProperty("--page-progress");
    track.style.removeProperty("--assembly-progress");
  };
}
