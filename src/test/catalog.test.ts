import { describe, expect, it } from "vitest";
import { getFilterValueCounts, matchesFilterValue, sortCatalogProducts } from "@/lib/catalog";

const products = [
  { name: "Premium featured", price_per_sqft: 0, featured: true },
  { name: "Priced standard", price_per_sqft: 200, featured: false },
  { name: "Priced featured", price_per_sqft: 300, featured: true },
  { name: "Premium standard", price_per_sqft: 0, featured: false },
  { name: "Lower price", price_per_sqft: 100, featured: false },
];

describe("catalog presentation", () => {
  it("orders featured priced products first, other priced products next, and price-on-request products last", () => {
    expect(sortCatalogProducts(products, "featured").map(product => product.name)).toEqual([
      "Priced featured",
      "Priced standard",
      "Lower price",
      "Premium featured",
      "Premium standard",
    ]);
  });

  it("keeps price-on-request products last in both price directions", () => {
    expect(sortCatalogProducts(products, "price-asc").map(product => product.name)).toEqual([
      "Lower price", "Priced standard", "Priced featured", "Premium featured", "Premium standard",
    ]);
    expect(sortCatalogProducts(products, "price-desc").map(product => product.name)).toEqual([
      "Priced featured", "Priced standard", "Lower price", "Premium featured", "Premium standard",
    ]);
  });

  it("matches individual comma-separated color and usage values without partial matches", () => {
    expect(matchesFilterValue("White, Grey, Beige", "grey")).toBe(true);
    expect(matchesFilterValue("Light Grey, White", "Grey")).toBe(false);
    expect(matchesFilterValue("Flooring, Countertops", "Countertops")).toBe(true);
  });

  it("counts each comma-separated filter option once per product", () => {
    const options = getFilterValueCounts([
      { price_per_sqft: 1, featured: false, color: "White, Grey" },
      { price_per_sqft: 1, featured: false, color: "white, Beige" },
    ], "color");
    expect(options).toEqual([
      { value: "Beige", count: 1 },
      { value: "Grey", count: 1 },
      { value: "White", count: 2 },
    ]);
  });
});
