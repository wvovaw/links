export type NavSection = "index" | "links" | "account";

const normalize = (path: string) => path.replace(/\/+$/, "") || "/";

/** The dashboard is the root only; links and account stay active on their nested screens. */
export function isNavSectionActive(section: NavSection, currentPath: string, targetPath: string): boolean {
  const current = normalize(currentPath);
  const target = normalize(targetPath);

  return section === "index" ? current === target : current === target || current.startsWith(`${target}/`);
}
