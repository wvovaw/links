import { Window } from "happy-dom";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

type Locale = "en" | "ru";

interface PageData {
  path: string;
  title: string;
  description: string;
  skip: string;
  appHref: string;
  canonical: string;
  localeHref: string;
  localeHreflang: string;
  localeLang: string;
  localeLabel: string;
  steps: string[];
  features: string[];
  stickers: string[];
  copy: string[];
}

const PAGES: Record<Locale, PageData> = {
  en: {
    path: "index.html",
    title: "Links — everything you make on one page",
    description:
      "Gather your socials, sites, content, products and forms on one page. Ready-made blocks, your own theme, replies and source stats.",
    skip: "Skip to content",
    appHref: "%APP_URL%/sign-in",
    canonical: "%SITE_URL%/",
    localeHref: "/ru/",
    localeHreflang: "ru",
    localeLang: "ru",
    localeLabel: "Русский",
    steps: ["Build", "Style", "Share"],
    features: [
      "Block constructor",
      "Your own theme",
      "Forms and replies",
      "Stats and sources",
      "Tagged shares and QR codes",
    ],
    stickers: ["links", "gallery", "form", "stats", "QR", "reviews", "products", "music", "video", "map", "FAQ"],
    copy: [
      "everything you make, one page",
      "Put everything you make on one page",
      "Socials, sites, posts, products, music and forms in one place. Build a page from blocks in minutes, make it feel like you, and see who came and where from.",
      "scroll down",
      "how it works",
      "Three steps to your page",
      "Add links to your socials and sites, pictures, video, music, products, a map and forms from ready-made blocks.",
      "Pick a background, accent, font, corner radius and button style. The page fits your taste.",
      "Publish at a short address, share a link tagged for each channel or show a QR code.",
      "all inside",
      "What a page is made of",
      "Links, socials, galleries, video, music, a map, FAQ, products, a countdown — add, reorder and edit without code.",
      "Background, accent, font, radius, scrim and button style — every page gets its own character.",
      "Take messages and collect email addresses right on the page; replies are stored with you.",
      "See views, visitors per day and clicks by block — and where people came from: search, social, referrals, campaigns.",
      "Copy a link with UTM tags for each channel or show a QR code.",
      "put it together",
      "From scattered pieces to a finished page",
      "Stickers, links, pictures and forms come together into a tidy page as you scroll.",
      "Ready to build your page?",
      "Sign in and add your first block — the rest comes together quickly.",
      "Links — pages built from blocks",
      "sign in",
    ],
  },
  ru: {
    path: "ru/index.html",
    title: "Links — всё, что ты делаешь, на одной странице",
    description:
      "Собери соцсети, сайты, контент, товары и формы на одной странице. Готовые блоки, своя тема, заявки и статистика источников.",
    skip: "К содержанию",
    appHref: "%APP_URL%/ru/sign-in",
    canonical: "%SITE_URL%/ru/",
    localeHref: "/",
    localeHreflang: "en",
    localeLang: "en",
    localeLabel: "English",
    steps: ["Собери", "Оформи", "Поделись"],
    features: [
      "Конструктор блоков",
      "Своя тема",
      "Формы и заявки",
      "Статистика и источники",
      "Шаринг с метками и QR-кодом",
    ],
    stickers: ["ссылки", "галерея", "форма", "статистика", "QR", "отзывы", "товары", "музыка", "видео", "карта", "FAQ"],
    copy: [
      "всё своё — на одной странице",
      "Собери всё, что делаешь в интернете, на одной странице",
      "Соцсети, сайты, статьи, товары, музыка и формы — в одном месте. Собери страницу из блоков за пару минут, задай ей своё настроение и смотри, кто пришёл и откуда.",
      "листай ниже",
      "как это работает",
      "Три шага — и страница готова",
      "Добавь ссылки на соцсети и сайты, картинки, видео, музыку, товары, карту и формы — из готовых блоков.",
      "Выбери фон, акцент, шрифт, радиус и стиль кнопок. Страница подстроится под тебя.",
      "Опубликуй по короткому адресу, отправь ссылку с метками под конкретный канал или покажи QR-код.",
      "всё уже внутри",
      "Из чего состоит страница",
      "Ссылки, соцсети, галереи, видео, музыка, карта, FAQ, товары, обратный отсчёт — добавляй, меняй местами и редактируй без кода.",
      "Фон, акцент, шрифт, радиус, подложка и стиль кнопок — у каждой страницы свой характер.",
      "Принимай сообщения и собирай почту прямо на странице: ответы сохраняются у тебя.",
      "Смотри просмотры, посетителей по дням и клики по блокам — и откуда пришли люди: поиск, соцсети, рефералы, рассылки.",
      "Копируй ссылку с UTM-метками под каждый канал или покажи QR-код.",
      "собери как конструктор",
      "Из разбросанных кусочков — в готовую страницу",
      "Стикеры, ссылки, картинки и формы сами собираются в аккуратную страницу, пока ты листаешь.",
      "Готово собрать свою страницу?",
      "Войди и добавь первый блок — остальное соберётся само.",
      "Links — страницы из блоков",
      "войти",
    ],
  },
};

