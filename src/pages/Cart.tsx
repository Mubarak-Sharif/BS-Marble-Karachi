import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import ProductCard from "@/components/ProductCard";
import FallbackImage from "@/components/FallbackImage";
import Footer from "@/components/Footer";
import { useCart } from "@/contexts/CartContext";
import { useData } from "@/contexts/DataContext";
import { useAuth } from "@/contexts/AuthContext";
import { productImageMap } from "@/assets/marbles";
import { BUSINESS_WHATSAPP_NUMBER, getFeaturedProducts } from "@/lib/product-presentation";
import { useDocumentTitle } from "@/hooks/use-document-title";
import { clampQuantity, clampQuantityInput, isValidQuantity, MAX_QUANTITY_SQFT } from "@/lib/quantity";

const isHiddenDuplicate = (name: string, price: number) =>
  name.toLowerCase() === "ziarat white" && price === 250;

const QuantityInput = ({ name, quantity, onCommit }: { name: string; quantity: number; onCommit: (value: number) => void }) => {
  const [draft, setDraft] = useState(String(quantity));
  useEffect(() => { setDraft(String(quantity)); }, [quantity]);
  const valid = isValidQuantity(draft);
  return (
    <span className="flex flex-col items-center gap-1">
      <input type="number" inputMode="numeric" step={1} min={1} max={MAX_QUANTITY_SQFT}
        aria-label={`${name} quantity in sqft`} aria-invalid={!valid}
        value={draft} onChange={event => setDraft(event.target.value)}
        onBlur={event => { const next = clampQuantityInput(event.target.value, quantity); setDraft(String(next)); onCommit(next); }}
        className="w-20 rounded border border-border bg-secondary px-2 py-1 text-center text-sm text-foreground outline-none" />
      {!valid && <span role="alert" className="max-w-28 text-center text-[10px] leading-tight text-destructive">1 se {MAX_QUANTITY_SQFT.toLocaleString()} sqft</span>}
    </span>
  );
};

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const { products, settings } = useData();
  const { isAuthenticated } = useAuth();
  useDocumentTitle("Your Cart | BS Marble Karachi");

  const items = cart.map(cartItem => {
    const product = products.find(item => item.id === cartItem.productId);
    return product ? { ...cartItem, product } : null;
  }).filter(item => item !== null && Number(item.product.price_per_sqft) > 0 && !isHiddenDuplicate(item.product.name, Number(item.product.price_per_sqft))) as { productId: string; quantity: number; product: typeof products[0] }[];

  const subtotal = items.reduce((sum, item) => sum + Number(item.product.price_per_sqft) * item.quantity, 0);
  const whatsapp = settings?.whatsapp_number || BUSINESS_WHATSAPP_NUMBER;

  const setQuantity = (productId: string, raw: number) => {
    updateQuantity(productId, clampQuantity(raw));
  };

  const featuredPriced = getFeaturedProducts(products.filter(p =>
    Number(p.price_per_sqft) > 0 &&
    p.stock_status !== "OUT_OF_STOCK" &&
    !isHiddenDuplicate(p.name, Number(p.price_per_sqft))
  ));

  if (items.length === 0) return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopBar />
      <main className="flex flex-col items-center justify-center px-4 py-20 text-center">
        <ShoppingCart className="mb-4 h-16 w-16 text-muted-foreground" />
        <h1 className="mb-2 font-heading text-2xl font-bold text-foreground">Your Cart is Empty</h1>
        <p className="mb-6 text-sm text-muted-foreground">Explore our collection and add priced marble by required sqft.</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link to="/products"><Button className="gold-gradient text-primary-foreground">Browse Marble</Button></Link>
          <Link to="/calculator"><Button variant="outline" className="border-border">Estimate with Calculator</Button></Link>
        </div>
        <p className="mt-6 max-w-sm text-xs leading-relaxed text-muted-foreground">Delivery is available across Pakistan. Charges and timing are confirmed by city and quantity. <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Get WhatsApp help</a>.</p>
      </main>
      {featuredPriced.length > 0 && (
        <section aria-label="Featured priced marble" className="container mx-auto px-4 pb-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="font-heading text-2xl font-semibold">Start with a featured marble</h2><Link to="/calculator" className="inline-flex min-h-11 items-center text-sm text-primary">Estimate with the calculator →</Link></div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">{featuredPriced.map(p => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}
      <Footer />
      <BottomNav />
    </div>
  );

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopBar />
      <main className="container mx-auto px-4 py-6">
        <h1 className="mb-6 font-heading text-3xl font-bold text-foreground">Your Cart</h1>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            {items.map(item => {
              const imgSrc = productImageMap[item.product.name] || item.product.primary_image_url || item.product.gallery_image_urls?.[0] || "/placeholder.svg";
              const price = Number(item.product.price_per_sqft);
              return (
                <div key={item.productId} className="flex gap-4 rounded-lg border border-border bg-card p-4">
                  <FallbackImage src={imgSrc} alt={item.product.name} className="h-20 w-20 shrink-0 overflow-hidden rounded-md bg-secondary" />
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate font-heading text-lg font-semibold text-foreground">{item.product.name}</h2>
                    <p className="text-sm text-primary">Rs. {price.toLocaleString()}/sqft</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button type="button" aria-label={`Decrease ${item.product.name} quantity`} onClick={() => setQuantity(item.productId, item.quantity - 5)} className="flex h-11 w-11 items-center justify-center rounded bg-secondary text-foreground"><Minus className="h-3 w-3" /></button>
                      <QuantityInput name={item.product.name} quantity={item.quantity} onCommit={value => setQuantity(item.productId, value)} />
                      <button type="button" aria-label={`Increase ${item.product.name} quantity`} onClick={() => setQuantity(item.productId, item.quantity + 5)} className="flex h-11 w-11 items-center justify-center rounded bg-secondary text-foreground"><Plus className="h-3 w-3" /></button>
                      <span className="text-xs text-muted-foreground">sqft</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <p className="font-semibold text-foreground">Rs. {(price * item.quantity).toLocaleString()}</p>
                    <button type="button" aria-label={`Remove ${item.product.name} from cart`} onClick={() => removeFromCart(item.productId)} className="flex h-11 w-11 items-center justify-center text-destructive hover:text-destructive/80"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="sticky top-20 h-fit space-y-4 rounded-lg border border-border bg-card p-6">
            <h2 className="font-heading text-xl font-semibold text-foreground">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="text-foreground">Rs. {subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span className="text-xs text-primary">To be confirmed</span></div>
            </div>
            <div className="flex justify-between border-t border-border pt-3 font-bold"><span>Subtotal (delivery extra)</span><span className="text-primary">Rs. {subtotal.toLocaleString()}</span></div>
            <p className="text-[11px] text-muted-foreground">{settings?.delivery_info}</p>
            <div className="space-y-2">
              <Link to="/checkout"><Button className="w-full gold-gradient text-primary-foreground">Proceed to Checkout</Button></Link>
              {!isAuthenticated && <p className="text-center text-[11px] text-muted-foreground">Login zaroori nahi hai. Guest checkout par naam, phone aur city se order ho jayega.</p>}
              <Link to="/products"><Button variant="outline" className="w-full border-border">Continue Shopping</Button></Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
};

export default Cart;
