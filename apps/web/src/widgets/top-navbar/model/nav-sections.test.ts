import { describe, expect, it } from "vitest";

import { isNavSectionActive } from "./nav-sections";

describe("nav sections", () => {
  it("marks the dashboard on its own route only", () => {
    expect(isNavSectionActive("dashboard", "/dashboard", "/dashboard")).toBe(true);
    expect(isNavSectionActive("dashboard", "/links", "/dashboard")).toBe(false);
    expect(isNavSectionActive("dashboard", "/dashboard/other", "/dashboard")).toBe(false);
  });

  it("keeps links and account active on their nested screens", () => {
    expect(isNavSectionActive("links", "/links", "/links")).toBe(true);
    expect(isNavSectionActive("links", "/links/constructor/1", "/links")).toBe(true);
    expect(isNavSectionActive("links", "/links-other", "/links")).toBe(false);
    expect(isNavSectionActive("account", "/account/danger", "/account")).toBe(true);
  });

  it("ignores a trailing slash in localized paths", () => {
    expect(isNavSectionActive("links", "/ru/links/", "/ru/links")).toBe(true);
  });
});
