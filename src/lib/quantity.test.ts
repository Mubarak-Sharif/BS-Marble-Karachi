import { describe, expect, it } from "vitest";
import { clampQuantity, clampQuantityInput, isValidQuantity, MAX_QUANTITY_SQFT, parseQuantityInput } from "./quantity";

describe("quantity input rules", () => {
  it("lets the box stay empty while typing", () => {
    expect(parseQuantityInput("")).toBeNull();
    expect(isValidQuantity("")).toBe(false);
  });
  it("typing 50 after clearing stays 50, never 150", () => {
    expect(clampQuantityInput("50")).toBe(50);
  });
  it("clamps below 1 and above the maximum only on commit", () => {
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(99999999)).toBe(MAX_QUANTITY_SQFT);
    expect(isValidQuantity("100000")).toBe(true);
    expect(isValidQuantity("100001")).toBe(false);
  });
});
