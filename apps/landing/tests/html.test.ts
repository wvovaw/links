import { Window } from "happy-dom";
// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

type PageExpectation = {
  file: string;
  lang: "en" | "ru";
  appHref: string;
  localeHref: string;
};

const pages: PageExpectation[] = [
  { file: "index.html", lang: "en", appHref: "%APP_URL%/sign-in", localeHref: "/ru/" },
  { file: "ru/index.html", lang: "ru", appHref: "%APP_URL%/ru/sign-in", localeHref: "/" },
];

const parsePage = (file: string) => {
  const html = readFileSync(resolve(process.cwd(), file), "utf8");
  const window = new Window({ settings: { disableCSSFileLoading: true } });
  return new window.DOMParser().parseFromString(html, "text/html");
};

describe.each(pages)("$file", ({ file, lang, appHref, localeHref }) => {
  const document = parsePage(file);

  it("declares the locale and a title", () => {
    expect(document.documentElement.lang).toBe(lang);
    expect(document.querySelector("title")?.textContent?.trim()).toBeTruthy();
  });

  it("has one sign-in link on the localized app URL", () => {
    const appLinks = document.querySelectorAll("[data-app-link]");
    expect(appLinks).toHaveLength(1);
    expect(appLinks[0]?.getAttribute("href")).toBe(appHref);
  });

  it("links to the other locale", () => {
    const localeLinks = document.querySelectorAll("[data-locale-link]");
    expect(localeLinks).toHaveLength(1);
    expect(localeLinks[0]?.getAttribute("href")).toBe(localeHref);
  });
});
