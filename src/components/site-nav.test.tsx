import { describe, expect, it } from "vitest";

import { isLinkActive } from "./site-nav";

describe("isLinkActive", () => {
  it("matches Home only on the exact root path", () => {
    expect(isLinkActive("/", "/")).toBe(true);
    expect(isLinkActive("/workshops", "/")).toBe(false);
  });

  it("matches a link on its exact path", () => {
    expect(isLinkActive("/workshops", "/workshops")).toBe(true);
    expect(isLinkActive("/events", "/events")).toBe(true);
  });

  it("matches a link on a nested sub-page, e.g. /workshops/<slug>", () => {
    expect(isLinkActive("/workshops/some-slug", "/workshops")).toBe(true);
  });

  it("does not match a different link", () => {
    expect(isLinkActive("/events", "/workshops")).toBe(false);
    expect(isLinkActive("/workshops-archive", "/workshops")).toBe(false);
  });
});
