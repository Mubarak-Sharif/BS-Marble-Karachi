import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import PremiumEnquiry from "@/components/PremiumEnquiry";

afterEach(() => vi.restoreAllMocks());

describe("premium rate enquiries", () => {
  it("requires a positive area and city before sending an enquiry", () => {
    render(<PremiumEnquiry productName="Premium White" />);
    const area = screen.getByLabelText("Required area (sqft) *") as HTMLInputElement;
    const city = screen.getByLabelText("City *") as HTMLInputElement;
    expect(area.checkValidity()).toBe(false);
    expect(city.checkValidity()).toBe(false);
    fireEvent.change(area, { target: { value: "0" } });
    expect(area.checkValidity()).toBe(false);
    fireEvent.change(area, { target: { value: "250" } });
    fireEvent.change(city, { target: { value: "Lahore" } });
    expect(area.checkValidity()).toBe(true);
    expect(city.checkValidity()).toBe(true);
  });

  it("sends the product, area and city without a zero rate", () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<PremiumEnquiry productName="Premium White" />);
    fireEvent.change(screen.getByLabelText("Required area (sqft) *"), { target: { value: "250" } });
    fireEvent.change(screen.getByLabelText("City *"), { target: { value: "Lahore" } });
    fireEvent.click(screen.getByRole("button", { name: "Rate ke liye WhatsApp karein" }));
    const url = new URL(String(open.mock.calls[0][0]));
    expect(url.pathname).toBe("/923405169129");
    expect(url.searchParams.get("text")).toContain("Premium White");
    expect(url.searchParams.get("text")).toContain("Area: 250 sqft.");
    expect(url.searchParams.get("text")).toContain("City: Lahore.");
    expect(url.searchParams.get("text")).not.toContain("Rs 0");
  });
});