import { describe, expect, it } from "vitest";

import { filterPortfolio, portfolioProjects } from "@/lib/portfolio-content";

describe("portfolio filters", () => {
  it("shows every entry for the All filter", () => {
    expect(filterPortfolio(portfolioProjects, "All")).toHaveLength(5);
  });

  it("shows only cafe work when Aesthetic Cafes is selected", () => {
    const filtered = filterPortfolio(portfolioProjects, "Aesthetic Cafes");

    expect(filtered).toHaveLength(2);
    expect(filtered.every((project) => project.category === "Aesthetic Cafes")).toBe(true);
  });

  it("keeps the skincare and lifestyle categories available", () => {
    expect(filterPortfolio(portfolioProjects, "Skincare & Makeup")).toHaveLength(1);
    expect(filterPortfolio(portfolioProjects, "Lux Lifestyle")).toHaveLength(2);
  });
});