import preset from "@links/ui/preset";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
const read = (path: string) => readFileSync(fileURLToPath(new URL(path, import.meta.url)), "utf8");
const exists = (path: string) => existsSync(fileURLToPath(new URL(path, import.meta.url)));
const themeCss = readFileSync(require.resolve("@links/ui/theme.css"), "utf8");
const globalCss = read("../../../app/styles/global.css");
const appVue = read("../../../app/app.vue");
const layoutVue = read("../../../app/layouts/default.vue");
const publicThemeCss = read("../blocks/theme.css");
const linkPage = read("../../pages/[link]/ui/link-page.vue");
const tokens = new Map(
  [...themeCss.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => [
    name!,
    value!.replace(/\s+/g, " ").trim(),
  ]),
);
function declarations(name: string) {
  return [...themeCss.matchAll(new RegExp(`--${name}\\s*:\\s*([^;]+);`, "g"))].map((match) =>
    match[1]!.replace(/\s+/g, " ").trim(),
  );
}
/* The built stylesheet minifies whitespace, leading zeroes and short hex colours; compare on equal terms. */
const compact = (value: string) =>
  value
    .replace(/\s+/g, "")
    .replace(/\b0+\./g, ".")
    .toLowerCase()
    .replace(/#([0-9a-f])([0-9a-f])([0-9a-f])\b/g, "#$1$1$2$2$3$3");
const semantic = {
  "canvas": ["#f2f1ec", "#0e0e0e"],
  "surface": ["#ffffff", "#121212"],
  "ink": ["#111111", "#f2f0ea"],
  "muted": ["#6c6961", "#8a867d"],
  "line": ["#dcdad3", "#242424"],
  "line-strong": ["#282826", "#3a3a3a"],
  "accent": ["#d63218", "#ff4b2b"],
  "on-accent": ["#ffffff", "#0a0a0a"],
  "accent-soft": ["rgba(214, 50, 24, 0.09)", "rgba(255, 75, 43, 0.12)"],
  "field-bg": ["#f8f7f3", "#0d0d0d"],
  "success": ["#1b7a4b", "#3dd68c"],
  "danger": ["#d63218", "#ff4b2b"],
  "overlay": ["rgba(0, 0, 0, 0.48)", "rgba(0, 0, 0, 0.68)"],
} as const;
const legacy = [
  "piccolo",
  "jiren",
  "hit",
  "jira",
  "beerus",
  "gohan",
  "goten",
  "goku",
  "bulma",
  "trunks",
  "popo",
  "heles",
  "zeno",
  "progress",
  "krillin",
  "chichi",
  "roshi",
  "dodoria",
  "cell",
  "raditz",
  "whis",
  "frieza",
  "nappa",
];
const removed = [
  ...legacy,
  ...["krillin", "chichi", "roshi", "dodoria", "cell", "raditz", "whis", "frieza", "nappa"].flatMap((name) => [
    `${name}-60`,
    `${name}-10`,
  ]),
  ...["xs", "sm", "md", "lg", "xl"].map((size) => `shadow-${size}`),
  ...["i-xs", "i-sm", "i-md", "s-xs", "s-sm", "s-md", "s-lg"].map((size) => `radius-${size}`),
  "opacity-moon",
  "averta",
];
describe("console theme tokens", () => {
  it("defines every semantic role once through light-dark()", () => {
    for (const [name, [light, dark]] of Object.entries(semantic)) {
      expect(declarations(name).map(compact), name).toEqual([compact(`light-dark(${light}, ${dark})`)]);
    }
    expect(themeCss).not.toContain("@media (prefers-color-scheme");
    expect(themeCss).toMatch(/:root\[data-theme=["']?light["']?\]\s*\{\s*color-scheme:\s*light;?\s*\}/);
    expect(themeCss).toMatch(/:root\[data-theme=["']?dark["']?\]\s*\{\s*color-scheme:\s*dark;?\s*\}/);
    expect(themeCss).toMatch(/:root\[data-theme=["']?auto["']?\]\s*\{\s*color-scheme:\s*light dark;?\s*\}/);
  });

  it("removes legacy Moon aliases and keeps square geometry with one hard shadow", () => {
    for (const name of removed) expect(tokens.has(name), name).toBe(false);
    for (const [, ref] of themeCss.matchAll(/var\(--([\w-]+)(?=[,)])/g)) {
      expect(tokens.has(ref!), ref).toBe(true);
    }
    expect(tokens.get("radius-console")).toBe("0");
    expect(tokens.get("shadow-hard")).toBe("2px 2px 0 var(--hard)");
  });
});
describe("console UnoCSS preset", () => {
  const theme = preset().theme as unknown as {
    colors: Record<string, { DEFAULT?: string }>;
    fontFamily: Record<string, string>;
    boxShadow: Record<string, string>;
    borderRadius: Record<string, string>;
    opacity?: Record<string, string>;
  };

  it("maps semantic utilities onto the theme tokens", () => {
    const expected = {
      "canvas": "var(--canvas)",
      "surface": "var(--surface)",
      "ink": "var(--ink)",
      "muted": "var(--muted)",
      "line": "var(--line)",
      "line-strong": "var(--line-strong)",
      "accent": "var(--accent)",
      "on-accent": "var(--on-accent)",
      "accent-soft": "var(--accent-soft)",
      "field": "var(--field-bg)",
      "success": "var(--success)",
      "danger": "var(--danger)",
      "overlay": "var(--overlay)",
    };
    for (const [name, value] of Object.entries(expected)) {
      expect(theme.colors[name]?.DEFAULT, name).toBe(value);
    }
    expect(theme.boxShadow.hard).toBe("var(--shadow-hard)");
    expect(theme.borderRadius.console).toBe("var(--radius-console)");
    expect(theme.fontFamily.mono).toContain("var(--jetbrains-mono)");
    expect(theme.fontFamily["dm-sans"]).toContain("var(--dm-sans)");
  });

  it("drops legacy colours, geometry, shadows, opacity and typefaces from the preset", () => {
    for (const name of legacy) expect(theme.colors[name], name).toBeUndefined();
    expect(Object.keys(theme.boxShadow)).toEqual(["hard"]);
    expect(Object.keys(theme.borderRadius)).toEqual(["console"]);
    expect(theme.opacity).toBeUndefined();
    expect(theme.fontFamily.averta).toBeUndefined();
  });

  it("points every preset colour at a defined CSS token", () => {
    for (const [, ref] of JSON.stringify(theme.colors).matchAll(/var\(--([\w-]+)\)/g)) {
      expect(tokens.has(ref!), ref).toBe(true);
    }
  });
});
describe("self-hosted console typeface", () => {
  it("ships JetBrains Mono latin and cyrillic subsets for every used weight", () => {
    for (const weight of [400, 500, 600, 700]) {
      for (const subset of ["latin", "cyrillic"]) {
        expect(exists(`../public/fonts/JetBrainsMono-${weight}-${subset}.woff2`)).toBe(true);
        expect(globalCss).toContain(`JetBrainsMono-${weight}-${subset}.woff2`);
      }
    }
    expect(exists("../public/fonts/JetBrainsMono-OFL.txt")).toBe(true);
    expect(globalCss.match(/font-family: "JetBrains Mono";/g)).toHaveLength(8);
  });

  it("puts console body rules in global styles and keeps public pages on DM Sans", () => {
    expect(globalCss).toMatch(
      /body\s*\{[^}]*background-color:\s*var\(--canvas\);[^}]*color:\s*var\(--ink\);[^}]*font-family:\s*var\(--jetbrains-mono\)/,
    );
    for (const source of [appVue, layoutVue]) {
      expect([...source.matchAll(/<Body\b[^>]*>/g)].map(([tag]) => tag)).toEqual(["<Body>"]);
    }
    expect(publicThemeCss).toMatch(
      /\.link\s*\{[^}]*font-family:\s*var\(\s*--links-font,\s*var\(--dm-sans,\s*"DM Sans"\)/,
    );
    expect(publicThemeCss).toMatch(/\.link-page-shell\s*\{\s*color:\s*#000;/);
    expect(publicThemeCss).toMatch(/:root\[data-theme="dark"\]\s+\.link-page-shell\s*\{\s*color:\s*#fff;/);
    expect(linkPage).toContain('class="min-h-100dvh flex flex-col font-dm-sans link-page-shell"');
    expect(linkPage).toContain(':style="pageStyle"');
  });
});
