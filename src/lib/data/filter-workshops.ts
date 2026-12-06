import type { Workshop } from "./types";

export type WorkshopFilters = {
  q?: string;
  tags?: string[];
  sort?: "name" | "name-desc";
};

const normalizeText = (value: string) =>
  value.trim().toLowerCase().replace(/\s+/g, " ");

export function filterWorkshops(
  workshops: Workshop[],
  filters: WorkshopFilters = {},
): Workshop[] {
  const query = normalizeText(filters.q ?? "");
  const selectedTags = filters.tags ?? [];

  const filtered = workshops.filter((workshop) => {
    const matchesQuery =
      !query || normalizeText(workshop.name).includes(query);
    const workshopTags = new Set(workshop.tags.map(normalizeText));
    const matchesTags = selectedTags.every((tag) =>
      workshopTags.has(normalizeText(tag)),
    );

    return matchesQuery && matchesTags;
  });

  return [...filtered].sort((left, right) => {
    const comparison = left.name.localeCompare(right.name, undefined, {
      sensitivity: "base",
    });
    return filters.sort === "name-desc" ? -comparison : comparison;
  });
}

export function getAllTags(workshops: Workshop[]): string[] {
  const tags = new Set(workshops.flatMap((workshop) => workshop.tags));
  return [...tags].sort((left, right) =>
    left.localeCompare(right, undefined, { sensitivity: "base" }),
  );
}
