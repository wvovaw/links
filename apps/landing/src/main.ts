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
  const focus = initFocus({ onProgress: updateDraw });
  const disposeReveal = initReveal(mode);

  const root = document.documentElement;
  root.dataset.motionMode = mode;
  root.dataset.motionReady = "";
  focus.refresh();

  window.addEventListener(
    "pagehide",
    (event) => {
      if (event.persisted) return;
      focus.dispose();
      disposeReveal();
    },
    { once: true },
  );
}
