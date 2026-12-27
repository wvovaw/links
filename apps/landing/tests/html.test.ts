import { Window } from "happy-dom";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

function parsePage(relativePath: string): Document {
  const html = readFileSync(fileURLToPath(new URL(`../${relativePath}`, import.meta.url)), "utf8");
  const window = new Window();
  window.document.write(html);
  return window.document as unknown as Document;
}

describe("landing HTML skeletons", () => {
  it.each([
    {
      path: "index.html",
      lang: "en",
      appHref: "%APP_URL%/sign-in",
      localeHref: "/ru/",
    },
    {
      path: "ru/index.html",
      lang: "ru",
      appHref: "%APP_URL%/ru/sign-in",
      localeHref: "/",
    },
  ])("$path has locale, title, app link and locale switch", ({ path, lang, appHref, localeHref }) => {
    const document = parsePage(path);

    expect(document.documentElement.getAttribute("lang")).toBe(lang);
    expect(document.querySelector("title")?.textContent?.trim()).toBeTruthy();

    const appLinks = document.querySelectorAll("[data-app-link]");
    expect(appLinks).toHaveLength(1);
    expect(appLinks[0]?.getAttribute("href")).toBe(appHref);

    const localeLinks = document.querySelectorAll("[data-locale-link]");
    expect(localeLinks).toHaveLength(1);
    expect(localeLinks[0]?.getAttribute("href")).toBe(localeHref);
  });
});
