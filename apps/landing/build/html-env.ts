export type Locale = "en" | "ru";

export type BuildEnv = {
  appUrl: string;
  siteUrl: string;
};

const PLACEHOLDER = /%[A-Z0-9_]+%/g;

const trimTrailingSlash = (value: string): string => value.replace(/\/+$/, "");

export function appHref(appUrl: string, locale: Locale, path: "/sign-in"): string {
  const base = trimTrailingSlash(appUrl);
  return `${base}${locale === "ru" ? "/ru" : ""}${path}`;
}

export function resolveBuildEnv(mode: string, env: Record<string, string | undefined>): BuildEnv {
  const appDefault = mode === "development" ? "http://localhost:3000" : "";
  return {
    appUrl: trimTrailingSlash(env.APP_URL ?? appDefault),
    siteUrl: trimTrailingSlash(env.SITE_URL ?? "http://localhost:4173"),
  };
}

export function renderHtml(html: string, values: BuildEnv): string {
  const unknown = [...html.matchAll(PLACEHOLDER)]
    .map(([token]) => token)
    .find((token) => token !== "%APP_URL%" && token !== "%SITE_URL%");
  if (unknown) {
    throw new Error(`Unknown HTML placeholder: ${unknown}`);
  }
  return html.replaceAll("%APP_URL%", values.appUrl).replaceAll("%SITE_URL%", values.siteUrl);
}
