import "./styles/tokens.css";
import "./styles/fonts.css";
import "./styles/base.css";
import "./styles/sections.css";
import "./styles/motion.css";
import { setupDraw } from "./motion/draw.ts";
import { resolveMotion } from "./motion/mode.ts";
import { setupStickers } from "./motion/stickers.ts";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scrollDriven =
  typeof CSS !== "undefined" &&
  CSS.supports("animation-timeline: view()") &&
  CSS.supports("animation-timeline: scroll()");
const intersectionObserver = "IntersectionObserver" in window;
const mode = resolveMotion({ reducedMotion, scrollDriven, intersectionObserver });

if (mode !== "off") {
  setupDraw(mode);
  setupStickers(mode);
  document.documentElement.dataset.motionReady = mode;
}
