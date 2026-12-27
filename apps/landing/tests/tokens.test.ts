import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

describe("G palette tokens", () => {
  it("pins the exact design-contract values in tokens.css", () => {
    const css = readFileSync(fileURLToPath(new URL("../src/styles/tokens.css", import.meta.url)), "utf8");

    for (const value of [
      "#fbf7ea",
      "#f5f0df",
      "#fffdf6",
      "#1b2432",
      "#6d6a5f",
      "rgba(27, 36, 50, 0.2)",
      "#e5482e",
      "#ffe98a",
      "#ffd84d",
      "#2e7d4f",
      "#fbf8ee",
    ]) {
      expect(css).toContain(value);
    }
  });
});
