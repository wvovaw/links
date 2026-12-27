import { describe, expect, it } from "vitest";

import { appHref, renderHtml, resolveBuildEnv } from "./html-env";

describe("appHref", () => {
  it("trims a trailing slash and keeps English paths unprefixed", () => {
    expect(appHref("http://localhost:3000/", "en", "/sign-in")).toBe("http://localhost:3000/sign-in");
  });

  it("prefixes Russian paths with /ru", () => {
    expect(appHref("http://localhost:3000", "ru", "/sign-in")).toBe("http://localhost:3000/ru/sign-in");
  });
});

describe("resolveBuildEnv", () => {
  it("defaults to localhost origins in development", () => {
    expect(resolveBuildEnv("development", {})).toEqual({
      appUrl: "http://localhost:3000",
      siteUrl: "http://localhost:4173",
    });
  });

  it("leaves the app URL empty in production builds", () => {
    expect(resolveBuildEnv("production", {})).toEqual({
      appUrl: "",
      siteUrl: "http://localhost:4173",
    });
  });

  it("trims explicit values and lets them override the defaults", () => {
    expect(
      resolveBuildEnv("production", {
        APP_URL: "http://app.test/",
        SITE_URL: "https://links.test/",
      }),
    ).toEqual({
      appUrl: "http://app.test",
      siteUrl: "https://links.test",
    });
  });
});

describe("renderHtml", () => {
  it("resolves the known placeholders", () => {
    const html = '<a href="%APP_URL%/ru/sign-in">войти</a><link rel="canonical" href="%SITE_URL%/ru/" />';
    expect(renderHtml(html, { appUrl: "http://app.test", siteUrl: "https://links.test" })).toBe(
      '<a href="http://app.test/ru/sign-in">войти</a><link rel="canonical" href="https://links.test/ru/" />',
    );
  });

  it("throws on an unknown placeholder and names it", () => {
    expect(() => renderHtml("<p>%NOPE%</p>", { appUrl: "", siteUrl: "" })).toThrow(/%NOPE%/);
  });
});
