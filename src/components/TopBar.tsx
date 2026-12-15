import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { ShoppingCart, User, Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import RoleBadge from "@/components/RoleBadge";
import NotificationBell from "@/components/NotificationBell";
import { useEffect, useState } from "react";

const TopBar = () => {
  const { profile, isAuthenticated, isRole, logout, loading: authLoading } = useAuth();
  const { getItemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = getItemCount();

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isAdminOrUser = isRole("ADMIN", "USER");

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-14 px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="truncate font-heading text-xl font-bold gold-text">BS Marble</span>
          <span className="hidden sm:inline text-xs text-muted-foreground">Karachi</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Home</Link>
          <Link to="/categories" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Categories</Link>
          <Link to="/products" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Products</Link>
          <Link to="/calculator" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Calculator</Link>
        </nav>

        <div className="flex items-center gap-3">
          {/* Fixed-width slot so the header does not shift when the bell appears after auth resolves. */}
          <div className="flex w-5 items-center justify-center">
            <NotificationBell />
          </div>

          <Link to="/cart" aria-label="View cart" className="relative hidden md:block">
            <ShoppingCart className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full gold-gradient text-[10px] font-bold flex items-center justify-center text-primary-foreground">{cartCount}</span>
            )}
          </Link>

          {authLoading ? (
            <div aria-hidden="true" className="hidden h-8 w-[76px] animate-pulse rounded-md bg-secondary md:block" />
          ) : isAuthenticated ? (
            <div className="hidden md:flex min-w-[76px] items-center justify-end gap-2">
              {isAdminOrUser && (
                <Link to="/admin" className="text-xs text-primary hover:underline flex items-center gap-1">
                  <LayoutDashboard className="w-3 h-3" /> Dashboard
                </Link>
              )}
              <Link to="/profile" aria-label="View profile" className="text-muted-foreground hover:text-foreground transition-colors">
                <User className="w-5 h-5" />
              </Link>
            </div>
          ) : (
            <Link to="/login" className="hidden md:inline-flex text-sm px-4 py-1.5 rounded-md gold-gradient text-primary-foreground font-medium hover:opacity-90 transition-opacity">
              Login
            </Link>
          )}

          <button type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-nav-menu" className="flex h-11 w-11 items-center justify-center text-foreground md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav-menu" className="md:hidden bg-card border-t border-border py-4 px-4 space-y-3 animate-fade-in">
          {isAuthenticated && profile && (
            <div className="flex items-center gap-2 pb-3 border-b border-border">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold gold-gradient text-primary-foreground">
                {(profile.full_name || "U")[0]}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{profile.full_name || "User"}</p>
                <RoleBadge role={profile.role} />
              </div>
            </div>
          )}
          <Link to="/" onClick={() => setMenuOpen(false)} className="block py-3 text-sm text-foreground">Home</Link>
          <Link to="/categories" onClick={() => setMenuOpen(false)} className="block py-3 text-sm text-foreground">Categories</Link>
          <Link to="/products" onClick={() => setMenuOpen(false)} className="block py-3 text-sm text-foreground">Products</Link>
          <Link to="/calculator" onClick={() => setMenuOpen(false)} className="block py-3 text-sm text-foreground">Calculator</Link>
          {isAdminOrUser && (
            <Link to="/admin" onClick={() => setMenuOpen(false)} className="block py-3 text-sm font-medium text-primary">Admin Dashboard</Link>
          )}
          {authLoading ? (
            <div aria-hidden="true" className="h-9 w-32 animate-pulse rounded-md bg-secondary" />
          ) : isAuthenticated ? (
            <button onClick={() => { logout(); setMenuOpen(false); }} className="flex items-center gap-2 py-3 text-sm text-destructive">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)} className="block py-3 text-sm font-medium text-primary">Login / Sign Up</Link>
          )}
        </div>
      )}
    </header>
  );
};

export default TopBar;
