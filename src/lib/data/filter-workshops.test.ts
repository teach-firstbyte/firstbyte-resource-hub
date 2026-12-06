import { describe, expect, it } from "vitest";

import { filterWorkshops, getAllTags } from "./filter-workshops";
import type { Workshop } from "./types";

const workshop = (
  id: string,
  name: string,
  tags: string[] = [],
): Workshop => ({
  id,
  slug: id,
  name,
  description: "",
  tags,
  photos: [],
  materials: [],
  slides: [],
});

const workshops = [
  workshop("w1", "Python   Turtle Art", ["cs", "python", "beginner"]),
  workshop("w2", "Intro to Scratch", ["cs", "scratch", "beginner"]),
  workshop("w3", "Build Your First Website", ["cs", "web", "html"]),
];

describe("filterWorkshops", () => {
  it("returns a new list with no filters", () => {
    const result = filterWorkshops(workshops);

    expect(result.map((item) => item.name)).toEqual([
      "Build Your First Website",
      "Intro to Scratch",
      "Python   Turtle Art",
    ]);
    expect(result).not.toBe(workshops);
  });

  it("searches mixed case and ignores extra spaces", () => {
    expect(filterWorkshops(workshops, { q: "  PYTHON    turtle  " }).map((item) => item.id)).toEqual(["w1"]);
  });

  it("filters by one tag", () => {
    expect(filterWorkshops(workshops, { tags: ["beginner"] }).map((item) => item.id)).toEqual(["w2", "w1"]);
  });

  it("requires every selected tag", () => {
    expect(filterWorkshops(workshops, { tags: ["cs", "python"] }).map((item) => item.id)).toEqual(["w1"]);
  });

  it("returns no results when the search does not match", () => {
    expect(filterWorkshops(workshops, { q: "robotics" })).toEqual([]);
  });

  it("sorts names ascending and descending", () => {
    expect(filterWorkshops(workshops, { sort: "name" }).map((item) => item.id)).toEqual(["w3", "w2", "w1"]);
    expect(filterWorkshops(workshops, { sort: "name-desc" }).map((item) => item.id)).toEqual(["w1", "w2", "w3"]);
  });

  it("does not change the original list", () => {
    const before = [...workshops];
    filterWorkshops(workshops, { sort: "name-desc" });
    expect(workshops).toEqual(before);
  });
});

describe("getAllTags", () => {
  it("returns unique tags in alphabetical order", () => {
    expect(getAllTags(workshops)).toEqual([
      "beginner",
      "cs",
      "html",
      "python",
      "scratch",
      "web",
    ]);
  });
});
