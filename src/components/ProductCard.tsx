import { Link } from "react-router-dom";
import { DbProduct } from "@/lib/supabase-api";
import { useData } from "@/contexts/DataContext";
import { Badge } from "@/components/ui/badge";
import FallbackImage from "@/components/FallbackImage";
import { productImageMap } from "@/assets/marbles";
import { productSlug } from "@/lib/product-slug";

const stockColors: Record<string, string> = {
  IN_STOCK: "bg-green-700 text-white border-green-600",
  LIMITED: "bg-yellow-600 text-white border-yellow-500",
  OUT_OF_STOCK: "bg-red-700 text-white border-red-600",
};

const stockLabels: Record<string, string> = { IN_STOCK: "In Stock", LIMITED: "Limited", OUT_OF_STOCK: "Out of Stock" };

const ProductCard = ({ product, priority = false }: { product: DbProduct; priority?: boolean }) => {
  const { categories } = useData();
  const category = categories.find(c => c.id === product.category_id);
  const imgSrc = productImageMap[product.name] || product.primary_image_url || (product.gallery_image_urls?.[0]) || "/placeholder.svg";
  const price = Number(product.price_per_sqft);
  const stockLabel = stockLabels[product.stock_status] || product.stock_status;
  const linkLabel = price > 0
    ? `${product.name}, Rs. ${price.toLocaleString()} per sqft, ${stockLabel}`
    : `${product.name}, premium marble, rate ke liye rabta karein, ${stockLabel}`;

  return (
    <Link
      to={`/product/${productSlug(product.name)}`}
      aria-label={linkLabel}
      className="group block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="h-full bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary stone-loading">
          <FallbackImage
            src={imgSrc}
            alt={`${product.name} marble texture`}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "low"}
            decoding="async"
            className="w-full h-full [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"
          />
          <Badge variant="outline" aria-hidden="true" className={`absolute right-1.5 top-1.5 max-w-[52%] truncate px-1.5 py-0 text-[9px] font-semibold leading-4 shadow-md sm:right-2 sm:top-2 sm:px-2 sm:py-0.5 sm:text-[10px] ${stockColors[product.stock_status] || "bg-zinc-800 text-white border-zinc-700"}`}>
            {stockLabel}
          </Badge>
          {product.featured && (
            <Badge aria-hidden="true" className="absolute left-1.5 top-1.5 max-w-[38%] truncate border-0 px-1.5 py-0 text-[9px] font-semibold leading-4 shadow-md gold-gradient text-primary-foreground sm:left-2 sm:top-2 sm:px-2 sm:py-0.5 sm:text-[10px]">Featured</Badge>
          )}
        </div>
        <div className="p-3 sm:p-3.5">
          <p className="truncate text-[11px] uppercase tracking-wider text-muted-foreground">{category?.name}</p>
          <h3 className="mt-0.5 line-clamp-2 min-h-[2.5rem] font-heading text-base font-semibold leading-tight text-foreground transition-colors group-hover:text-primary sm:min-h-[2.75rem] sm:text-lg">{product.name}</h3>
          {price > 0 ? (
            <p className="mt-1.5 text-base font-bold text-primary sm:text-lg">Rs. {price.toLocaleString()}<span className="text-xs font-normal text-muted-foreground">/sqft</span></p>
          ) : (
            <p className="mt-1.5 text-sm font-bold leading-snug text-primary sm:text-base">Rate ke liye rabta karein</p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
