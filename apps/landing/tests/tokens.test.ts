import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

describe("G palette tokens", () => {
  it("pins the exact design-contract values in tokens.css", () => {
    const css = readFileSync(fileURLToPath(new URL("../src/styles/tokens.css", import.meta.url)), "utf8");

    const tokens = Object.fromEntries(
      [...css.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)].map(([, name, value]): [string, string] => [
        name,
        value.trim(),
      ]),
    );

    expect(tokens).toMatchObject({
      "--paper": "#fbf7ea",
      "--canvas": "#f5f0df",
      "--surface": "#fffdf6",
      "--ink": "#1b2432",
      "--muted": "#6d6a5f",
      "--line": "rgba(27, 36, 50, 0.2)",
      "--accent": "#e5482e",
      "--accent-soft": "#ffe98a",
      "--bolt": "#ffd84d",
      "--success": "#2e7d4f",
      "--field-bg": "#fbf8ee",
    });
  });
});
