export type LandingLocale = "en" | "ru";

export interface BuildEnv {
  appUrl: string;
  siteUrl: string;
}

function trimTrailingSlash(value: string): string {
  return value.replace(/\/+$/, "");
}

export function appHref(appUrl: string, locale: LandingLocale, path: "/sign-in"): string {
  return `${trimTrailingSlash(appUrl)}${locale === "ru" ? "/ru" : ""}${path}`;
}

export function resolveBuildEnv(mode: string, env: Record<string, string | undefined>): BuildEnv {
  const appDefault = mode === "development" ? "http://localhost:3000" : "";
  return {
    appUrl: trimTrailingSlash(env.APP_URL ?? appDefault),
    siteUrl: trimTrailingSlash(env.SITE_URL ?? "http://localhost:4173"),
  };
}

export function renderHtml(html: string, values: BuildEnv): string {
  const rendered = html.replaceAll("%APP_URL%", values.appUrl).replaceAll("%SITE_URL%", values.siteUrl);
  const unknown = rendered.match(/%[A-Z0-9_]+%/);
  if (unknown) {
    throw new Error(`Unknown HTML placeholder: ${unknown[0]}`);
  }
  return rendered;
}
