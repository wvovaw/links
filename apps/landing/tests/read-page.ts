import { Window } from "happy-dom";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const readPage = (file: string) => {
  const html = readFileSync(fileURLToPath(new URL(`../${file}`, import.meta.url)), "utf8");
  const window = new Window({ settings: { disableCSSFileLoading: true } });
  return new window.DOMParser().parseFromString(html, "text/html");
};
