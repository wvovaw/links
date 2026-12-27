import { describe, expect, it } from "vitest";

import { appHref, renderHtml, resolveBuildEnv } from "./html-env.ts";

describe("appHref", () => {
  it("builds English and Russian sign-in links and trims a trailing slash", () => {
    expect(appHref("http://localhost:3000/", "en", "/sign-in")).toBe("http://localhost:3000/sign-in");
    expect(appHref("http://localhost:3000", "ru", "/sign-in")).toBe("http://localhost:3000/ru/sign-in");
  });
});

describe("resolveBuildEnv", () => {
  it("defaults development to local app and preview origins", () => {
    expect(resolveBuildEnv("development", {})).toEqual({
      appUrl: "http://localhost:3000",
      siteUrl: "http://localhost:4173",
    });
  });

  it("defaults production to same-origin sign-in links", () => {
    expect(resolveBuildEnv("production", {})).toEqual({
      appUrl: "",
      siteUrl: "http://localhost:4173",
    });
  });

  it("trims explicit values and lets them override defaults", () => {
    expect(resolveBuildEnv("production", { APP_URL: "http://app.test/", SITE_URL: "https://links.test/" })).toEqual({
      appUrl: "http://app.test",
      siteUrl: "https://links.test",
    });
  });
});

describe("renderHtml", () => {
  it("resolves app and site placeholders", () => {
    const html = '<a href="%APP_URL%/ru/sign-in">ru</a><link rel="canonical" href="%SITE_URL%/ru/" />';
    expect(renderHtml(html, { appUrl: "http://app.test", siteUrl: "https://links.test" })).toBe(
      '<a href="http://app.test/ru/sign-in">ru</a><link rel="canonical" href="https://links.test/ru/" />',
    );
  });

  it("throws on an unknown placeholder and names it", () => {
    expect(() => renderHtml("<p>%NOPE%</p>", { appUrl: "", siteUrl: "https://links.test" })).toThrow(/%NOPE%/);
  });
});
