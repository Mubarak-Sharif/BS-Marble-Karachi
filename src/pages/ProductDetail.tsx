import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, MessageCircle, Truck, CreditCard, Calculator as CalcIcon, X, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import MobileContactBar from "@/components/MobileContactBar";
import PremiumEnquiry from "@/components/PremiumEnquiry";
import FallbackImage from "@/components/FallbackImage";
import ProductReviews from "@/components/ProductReviews";
import { Badge } from "@/components/ui/badge";
import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { useData } from "@/contexts/DataContext";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { productImageMap } from "@/assets/marbles";
import { getWhatsAppOrderUrl } from "@/lib/product-presentation";
import { productSlug } from "@/lib/product-slug";
import { useDocumentTitle } from "@/hooks/use-document-title";
import { clampQuantityInput, isValidQuantity, MAX_QUANTITY_SQFT } from "@/lib/quantity";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

const stockColors: Record<string, string> = { IN_STOCK: "text-green-400", LIMITED: "text-yellow-400", OUT_OF_STOCK: "text-red-400" };
const stockLabels: Record<string, string> = { IN_STOCK: "In Stock", LIMITED: "Limited Stock", OUT_OF_STOCK: "Out of Stock" };

const ProductDetail = () => {
  const { id } = useParams();
  const { products, categories, loading } = useData();
  const { addToCart } = useCart();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [qtyInput, setQtyInput] = useState("10");
  const qty = clampQuantityInput(qtyInput, 10);
  const qtyValid = isValidQuantity(qtyInput);
  const [imgIdx, setImgIdx] = useState(0);
  const [brokenImages, setBrokenImages] = useState<Set<string>>(new Set());
  // Accept both old UUID links and new readable slug links
  // (/product/ziarat-white). The hidden old Ziarat White Rs 250 row
  // must never resolve, same guard as Products/Calculator/Home.
  const visibleProducts = products.filter(
    item => !(item.name.toLowerCase() === "ziarat white" && Number(item.price_per_sqft) === 250)
  );
  const product =
    visibleProducts.find(item => item.id === id) ||
    visibleProducts.find(item => productSlug(item.name) === id);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const metaPrice = Number(product?.price_per_sqft);
  useDocumentTitle(`${product?.name || "Product"} | BS Marble Karachi`, {
    description: product
      ? `${product.name} marble${metaPrice > 0 ? ` Rs. ${metaPrice.toLocaleString()}/sqft` : ", rate ke liye rabta karein"}. ${product.description || "Delivery across Pakistan, WhatsApp par order karein."}`.slice(0, 160)
      : undefined,
    path: product ? `/product/${productSlug(product.name)}` : undefined,
    type: "product",
    jsonLd: product ? {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.description || `${product.name} marble, delivered across Pakistan.`,
      category: categories.find(item => item.id === product.category_id)?.name,
      brand: { "@type": "Brand", name: "BS Marble Karachi" },
      ...(metaPrice > 0 ? { offers: { "@type": "Offer", priceCurrency: "PKR", price: metaPrice, availability: product.stock_status === "OUT_OF_STOCK" ? "https://schema.org/OutOfStock" : "https://schema.org/InStock", url: `https://bsmarble.netlify.app/product/${productSlug(product.name)}` } } : {}),
    } : null,
  });
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setLightboxOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [lightboxOpen]);

  if (loading) return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <div className="container mx-auto space-y-4 px-4 py-8" role="status" aria-label="Loading product">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="aspect-square max-w-lg rounded-lg" />
      </div>
    </div>
  );

  if (!product) return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="space-y-4 text-center">
          <h1 className="font-heading text-2xl font-bold">Product Not Found</h1>
          <Link to="/products"><Button className="min-h-11">Browse Products</Button></Link>
        </div>
      </div>
      <Footer />
      <BottomNav />
    </div>
  );

  const category = categories.find(item => item.id === product.category_id);
  const localImg = productImageMap[product.name];
  const gallery = (product.gallery_image_urls || []).filter(
    (url): url is string => Boolean(url) && !url.includes("__l5e") && !url.includes(".asset.json"),
  );
  const candidates = [localImg, ...(localImg ? [] : [product.primary_image_url]), ...gallery].filter(Boolean) as string[];
  const uniqueImages = Array.from(new Set(candidates));
  const visibleImages = uniqueImages.filter(image => !brokenImages.has(image));
  const images = visibleImages.length > 0 ? visibleImages : ["/placeholder.svg"];
  const safeImgIdx = Math.min(imgIdx, images.length - 1);
  const markBroken = (image: string) => setBrokenImages(previous => previous.has(image) ? previous : new Set(previous).add(image));
  const isHiddenDuplicate = (item: typeof product) =>
    item.name.toLowerCase() === "ziarat white" && Number(item.price_per_sqft) === 250;
  const pricedFirst = (a: typeof product, b: typeof product) => {
    const pa = Number(a.price_per_sqft);
    const pb = Number(b.price_per_sqft);
    if (pa > 0 && pb <= 0) return -1;
    if (pa <= 0 && pb > 0) return 1;
    return 0;
  };
  const similarPool = products.filter(item => item.id !== product.id && !isHiddenDuplicate(item));
  const sameCategory = similarPool.filter(item => item.category_id === product.category_id).sort(pricedFirst);
  const fillers = similarPool
    .filter(item => item.category_id !== product.category_id && Number(item.price_per_sqft) > 0)
    .sort((a, b) => Number(a.price_per_sqft) - Number(b.price_per_sqft));
  const similar = [...sameCategory, ...fillers].slice(0, 4);
  const price = Number(product.price_per_sqft);
  const isPremiumEnquiry = !(price > 0);
  const thicknessArr = product.thickness_options || [];
  const handleAddToCart = () => {
    addToCart(product.id, qty);
    toast({ title: "Added to Cart", description: `${product.name} (${qty} sqft) added.` });
  };

  return (
    <div className="min-h-screen bg-background with-contact-bar md:pb-0">
      <TopBar />
      <main className="container mx-auto px-4 py-4">
        <Breadcrumb className="mb-3">
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink asChild><Link to="/" className="inline-flex min-h-11 items-center">Home</Link></BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbLink asChild><Link to="/products" className="inline-flex min-h-11 items-center">Products</Link></BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>{product.name}</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Link to="/products" className="mb-4 inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Products
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className={`space-y-3 ${isPremiumEnquiry ? "order-2 lg:order-1" : ""}`}>
            <button type="button" onClick={() => setLightboxOpen(true)} aria-label={`${product.name} picture bari karke dekhein`}
              className={`group relative block w-full aspect-[4/3] ${isPremiumEnquiry ? "max-h-60 lg:max-h-none" : ""} lg:aspect-square overflow-hidden rounded-2xl bg-secondary cursor-zoom-in`}>
              <FallbackImage key={images[safeImgIdx]} src={images[safeImgIdx]} alt={`${product.name} marble texture`} loading="eager" fetchPriority="high" decoding="async" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/70 px-3 py-1.5 text-xs font-medium text-white"><ZoomIn className="h-3.5 w-3.5" aria-hidden="true" /> Bari picture</span>
            </button>
            {images.length > 1 && (
              <div className="flex gap-2" role="group" aria-label={`${product.name} images`}>
                {images.map((image, index) => (
                  <button key={image} type="button" aria-label={`View ${product.name} image ${index + 1}`} aria-pressed={index === safeImgIdx} onClick={() => setImgIdx(index)}
                    className={`h-16 w-16 overflow-hidden rounded-md border-2 ${index === safeImgIdx ? "border-primary" : "border-border"}`}>
                    <img src={image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" onError={() => markBroken(image)} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={`space-y-5 ${isPremiumEnquiry ? "order-1 lg:order-2" : ""}`}>
            <div>
              <div className="mb-2 flex flex-wrap gap-2">
                <Badge variant="outline" className="text-xs">{category?.name}</Badge>
                <Badge variant="outline" className={`text-xs ${stockColors[product.stock_status] || ""}`}>{stockLabels[product.stock_status] || product.stock_status}</Badge>
              </div>
              <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">{product.name}</h1>
              {isPremiumEnquiry ? (
                <p className="mt-2 text-2xl font-bold text-primary">Rate ke liye rabta karein</p>
              ) : (
                <p className="mt-2 text-2xl font-bold text-primary">Rs. {price.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/sqft</span></p>
              )}
            </div>

            {isPremiumEnquiry && <PremiumEnquiry key={product.id} productName={product.name} />}

            {product.description && <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>}

            <div className="grid grid-cols-2 gap-3 text-sm">
              {product.origin && <div className="rounded-lg bg-secondary p-3"><span className="text-muted-foreground">Origin:</span> <span className="block font-medium text-foreground">{product.origin}</span></div>}
              {product.color && <div className="rounded-lg bg-secondary p-3"><span className="text-muted-foreground">Color:</span> <span className="block font-medium text-foreground">{product.color}</span></div>}
              {product.finish && <div className="rounded-lg bg-secondary p-3"><span className="text-muted-foreground">Finish:</span> <span className="block font-medium text-foreground">{product.finish}</span></div>}
              {thicknessArr.length > 0 && <div className="rounded-lg bg-secondary p-3"><span className="text-muted-foreground">Thickness:</span> <span className="block font-medium text-foreground">{thicknessArr.join(", ")}</span></div>}
            </div>

            {product.usage && (
              <div>
                <p className="mb-2 text-sm text-muted-foreground">Usage:</p>
                <Badge variant="secondary" className="h-auto whitespace-normal py-1 text-left text-xs leading-snug">{product.usage}</Badge>
              </div>
            )}

            {product.stock_status !== "OUT_OF_STOCK" && !isPremiumEnquiry && (
              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  <label htmlFor="product-quantity" className="text-sm text-muted-foreground">Quantity (sqft):</label>
                  <input id="product-quantity" type="number" inputMode="numeric" value={qtyInput} min={1} max={MAX_QUANTITY_SQFT} step={1}
                    onChange={event => setQtyInput(event.target.value)}
                    onBlur={event => setQtyInput(String(clampQuantityInput(event.target.value, 10)))}
                    aria-invalid={!qtyValid} aria-describedby={!qtyValid ? "product-quantity-error" : undefined}
                    className="h-11 w-28 rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30" />
                  <span className="text-sm text-muted-foreground" aria-live="polite">{qtyValid ? `= Rs. ${(qty * price).toLocaleString()}` : ""}</span>
                </div>
                {!qtyValid && <p id="product-quantity-error" role="alert" className="text-xs text-destructive">Quantity 1 se {MAX_QUANTITY_SQFT.toLocaleString()} sqft ke darmiyan likhein. Is se zyada bulk order ke liye WhatsApp karein.</p>}
                <div className="flex gap-2">
                  <Button onClick={handleAddToCart} disabled={!qtyValid} className="min-h-12 flex-1 gap-2 gold-gradient text-primary-foreground"><ShoppingCart className="h-4 w-4" aria-hidden="true" /> Add to Cart</Button>
                  <Button onClick={() => { handleAddToCart(); navigate("/cart"); }} disabled={!qtyValid} variant="outline" className="min-h-12 flex-1 border-primary/30 text-foreground">Buy Now</Button>
                </div>
              </div>
            )}

            {!isPremiumEnquiry && <Button asChild variant="outline" className="min-h-12 w-full gap-2 border-primary/30 text-primary">
              <a href={getWhatsAppOrderUrl(product.name, product.price_per_sqft, qty)} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" aria-hidden="true" />Order on WhatsApp</a>
            </Button>}

            <div className="space-y-1.5">
              <Button asChild variant="outline" className="min-h-12 w-full gap-2 border-primary/30 text-foreground">
                <Link to={`/calculator?product=${product.id}`}>
                  <CalcIcon className="h-4 w-4" aria-hidden="true" /> Is marble ka kharcha calculate karein
                </Link>
              </Button>
              <p className="text-center text-xs text-muted-foreground">Calculator mein wastage bhi add ho jata hai, taake material kam na pare.</p>
            </div>

            <section aria-label="Delivery and payment summary" className="space-y-3 rounded-lg border border-border bg-card p-4 text-sm">
              <div className="flex gap-3"><Truck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" /><div><h2 className="font-body font-semibold text-foreground">Delivery across Pakistan</h2><p className="mt-1 text-xs leading-relaxed text-muted-foreground">Delivery charges and time are confirmed on WhatsApp based on your city and quantity.</p></div></div>
              <div className="flex gap-3 pt-3"><CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" /><div><h2 className="font-body font-semibold text-foreground">Payment and help</h2><p className="mt-1 text-xs leading-relaxed text-muted-foreground">Payment details are shown at checkout. WhatsApp help is available for rates and ordering.</p></div></div>
            </section>
          </div>
        </div>

        {similar.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-4 font-heading text-2xl font-bold text-foreground">Similar Products</h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{similar.map(item => <ProductCard key={item.id} product={item} />)}</div>
          </div>
        )}

        <div className="mt-12">
          {!authLoading && !isAuthenticated && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card p-4">
              <p className="text-sm text-muted-foreground">Review dene ke liye pehle login karein.</p>
              <Button asChild size="sm" variant="outline" className="min-h-11"><Link to="/login">Login</Link></Button>
            </div>
          )}
          <ProductReviews productId={product.id} />
        </div>
      </main>

      {lightboxOpen && (
        <div role="dialog" aria-modal="true" aria-label={`${product.name} bari picture`} onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 p-4 animate-in fade-in duration-200">
          <button type="button" autoFocus onClick={() => setLightboxOpen(false)} aria-label="Picture band karein"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
          <img src={images[safeImgIdx]} alt={`${product.name} marble texture`} onClick={event => event.stopPropagation()}
            className="max-h-[82vh] w-auto max-w-full rounded-xl object-contain animate-in zoom-in-95 duration-200" />
          <p className="mt-4 text-center text-sm font-medium text-white">{product.name}{isPremiumEnquiry ? " · Rate ke liye rabta karein" : ` · Rs. ${price.toLocaleString()}/sqft`}</p>
        </div>
      )}

      <Footer />
      <MobileContactBar whatsappHref={isPremiumEnquiry ? "#premium-enquiry" : getWhatsAppOrderUrl(product.name, product.price_per_sqft, qty)} />
      <BottomNav />
    </div>
  );
};

export default ProductDetail;
