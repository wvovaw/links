import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const tokensCss = readFileSync(fileURLToPath(new URL("../src/styles/tokens.css", import.meta.url)), "utf8");

const expected = {
  "--canvas": "#f2f1ec",
  "--surface": "#ffffff",
  "--ink": "#111111",
  "--muted": "#6c6961",
  "--line": "#dcdad3",
  "--line-strong": "#282826",
  "--accent": "#d63218",
  "--on-accent": "#ffffff",
  "--accent-soft": "rgba(214, 50, 24, 0.09)",
  "--field-bg": "#f8f7f3",
  "--success": "#1b7a4b",
  "--hard": "#111111",
} as const;

describe("I light console tokens", () => {
  it("pins the twelve palette tokens from the design contract", () => {
    for (const [name, value] of Object.entries(expected)) {
      const found = tokensCss.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1]?.trim();
      expect(found, name).toBe(value);
    }
  });
});