const SECTION_ORDER = ["hero", "how", "features", "assembly", "cta"];

function readPage(locale: Locale): Document {
  const html = readFileSync(fileURLToPath(new URL(`../${PAGES[locale].path}`, import.meta.url)), "utf8");
  const window = new Window();
  window.document.write(html);
  return window.document as unknown as Document;
}

function normalizedText(document: Document): string {
  return (document.body.textContent ?? "").replace(/\s+/g, " ").trim();
}

function metaContent(document: Document, selector: string): string | null | undefined {
  return document.querySelector(selector)?.getAttribute("content");
}

describe.each<Locale>(["en", "ru"])("landing page (%s)", (locale) => {
  const page = PAGES[locale];

  it("sets locale, title, description and SEO metadata", () => {
    const document = readPage(locale);

    expect(document.documentElement.getAttribute("lang")).toBe(locale);
    expect(document.querySelector("title")?.textContent?.trim()).toBe(page.title);
    expect(metaContent(document, 'meta[name="description"]')).toBe(page.description);

    const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href");
    expect(canonical).toBe(page.canonical);
    expect(metaContent(document, 'meta[property="og:title"]')).toBe(page.title);
    expect(metaContent(document, 'meta[property="og:description"]')).toBe(page.description);
    expect(metaContent(document, 'meta[property="og:url"]')).toBe(canonical);
    expect(metaContent(document, 'meta[property="og:type"]')).toBe("website");

    const alternates = Object.fromEntries(
      [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((link) => [
        link.getAttribute("hreflang"),
        link.getAttribute("href"),
      ]),
    );
    expect(alternates).toEqual({
      "en": "%SITE_URL%/",
      "ru": "%SITE_URL%/ru/",
      "x-default": "%SITE_URL%/",
    });
  });

  it("renders sections, steps and feature cards in the approved order", () => {
    const document = readPage(locale);

    const sections = [...document.querySelectorAll("[data-section]")].map((section) =>
      section.getAttribute("data-section"),
    );
    expect(sections).toEqual(SECTION_ORDER);

    const stepTitles = [...document.querySelectorAll('[data-section="how"] [data-step] h3')].map((el) =>
      el.textContent?.trim(),
    );
    expect(stepTitles).toEqual(page.steps);
    expect(document.querySelectorAll('[data-section="how"] [data-step]')).toHaveLength(3);

    const featureTitles = [...document.querySelectorAll('[data-section="features"] [data-feature] h3')].map((el) =>
      el.textContent?.trim(),
    );
    expect(featureTitles).toEqual(page.features);
    expect(document.querySelectorAll('[data-section="features"] [data-feature]')).toHaveLength(5);
  });

  it("points every sign-in anchor at the localized sign-in page", () => {
    const document = readPage(locale);

    const appLinks = [...document.querySelectorAll("[data-app-link]")];
    expect(appLinks.length).toBeGreaterThanOrEqual(1);
    for (const link of appLinks) {
      expect(link.tagName).toBe("A");
      expect(link.getAttribute("href")).toBe(page.appHref);
    }
    expect(document.querySelectorAll('a[href*="sign-up"]')).toHaveLength(0);
  });

  it("wires the language switch to the other locale", () => {
    const document = readPage(locale);

    const localeLinks = [...document.querySelectorAll("[data-locale-link]")];
    expect(localeLinks).toHaveLength(1);
    const switchLink = localeLinks[0];
    expect(switchLink?.getAttribute("href")).toBe(page.localeHref);
    expect(switchLink?.getAttribute("hreflang")).toBe(page.localeHreflang);
    expect(switchLink?.getAttribute("lang")).toBe(page.localeLang);
    expect(switchLink?.textContent?.trim()).toBe(page.localeLabel);

    expect(document.querySelectorAll("body [lang]")).toHaveLength(1);
  });

  it("has skip link, main landmark, one h1 and accessible decorations", () => {
    const document = readPage(locale);

    const firstAnchor = document.body.querySelector("a");
    expect(firstAnchor?.getAttribute("href")).toBe("#main");
    expect(firstAnchor?.textContent?.trim()).toBe(page.skip);
    expect(document.querySelector("main#main")).not.toBeNull();
    expect(document.querySelectorAll("h1")).toHaveLength(1);

    expect(document.querySelector("body > header")).not.toBeNull();
    expect(document.querySelector("body > footer")).not.toBeNull();
    expect(document.querySelector("main header")).toBeNull();
    expect(document.querySelector("main footer")).toBeNull();

    const svgs = [...document.querySelectorAll("svg")];
    expect(svgs.length).toBeGreaterThan(0);
    for (const svg of svgs) {
      expect(svg.getAttribute("aria-hidden")).toBe("true");
    }

    const stage = document.querySelector('[data-section="assembly"] .assembly-stage');
    expect(stage?.getAttribute("aria-hidden")).toBe("true");
    const stickers = [...document.querySelectorAll('[data-section="assembly"] .sticker')];
    expect(stickers.map((sticker) => sticker.textContent?.trim())).toEqual(page.stickers);
    for (const sticker of stickers) {
      expect(sticker.getAttribute("aria-hidden")).toBe("true");
    }
  });

  it("serves the G favicon and marks decorative art as hidden", () => {
    const document = readPage(locale);

    const icon = document.querySelector('link[rel="icon"]');
    expect(icon?.getAttribute("type")).toBe("image/svg+xml");
    expect(icon?.getAttribute("href")).toBe("/_landing/favicon.svg");

    const decorative = [...document.querySelectorAll("svg, .hero-visual, .assembly-stage, .sticker, .card-icon")];
    expect(decorative.length).toBeGreaterThan(0);
    for (const element of decorative) {
      expect(element.getAttribute("aria-hidden")).toBe("true");
    }
  });

  it("contains the approved copy deck", () => {
    const document = readPage(locale);
    const text = normalizedText(document);

    for (const fragment of page.copy) {
      expect(text).toContain(fragment);
    }

    if (locale === "en") {
      const withoutSwitch = document.body.cloneNode(true) as HTMLElement;
      withoutSwitch.querySelector("[data-locale-link]")?.remove();
      expect(withoutSwitch.textContent).not.toMatch(/[\u0400-\u04ff]/);
    }
  });
});

describe("landing locale parity", () => {
  it("keeps the same section order and card counts in both locales", () => {
    const pages = (["en", "ru"] as const).map(readPage);
    const [en, ru] = pages;

    for (const document of pages) {
      expect([...document.querySelectorAll("[data-section]")].map((el) => el.getAttribute("data-section"))).toEqual(
        SECTION_ORDER,
      );
      expect(document.querySelectorAll('[data-section="how"] [data-step]')).toHaveLength(3);
      expect(document.querySelectorAll('[data-section="features"] [data-feature]')).toHaveLength(5);
      expect(document.querySelectorAll('[data-section="assembly"] .sticker')).toHaveLength(11);
    }

    expect(ru.querySelectorAll("[data-section]").length).toBe(en.querySelectorAll("[data-section]").length);
    expect(normalizedText(ru)).not.toContain("Put everything you make on one page");
  });
});
