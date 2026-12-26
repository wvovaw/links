import { describe, expect, it } from "vitest";

import { isNavSectionActive } from "./nav-sections";

describe("nav sections", () => {
  it("marks the dashboard on the root only", () => {
    expect(isNavSectionActive("index", "/", "/")).toBe(true);
    expect(isNavSectionActive("index", "/links", "/")).toBe(false);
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
