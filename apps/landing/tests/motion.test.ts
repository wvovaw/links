import { Window } from "happy-dom";
// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { activeSceneStep, clamp01, resolveMotion } from "../src/motion/mode";

const motionCss = readFileSync(resolve(process.cwd(), "src/styles/motion.css"), "utf8");

const LAYOUT_PROPERTIES = /\b(top|left|width|height|margin|padding)\s*:/;

const stripComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, "");

const extractKeyframes = (css: string) =>
  [...css.matchAll(/@keyframes\s+[\w-]+\s*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g)].map((match) => match[0]);

describe("resolveMotion", () => {
  it("turns motion off when reduced motion is requested", () => {
    expect(resolveMotion({ reducedMotion: true, scrollDriven: true, intersectionObserver: true })).toBe("off");
  });

  it("prefers CSS scroll-driven animations when supported", () => {
    expect(resolveMotion({ reducedMotion: false, scrollDriven: true, intersectionObserver: false })).toBe("css");
  });

  it("falls back to IntersectionObserver when scroll-driven animations are missing", () => {
    expect(resolveMotion({ reducedMotion: false, scrollDriven: false, intersectionObserver: true })).toBe("js");
  });

  it("turns motion off when no enhancement mechanism is available", () => {
    expect(resolveMotion({ reducedMotion: false, scrollDriven: false, intersectionObserver: false })).toBe("off");
  });
});

describe("clamp01", () => {
  it("clamps into the unit interval", () => {
    expect(clamp01(-1)).toBe(0);
    expect(clamp01(2)).toBe(1);
    expect(clamp01(0.4)).toBe(0.4);
  });
});

describe("activeSceneStep", () => {
  it("maps progress to the active step index", () => {
    expect(activeSceneStep(0, 4)).toBe(0);
    expect(activeSceneStep(0.24, 4)).toBe(0);
    expect(activeSceneStep(0.25, 4)).toBe(1);
    expect(activeSceneStep(0.5, 4)).toBe(2);
    expect(activeSceneStep(0.99, 4)).toBe(3);
    expect(activeSceneStep(1, 4)).toBe(3);
    expect(activeSceneStep(-1, 4)).toBe(0);
    expect(activeSceneStep(2, 4)).toBe(3);
    expect(activeSceneStep(0.5, 1)).toBe(0);
    expect(activeSceneStep(0.5, 0)).toBe(0);
  });
});

describe("motion.css", () => {
  const css = stripComments(motionCss);

  it("has a prefers-reduced-motion off switch", () => {
    expect(css).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  });

  it("never animates layout properties", () => {
    const keyframes = extractKeyframes(css);
    expect(keyframes.length).toBeGreaterThan(0);
    for (const block of keyframes) {
      expect(block).not.toMatch(LAYOUT_PROPERTIES);
    }

    const transitions = [...css.matchAll(/transition(?:-property)?\s*:\s*([^;]+);/g)].map((match) => match[1] ?? "");
    for (const value of transitions) {
      expect(value).not.toMatch(/\b(top|left|width|height|margin|padding)\b/);
    }
  });

  it("only hides or blurs content inside the enhancement scope", () => {
    const withoutKeyframes = css.replace(/@keyframes\s+[\w-]+\s*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, "");
    const rules = [...withoutKeyframes.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
    expect(rules.length).toBeGreaterThan(0);

    for (const [, selector = "", body = ""] of rules) {
      const hidesContent = /opacity\s*:\s*0(?:[;\s}]|$)/.test(body);
      const blursContent = /filter\s*:\s*blur\(/.test(body);
      if (hidesContent || blursContent) {
        expect(selector).toContain("data-motion-ready");
      }
    }
  });
});

type Locale = "en" | "ru";

const pages: Record<Locale, { file: string; readout: string }> = {
  en: { file: "index.html", readout: "section 01 / 04" },
  ru: { file: "ru/index.html", readout: "секция 01 / 04" },
};

const readPage = (locale: Locale) => {
  const html = readFileSync(resolve(process.cwd(), pages[locale].file), "utf8");
  const window = new Window({ settings: { disableCSSFileLoading: true } });
  return new window.DOMParser().parseFromString(html, "text/html");
};

describe.each(Object.keys(pages) as Locale[])("%s motion hooks", (locale) => {
  const copy = pages[locale];
  const document = readPage(locale);

  it("exposes the focus scene, frame, four steps and initial readout", () => {
    expect(document.querySelectorAll('[data-motion-scene="focus"]')).toHaveLength(1);
    expect(document.querySelectorAll("[data-focus-frame]")).toHaveLength(1);
    expect(document.querySelectorAll("[data-focus-step]")).toHaveLength(4);
    expect(document.querySelector('[data-meta="step"]')?.textContent?.trim()).toBe(copy.readout);
  });

  it("keeps the first focus step active by default", () => {
    const active = document.querySelectorAll("[data-focus-step][data-active]");
    expect(active).toHaveLength(1);
    expect(active[0]).toBe(document.querySelector("[data-focus-step]"));
  });

  it("marks at least one decorative SVG path for stroke drawing", () => {
    const drawPaths = Array.from(document.querySelectorAll("svg path[data-draw]"));
    expect(drawPaths.length).toBeGreaterThan(0);
  });
});
