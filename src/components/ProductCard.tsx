import { Link } from "react-router-dom";
import { DbProduct } from "@/lib/supabase-api";
import { useData } from "@/contexts/DataContext";
import { Badge } from "@/components/ui/badge";
import FallbackImage from "@/components/FallbackImage";
import { productImageMap } from "@/assets/marbles";

const stockColors: Record<string, string> = {
  IN_STOCK: "bg-green-500/20 text-green-400 border-green-500/30",
  LIMITED: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  OUT_OF_STOCK: "bg-red-500/20 text-red-400 border-red-500/30",
};

const stockLabels: Record<string, string> = { IN_STOCK: "In Stock", LIMITED: "Limited", OUT_OF_STOCK: "Out of Stock" };

const ProductCard = ({ product }: { product: DbProduct }) => {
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
      to={`/product/${product.id}`}
      aria-label={linkLabel}
      className="group block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="h-full bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary stone-loading">
          <FallbackImage
            src={imgSrc}
            alt={`${product.name} marble texture`}
            className="w-full h-full [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"
          />
          <Badge variant="outline" aria-hidden="true" className={`absolute top-2 right-2 text-[10px] backdrop-blur-sm ${stockColors[product.stock_status] || ""}`}>
            {stockLabel}
          </Badge>
          {product.featured && (
            <Badge aria-hidden="true" className="absolute top-2 left-2 gold-gradient text-primary-foreground text-[10px] border-0 shadow-md">Featured</Badge>
          )}
        </div>
        <div className="p-3.5">
          <p className="text-[11px] text-muted-foreground uppercase tracking-wider">{category?.name}</p>
          <h3 className="font-heading text-lg font-semibold text-foreground mt-0.5 leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
          {price > 0 ? (
            <p className="text-primary font-bold mt-1.5 text-lg">Rs. {price.toLocaleString()}<span className="text-xs font-normal text-muted-foreground">/sqft</span></p>
          ) : (
            <p className="text-primary font-bold mt-1.5 text-base">Rate ke liye rabta karein</p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
