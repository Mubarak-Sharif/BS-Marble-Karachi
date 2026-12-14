import { describe, expect, it } from "vitest";
import { calculateMarbleEstimate } from "@/lib/calculator";

describe("marble material estimates", () => {
  it("adds the default 10 percent wastage and calculates each area and material cost separately", () => {
    expect(calculateMarbleEstimate({ length: 12, width: 10, rooms: 1, wastagePercent: 10, pricePerSqft: 270 })).toEqual({
      rooms: 1,
      wastagePercent: 10,
      baseArea: 120,
      wastageArea: 12,
      totalArea: 132,
      rate: 270,
      materialCost: 35640,
    });
  });

  it("never creates a zero-rupee estimate for a price-on-request product", () => {
    const estimate = calculateMarbleEstimate({ length: 12, width: 10, rooms: 2, wastagePercent: 10, pricePerSqft: 0 });
    expect(estimate.rate).toBeNull();
    expect(estimate.materialCost).toBeNull();
    expect(estimate.totalArea).toBe(264);
  });

  it("does not present a zero-rupee cost when dimensions are missing", () => {
    const estimate = calculateMarbleEstimate({ length: "", width: "", rooms: 1, wastagePercent: 10, pricePerSqft: 270 });
    expect(estimate.materialCost).toBeNull();
  });
});
