import { describe, expect, it } from "vitest";
import { getFeaturedProducts, getWhatsAppEstimateUrl, getWhatsAppOrderUrl } from "@/lib/product-presentation";

describe("product presentation rules", () => {
  it("encodes the actual product name and price in an order message to the business WhatsApp number", () => {
    const url = new URL(getWhatsAppOrderUrl("Black & Gold", "270.00"));
    expect(url.origin + url.pathname).toBe("https://wa.me/923405169129");
    expect(url.searchParams.get("text")).toBe("Assalam o Alaikum, I want to order Black & Gold (Rs 270/sqft). Please share details.");
    expect(url.search).toContain("Black%20%26%20Gold");
    expect(new URL(getWhatsAppOrderUrl("Verona", 200)).searchParams.get("text")).toContain("Verona (Rs 200/sqft)");
  });

  it("includes the requested area in a premium rate enquiry without showing Rs 0", () => {
    const message = new URL(getWhatsAppOrderUrl("Premium White", 0, 250, " Lahore ")).searchParams.get("text");
    expect(message).toContain("Premium White");
    expect(message).toContain("Area: 250 sqft.");
    expect(message).toContain("City: Lahore.");
    expect(message).not.toContain("Rs 0");
  });

  it("shows at most six featured products and excludes non-featured products", () => {
    const products = Array.from({ length: 8 }, (_, id) => ({ id, featured: true }));
    const hidden = { id: 99, featured: false };
    expect(getFeaturedProducts([hidden, ...products])).toEqual(products.slice(0, 6));
    expect(getFeaturedProducts([hidden, products[0]])).toEqual([products[0]]);
  });

  it("prefills all estimate details on the existing business WhatsApp number", () => {
    const url = new URL(getWhatsAppEstimateUrl({
      productName: "Black & Gold",
      length: 12,
      width: 10,
      rooms: 1,
      baseArea: 120,
      wastagePercent: 10,
      wastageArea: 12,
      totalArea: 132,
      rate: 270,
      materialCost: 35640,
    }));
    const message = url.searchParams.get("text") || "";
    expect(url.origin + url.pathname).toBe("https://wa.me/923405169129");
    expect(message).toContain("Product: Black & Gold");
    expect(message).toContain("Dimensions: 12 ft x 10 ft");
    expect(message).toContain("Rooms: 1");
    expect(message).toContain("Base area: 120 sqft");
    expect(message).toContain("Wastage (10%): 12 sqft");
    expect(message).toContain("Total required area: 132 sqft");
    expect(message).toContain("Rate: Rs 270/sqft");
    expect(message).toContain("Estimated material cost: Rs 35,640");
    expect(message).toContain("Final rate and delivery are confirmed on WhatsApp.");
  });
});
