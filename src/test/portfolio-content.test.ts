import { describe, expect, it } from "vitest";

import {
  filterPortfolio,
  instagramUrl,
  portfolioFilters,
  portfolioProjects,
} from "@/lib/portfolio-content";

describe("portfolio filters", () => {
  it("shows every entry for the All filter", () => {
    expect(filterPortfolio(portfolioProjects, "All")).toEqual(portfolioProjects);
  });

  it("only returns projects tagged with each selected category", () => {
    for (const filter of portfolioFilters.slice(1)) {
      const filtered = filterPortfolio(portfolioProjects, filter);

      expect(filtered.length).toBeGreaterThan(0);
      expect(
        filtered.every((project) => project.categories.includes(filter))
      ).toBe(true);
    }
  });

  it("links visitors to AJ's new Instagram account", () => {
    expect(instagramUrl).toBe("https://www.instagram.com/j.aparaaaaa/");
  });
});