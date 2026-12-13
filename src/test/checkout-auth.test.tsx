import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Checkout from "@/pages/Checkout";
import Login from "@/pages/Login";
import Register from "@/pages/Register";

const mocks = vi.hoisted(() => ({ login: vi.fn(), register: vi.fn(), addOrder: vi.fn(), clearCart: vi.fn(), copy: vi.fn() }));
vi.mock("@/contexts/AuthContext", () => ({ useAuth: () => ({ user: { id: "customer" }, profile: null, login: mocks.login, register: mocks.register }) }));
vi.mock("@/contexts/CartContext", () => ({ useCart: () => ({ cart: [{ productId: "marble", quantity: 2 }], clearCart: mocks.clearCart }) }));
vi.mock("@/contexts/DataContext", () => ({ useData: () => ({ products: [{ id: "marble", name: "Black & Gold", price_per_sqft: 270 }], settings: { whatsapp_number: "923405169129" } }) }));
vi.mock("@/contexts/OrderContext", () => ({ useOrders: () => ({ addOrder: mocks.addOrder }) }));
vi.mock("@/components/TopBar", () => ({ default: () => null }));
vi.mock("@/components/BottomNav", () => ({ default: () => null }));
vi.mock("@/assets/marbles", () => ({ productImageMap: {} }));
vi.mock("@/hooks/use-toast", () => ({ useToast: () => ({ toast: vi.fn() }) }));
function show(component: React.ReactNode) {
  render(<MemoryRouter initialEntries={["/test"]}><Routes><Route path="/test" element={component} /><Route path="/" element={<h1>Home reached</h1>} /></Routes></MemoryRouter>);
}
beforeEach(() => { vi.clearAllMocks(); Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: mocks.copy.mockResolvedValue(undefined) } }); });
afterEach(cleanup);
describe("checkout payment copy rules", () => {
  it.each([["Copy EasyPaisa number", "03321296311"], ["Copy Meezan account number", "10290114844528"], ["Copy Meezan IBAN", "PK23MEZN0010290114844528"]])("%s copies the exact value", async (button, value) => {
    show(<Checkout />);
    fireEvent.click(screen.getByRole("button", { name: button }));
    await waitFor(() => expect(mocks.copy).toHaveBeenCalledWith(value));
    expect(mocks.addOrder).not.toHaveBeenCalled();
    expect(mocks.clearCart).not.toHaveBeenCalled();
  });
});
describe("email/password screens", () => {
  it("takes a successful login home", async () => {
    mocks.login.mockResolvedValue({ success: true }); show(<Login />);
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "customer@example.com" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "test-password" } });
    fireEvent.click(screen.getByRole("button", { name: /^Login$/ }));
    expect(await screen.findByRole("heading", { name: "Home reached" })).toBeInTheDocument();
  });
  it("keeps invalid credentials on login with a friendly error", async () => {
    mocks.login.mockResolvedValue({ success: false, message: "Invalid login credentials" }); show(<Login />);
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "customer@example.com" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "wrong-password" } });
    fireEvent.click(screen.getByRole("button", { name: /^Login$/ }));
    expect(await screen.findByRole("alert")).toHaveTextContent("The email or password is incorrect. Please try again.");
    expect(screen.queryByRole("heading", { name: "Home reached" })).not.toBeInTheDocument();
  });
  it("takes successful signup home without a verification step", async () => {
    mocks.register.mockResolvedValue({ success: true }); show(<Register />);
    for (const [label, value] of [["Full Name", "Customer"], ["Email", "customer@example.com"], ["Phone", "03001234567"], ["Password", "test-password"]]) fireEvent.change(screen.getByLabelText(label), { target: { value } });
    fireEvent.click(screen.getByRole("button", { name: /^Sign Up$/ }));
    expect(await screen.findByRole("heading", { name: "Home reached" })).toBeInTheDocument();
    expect(mocks.register).toHaveBeenCalledWith("Customer", "customer@example.com", "03001234567", "test-password");
  });
});
