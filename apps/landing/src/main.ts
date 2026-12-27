// oxlint-disable-next-line import/no-unassigned-import
import "./styles/motion.css";
import { initDraw } from "./motion/draw";
import { initFocus } from "./motion/focus";
import { resolveMotion } from "./motion/mode";
import { initReveal } from "./motion/reveal";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scrollDriven =
  typeof CSS !== "undefined" &&
  typeof CSS.supports === "function" &&
  CSS.supports("animation-timeline: view()") &&
  CSS.supports("view-timeline-name: --focus-hairlines");
const intersectionObserver = "IntersectionObserver" in window;

const mode = resolveMotion({ reducedMotion, scrollDriven, intersectionObserver });

if (mode !== "off") {
  const updateDraw = initDraw(mode);
  initFocus({ onProgress: updateDraw });
  if (mode === "js") initReveal();

  document.documentElement.dataset.motionMode = mode;
  document.documentElement.dataset.motionReady = "";
}
