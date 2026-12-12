import { describe, expect, it } from "vitest";
import { getFeaturedProducts, getWhatsAppOrderUrl } from "@/lib/product-presentation";

describe("product presentation rules", () => {
  it("encodes the actual product name and price in an order message to the business WhatsApp number", () => {
    const url = new URL(getWhatsAppOrderUrl("Black & Gold", "270.00"));
    expect(url.origin + url.pathname).toBe("https://wa.me/923405169129");
    expect(url.searchParams.get("text")).toBe("Assalam o Alaikum, I want to order Black & Gold (Rs 270/sqft). Please share details.");
    expect(url.search).toContain("Black%20%26%20Gold");
    expect(new URL(getWhatsAppOrderUrl("Verona", 200)).searchParams.get("text")).toContain("Verona (Rs 200/sqft)");
  });

  it("shows at most six featured products and excludes non-featured products", () => {
    const products = Array.from({ length: 8 }, (_, id) => ({ id, featured: true }));
    const hidden = { id: 99, featured: false };
    expect(getFeaturedProducts([hidden, ...products])).toEqual(products.slice(0, 6));
    expect(getFeaturedProducts([hidden, products[0]])).toEqual([products[0]]);
  });
});