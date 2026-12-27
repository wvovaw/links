import { Window } from "happy-dom";
// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

type Locale = "en" | "ru";

type PageCopy = {
  file: string;
  lang: Locale;
  title: string;
  description: string;
  skipLink: string;
  appHref: string;
  localeHref: string;
  localeHreflang: string;
  canonical: string;
  readout: string;
};

const pages: Record<Locale, PageCopy> = {
  en: {
    file: "index.html",
    lang: "en",
    title: "Links — everything you make on one page",
    description:
      "Gather your socials, sites, content, products and forms on one page. Ready-made blocks, your own theme, replies and source stats.",
    skipLink: "Skip to content",
    appHref: "%APP_URL%/sign-in",
    localeHref: "/ru/",
    localeHreflang: "ru",
    canonical: "%SITE_URL%/",
    readout: "section 01 / 04",
  },
  ru: {
    file: "ru/index.html",
    lang: "ru",
    title: "Links — всё, что ты делаешь, на одной странице",
    description:
      "Собери соцсети, сайты, контент, товары и формы на одной странице. Готовые блоки, своя тема, заявки и статистика источников.",
    skipLink: "К содержанию",
    appHref: "%APP_URL%/ru/sign-in",
    localeHref: "/",
    localeHreflang: "en",
    canonical: "%SITE_URL%/ru/",
    readout: "секция 01 / 04",
  },
};

const readPage = (locale: Locale) => {
  const html = readFileSync(resolve(process.cwd(), pages[locale].file), "utf8");
  const window = new Window({ settings: { disableCSSFileLoading: true } });
  return new window.DOMParser().parseFromString(html, "text/html");
};

type PageDocument = ReturnType<typeof readPage>;

const sectionsOf = (document: PageDocument) =>
  Array.from(document.querySelectorAll("[data-section]")).map((element) => element.getAttribute("data-section"));

const countOf = (document: PageDocument, selector: string) => document.querySelectorAll(selector).length;

describe.each(Object.keys(pages) as Locale[])("%s page", (locale) => {
  const copy = pages[locale];
  const document = readPage(locale);

  it("declares the locale, title and description", () => {
    expect(document.documentElement.lang).toBe(copy.lang);
    expect(document.querySelector("title")?.textContent?.trim()).toBe(copy.title);
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(copy.description);
  });

  it("keeps the section order", () => {
    expect(sectionsOf(document)).toEqual(["hero", "how", "features", "focus", "cta"]);
  });

  it("has the required step, feature and focus step counts", () => {
    expect(countOf(document, '[data-section="how"] [data-step]')).toBe(3);
    expect(countOf(document, '[data-section="features"] [data-feature]')).toBe(5);
    expect(countOf(document, '[data-section="focus"] [data-focus-step]')).toBe(4);
  });

  it("shows the initial localized step readout", () => {
    const readout = document.querySelector('[data-meta="step"]');
    expect(readout?.textContent?.trim()).toBe(copy.readout);
    expect(readout?.getAttribute("aria-hidden")).toBe("true");
  });

  it("points every sign-in link at the localized app sign-in URL", () => {
    const appLinks = Array.from(document.querySelectorAll("[data-app-link]"));
    expect(appLinks.length).toBeGreaterThan(0);
    for (const link of appLinks) {
      expect(link.tagName).toBe("A");
      expect(link.getAttribute("href")).toBe(copy.appHref);
    }
    expect(document.querySelectorAll("a[href*='sign-up']")).toHaveLength(0);
  });

  it("links to the other locale with its language", () => {
    const localeLinks = Array.from(document.querySelectorAll("[data-locale-link]"));
    expect(localeLinks).toHaveLength(1);
    expect(localeLinks[0]?.getAttribute("href")).toBe(copy.localeHref);
    expect(localeLinks[0]?.getAttribute("hreflang")).toBe(copy.localeHreflang);
    expect(localeLinks[0]?.getAttribute("lang")).toBe(copy.localeHreflang);
  });

  it("publishes canonical, alternate and Open Graph metadata", () => {
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(copy.canonical);

    const alternate = (hreflang: string) =>
      document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`)?.getAttribute("href");
    expect(alternate("en")).toBe("%SITE_URL%/");
    expect(alternate("ru")).toBe("%SITE_URL%/ru/");
    expect(alternate("x-default")).toBe("%SITE_URL%/");

    expect(document.querySelector('meta[property="og:title"]')?.getAttribute("content")).toBe(copy.title);
    expect(document.querySelector('meta[property="og:description"]')?.getAttribute("content")).toBe(copy.description);
    expect(document.querySelector('meta[property="og:url"]')?.getAttribute("content")).toBe(copy.canonical);
    expect(document.querySelector('meta[property="og:type"]')?.getAttribute("content")).toBe("website");
  });

  it("starts the body with the skip link and wraps content in main#main", () => {
    const firstLink = document.body.querySelector("a");
    expect(firstLink?.getAttribute("href")).toBe("#main");
    expect(firstLink?.textContent?.trim()).toBe(copy.skipLink);
    expect(document.querySelector("main#main")).not.toBeNull();
    expect(document.querySelectorAll("h1")).toHaveLength(1);
  });

  it("serves the console favicon from the landing asset prefix", () => {
    expect(document.querySelector('link[rel="icon"]')?.getAttribute("href")).toBe("/_landing/favicon.svg");
  });

  it("marks decorative svgs, block labels and readouts as hidden", () => {
    const svgs = Array.from(document.querySelectorAll("svg"));
    expect(svgs.length).toBeGreaterThan(0);
    for (const svg of svgs) {
      expect(svg.getAttribute("aria-hidden")).toBe("true");
    }

    const labels = Array.from(document.querySelectorAll('[data-section="focus"] .block-label'));
    expect(labels.length).toBeGreaterThan(0);
    for (const label of labels) {
      expect(label.getAttribute("aria-hidden")).toBe("true");
    }
  });
});

describe("locale parity", () => {
  const en = readPage("en");
  const ru = readPage("ru");

  it("has the same section order in both locales", () => {
    expect(sectionsOf(ru)).toEqual(sectionsOf(en));
  });

  it("has the same step, feature and focus step counts in both locales", () => {
    for (const selector of [
      '[data-section="how"] [data-step]',
      '[data-section="features"] [data-feature]',
      '[data-section="focus"] [data-focus-step]',
    ]) {
      expect(countOf(ru, selector), selector).toBe(countOf(en, selector));
    }
  });
});
