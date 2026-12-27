import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { clamp01, resolveMotion } from "../src/motion/mode.ts";

const read = (path: string) => readFileSync(fileURLToPath(new URL(path, import.meta.url)), "utf8");

const motionCss = read("../src/styles/motion.css");
const pages = ["../index.html", "../ru/index.html"] as const;

describe("resolveMotion", () => {
  it("turns motion off for reduced motion even when every other signal is supported", () => {
    expect(resolveMotion({ reducedMotion: true, scrollDriven: true, intersectionObserver: true })).toBe("off");
  });

  it("prefers CSS scroll-driven timelines when supported", () => {
    expect(resolveMotion({ reducedMotion: false, scrollDriven: true, intersectionObserver: false })).toBe("css");
  });

  it("falls back to IntersectionObserver when scroll-driven timelines are unsupported", () => {
    expect(resolveMotion({ reducedMotion: false, scrollDriven: false, intersectionObserver: true })).toBe("js");
  });

  it("turns motion off when no supported mechanism exists", () => {
    expect(resolveMotion({ reducedMotion: false, scrollDriven: false, intersectionObserver: false })).toBe("off");
  });
});

describe("clamp01", () => {
  it("clamps values into the zero-to-one range", () => {
    expect(clamp01(-1)).toBe(0);
    expect(clamp01(2)).toBe(1);
    expect(clamp01(0.4)).toBe(0.4);
  });
});

describe("motion.css", () => {
  it("does not animate layout properties", () => {
    const layoutProperty = /\b(top|left|width|height|margin|padding)\s*:/;
    const layoutName = /\b(top|left|width|height|margin|padding)\b/;

    const keyframes = motionCss.match(/@keyframes[\s\S]*?\}\s*\}/g) ?? [];
    expect(keyframes.length).toBeGreaterThan(0);
    for (const block of keyframes) {
      expect(block).not.toMatch(layoutProperty);
    }

    for (const match of motionCss.matchAll(/transition(?:-property)?\s*:([^;{}]+)/g)) {
      expect(match[1]).not.toMatch(layoutName);
    }
  });

  it("contains a reduced-motion off switch", () => {
    expect(motionCss).toMatch(/@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)\s*\{/);
  });
});

describe.each(pages)("motion hooks in %s", (path) => {
  const html = read(path);

  it.each([
    ["a sticker", /\bdata-sticker\b/],
    ["an assembly scene", /\bdata-motion-scene="assembly"/],
    ["a drawable SVG path", /<path\b[^>]*\bdata-draw\b/],
  ])("has %s", (_label, pattern) => {
    expect(html).toMatch(pattern);
  });
});
