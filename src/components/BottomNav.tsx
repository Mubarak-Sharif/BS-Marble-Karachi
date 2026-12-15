import { Link, useLocation } from "react-router-dom";
import { Home, Grid3X3, ShoppingCart, ClipboardList, User } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

const tabs = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/categories", icon: Grid3X3, label: "Categories" },
  { path: "/cart", icon: ShoppingCart, label: "Cart" },
  { path: "/orders", icon: ClipboardList, label: "Orders" },
  { path: "/profile", icon: User, label: "Profile" },
];

const BottomNav = () => {
  const location = useLocation();
  const { getItemCount } = useCart();
  const cartCount = getItemCount();

  return (
    <nav aria-label="Customer navigation" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }} className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-t border-border md:hidden">
      <div className="flex items-center justify-around h-16">
        {tabs.map(({ path, icon: Icon, label }) => {
          const active = path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);
          const ariaLabel = label === "Cart" && cartCount > 0 ? `Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}` : undefined;
          return (
            <Link key={path} to={path} aria-label={ariaLabel} aria-current={active ? "page" : undefined} className="flex min-h-11 min-w-11 justify-center flex-col items-center gap-0.5 relative group rounded-lg px-2">
              <div className="relative">
                <Icon className={`w-5 h-5 transition-colors ${active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`} aria-hidden="true" />
                {label === "Cart" && cartCount > 0 && (
                  <span aria-hidden="true" className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full gold-gradient text-[10px] font-bold flex items-center justify-center text-primary-foreground">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className={`text-[10px] transition-colors ${active ? "text-primary font-semibold" : "text-muted-foreground"}`}>{label}</span>
              {active && <div aria-hidden="true" className="absolute -top-px left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full gold-gradient" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
