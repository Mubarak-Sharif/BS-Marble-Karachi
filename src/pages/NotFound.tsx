import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { useDocumentTitle } from "@/hooks/use-document-title";

const NotFound = () => {
  const location = useLocation();
  useDocumentTitle("Page Not Found | BS Marble Karachi");

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <main className="flex items-center justify-center px-4 py-24">
        <div className="max-w-md text-center">
          <p className="font-heading text-7xl font-bold gold-text">404</p>
          <h1 className="mt-4 font-heading text-3xl font-bold text-foreground">This page could not be found</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Return to the homepage or browse our marble collection.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild className="gold-gradient text-primary-foreground"><Link to="/">Go Home</Link></Button>
            <Button asChild variant="outline"><Link to="/products">Browse Products</Link></Button>
          </div>
        </div>
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
};

export default NotFound;
