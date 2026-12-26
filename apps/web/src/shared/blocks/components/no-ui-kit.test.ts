import preset from "@links/ui/preset";
import { describe, expect, it } from "vitest";

/**
 * The public page is not the constructor: its look comes from the page theme's own CSS variables, never
 * from `@links/ui`, whose components and UnoCSS preset carry the application's palette. A component that
 * reached for either would render the constructor's chrome on a visitor's page, so the rule is checked
 * against the source of every Vue component under this directory — renderers and their controls alike.
 */
const BLOCK_SOURCES = import.meta.glob("./**/*.vue", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

interface PresetTheme {
  colors: Record<string, unknown>;
  boxShadow: Record<string, unknown>;
  borderRadius: Record<string, unknown>;
  fontFamily: Record<string, unknown>;
}

const { theme } = preset() as { theme: PresetTheme };
const names = (entries: Record<string, unknown>) =>
  Object.keys(entries)
    .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");

/* The UI kit's preset utilities (`text-piccolo`, `bg-canvas`, `shadow-hard`, `font-mono`, …). */
const UI_KIT_UTILITY = new RegExp(
  `\\b(?:(?:text|bg|border|ring|from|to|via)-(?:${names(theme.colors)})` +
    `|shadow-(?:${names(theme.boxShadow)})` +
    `|rounded-(?:${names(theme.borderRadius)})` +
    `|font-(?:${names(theme.fontFamily)}))\\b`,
);

describe("public block components", () => {
  it("finds the components to check", () => {
    expect(Object.keys(BLOCK_SOURCES).length).toBeGreaterThan(0);
  });

  it("never import the constructor's UI kit", () => {
    const offenders = Object.entries(BLOCK_SOURCES)
      .filter(([, source]) => source.includes("@links/ui"))
      .map(([file]) => file);

    expect(offenders).toEqual([]);
  });

  it("never paints with the UI kit's palette", () => {
    const offenders = Object.entries(BLOCK_SOURCES)
      .filter(([, source]) => UI_KIT_UTILITY.test(source))
      .map(([file]) => file);

    expect(offenders).toEqual([]);
  });
});
