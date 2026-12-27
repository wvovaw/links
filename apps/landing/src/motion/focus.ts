import { activeSceneStep, clamp01 } from "./mode";

const DESKTOP_QUERY = "(min-width: 961px)";
const STICKY_TOP = 16; // matches the sticky top of .focus-stage in motion.css

type FocusOptions = {
  onProgress?: (progress: number) => void;
};

type FocusController = {
  refresh: () => void;
  dispose: () => void;
};

export function initFocus({ onProgress = () => {} }: FocusOptions = {}): FocusController {
  const noop: FocusController = { refresh: () => {}, dispose: () => {} };
  const scene = document.querySelector<HTMLElement>('[data-motion-scene="focus"]');
  const frame = document.querySelector<HTMLElement>("[data-focus-frame]");
  const steps = Array.from(document.querySelectorAll<HTMLElement>("[data-focus-step]"));
  const firstStep = steps[0];
  if (!scene || !frame || !firstStep) return noop;

  const stage = scene.querySelector<HTMLElement>(".focus-stage");
  const readout = document.querySelector<HTMLElement>('[data-meta="step"]');
  const initialReadout = readout?.textContent?.trim() ?? "";
  const readoutParts = initialReadout.match(/^(.*?)(\d+)(\s*\/\s*)(\d+)$/u);
  const desktop = window.matchMedia(DESKTOP_QUERY);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  const offsets: number[] = [];
  let active = -1;
  let offsetsDirty = true;
  let ticking = false;
  let frameId = 0;

  const formatReadout = (index: number): string => {
    if (!readoutParts) return initialReadout;
    const [, prefix = "", number = "01", separator = " / ", total = "04"] = readoutParts;
    const current = String(index + 1).padStart(number.length, "0");
    const count = String(steps.length).padStart(total.length, "0");
    return `${prefix}${current}${separator}${count}`;
  };

  const measure = () => {
    const firstTop = firstStep.getBoundingClientRect().top;
    for (const [index, step] of steps.entries()) {
      offsets[index] = step.getBoundingClientRect().top - firstTop;
    }
    offsetsDirty = false;
  };

  const setActive = (index: number) => {
    if (index === active && !offsetsDirty) return;
    if (index !== active) {
      active = index;
      for (const [stepIndex, step] of steps.entries()) {
        step.toggleAttribute("data-active", stepIndex === index);
      }
      if (readout) readout.textContent = formatReadout(index);
    }
    if (offsetsDirty) measure();
    frame.style.transform = `translateY(${offsets[active] ?? 0}px)`;
  };

  const reset = () => {
    active = -1;
    setActive(0);
    onProgress(1);
  };

  const update = () => {
    ticking = false;
    if (!desktop.matches || reduced.matches) return;

    const rect = scene.getBoundingClientRect();
    const stageHeight = stage?.getBoundingClientRect().height ?? 0;
    const distance = window.innerHeight - STICKY_TOP - stageHeight + rect.height;
    const progress = distance > 0 ? clamp01((window.innerHeight - rect.top) / distance) : 0;

    onProgress(progress);
    setActive(activeSceneStep(progress, steps.length));
  };

  const schedule = () => {
    if (ticking || !desktop.matches || reduced.matches) return;
    ticking = true;
    frameId = requestAnimationFrame(update);
  };

  const applyEnvironment = () => {
    offsetsDirty = true;
    if (!desktop.matches || reduced.matches) {
      reset();
      return;
    }
    schedule();
  };

  const resizeObserver =
    typeof ResizeObserver === "undefined"
      ? null
      : new ResizeObserver(() => {
          offsetsDirty = true;
          schedule();
        });
  resizeObserver?.observe(scene);

  const refresh = () => {
    offsetsDirty = true;
    if (!desktop.matches || reduced.matches) {
      reset();
      return;
    }
    update();
  };

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", applyEnvironment, { passive: true });
  desktop.addEventListener("change", applyEnvironment);
  reduced.addEventListener("change", applyEnvironment);

  refresh();

  return {
    refresh,
    dispose: () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", applyEnvironment);
      desktop.removeEventListener("change", applyEnvironment);
      reduced.removeEventListener("change", applyEnvironment);
      resizeObserver?.disconnect();
      cancelAnimationFrame(frameId);
    },
  };
}
