import { Link } from "react-router-dom";
import { MessageCircle, Phone } from "lucide-react";
import { useData } from "@/contexts/DataContext";
import { BUSINESS_WHATSAPP_NUMBER } from "@/lib/product-presentation";

const Footer = () => {
  const { settings } = useData();
  const whatsapp = settings?.whatsapp_number || BUSINESS_WHATSAPP_NUMBER;

  return (
    <footer className="border-t border-border bg-card px-4 pt-10 pb-28 md:pb-10">
      <div className="container mx-auto grid gap-8 md:grid-cols-3 md:items-start">
        <div className="space-y-2">
          <p className="font-heading text-2xl font-bold gold-text">BS Marble Karachi</p>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">Premium marble delivered across Pakistan</p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="mb-3 font-heading text-lg font-semibold text-foreground">Explore</h2>
          <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground md:grid-cols-1">
            <Link to="/" className="inline-flex min-h-11 items-center transition-colors hover:text-primary">Home</Link>
            <Link to="/products" className="inline-flex min-h-11 items-center transition-colors hover:text-primary">Products</Link>
            <Link to="/categories" className="inline-flex min-h-11 items-center transition-colors hover:text-primary">Categories</Link>
            <Link to="/calculator" className="inline-flex min-h-11 items-center transition-colors hover:text-primary">Calculator</Link>
          </div>
        </nav>

        <div>
          <h2 className="mb-3 font-heading text-lg font-semibold text-foreground">Need help?</h2>
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Chat on WhatsApp
          </a>
          <p>
            <a href="tel:+923405169129" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:underline">
              <Phone className="h-4 w-4" aria-hidden="true" />
              0340 5169129
            </a>
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Ask about rates, quantities and delivery before placing your order.</p>
        </div>
      </div>

      <div className="container mx-auto mt-8 border-t border-border pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} BS Marble Karachi. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
