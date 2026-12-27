export type NavSection = "dashboard" | "links" | "account";

const normalize = (path: string) => path.replace(/\/+$/, "") || "/";

/** The dashboard is its own route only; links and account stay active on their nested screens. */
export function isNavSectionActive(section: NavSection, currentPath: string, targetPath: string): boolean {
  const current = normalize(currentPath);
  const target = normalize(targetPath);

  return section === "dashboard" ? current === target : current === target || current.startsWith(`${target}/`);
}
