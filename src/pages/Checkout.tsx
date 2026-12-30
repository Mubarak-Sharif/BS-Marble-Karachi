import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";
import { useCart } from "@/contexts/CartContext";
import { useData } from "@/contexts/DataContext";
import { useAuth } from "@/contexts/AuthContext";
import { useOrders } from "@/contexts/OrderContext";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, MessageCircle, Loader2, Copy, CreditCard } from "lucide-react";
import { generateOrderNumber } from "@/lib/supabase-api";
import { useToast } from "@/hooks/use-toast";
import { useDocumentTitle } from "@/hooks/use-document-title";
import { BUSINESS_WHATSAPP_NUMBER } from "@/lib/product-presentation";



const PaymentDetails = () => {
  const { toast } = useToast();
  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast({ title: "Copied", description: "Payment details copied to clipboard." });
    } catch {
      toast({ title: "Could not copy", description: "Please select and copy the number manually.", variant: "destructive" });
    }
  };
  const numberRow = (label: string, value: string, copyLabel: string) => (
    <div className="flex items-center justify-between gap-2">
      <p className="min-w-0 text-sm text-muted-foreground">{label}: <span className="block sm:inline font-medium text-foreground break-all select-all">{value}</span></p>
      <Button type="button" variant="outline" size="sm" aria-label={copyLabel} onClick={() => copy(value)} className="shrink-0 gap-1.5"><Copy className="w-3.5 h-3.5" />Copy</Button>
    </div>
  );
  return (
    <section aria-labelledby="payment-details-heading" className="rounded-lg border border-primary/30 bg-card p-5 space-y-4">
      <h2 id="payment-details-heading" className="font-heading text-2xl font-semibold text-primary flex items-center gap-2"><CreditCard className="w-5 h-5" />Payment Details</h2>
      <div className="space-y-3">
        <h3 className="font-heading text-xl font-semibold">EasyPaisa</h3>
        <p className="text-sm text-muted-foreground">Account Name: <span className="text-foreground">Mubarak Sharif</span></p>
        {numberRow("Number", "03321296311", "Copy EasyPaisa number")}
      </div>
      <div className="border-t border-border pt-4 space-y-3">
        <h3 className="font-heading text-xl font-semibold">Meezan Bank</h3>
        <p className="text-sm text-muted-foreground">Account Title: <span className="text-foreground">Mubarak Sharif</span></p>
        {numberRow("Account Number", "10290114844528", "Copy Meezan account number")}
        {numberRow("IBAN", "PK23MEZN0010290114844528", "Copy Meezan IBAN")}
      </div>
      <p className="border-t border-border pt-4 text-sm text-primary leading-relaxed">Payment karne ke baad screenshot WhatsApp 0340-5169129 par bhej dein.</p>
    </section>
  );
};

const Checkout = () => {
  useDocumentTitle("Checkout | BS Marble Karachi");
  const { cart, clearCart } = useCart();
  const { products, settings } = useData();
  const { user, profile } = useAuth();
  const { addOrder } = useOrders();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [name, setName] = useState(profile?.full_name || "");
  const [phone, setPhone] = useState(profile?.phone || "");
  const [whatsapp, setWhatsapp] = useState(profile?.phone || "");
  const [area, setArea] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [orderType, setOrderType] = useState<"STANDARD" | "BULK">("STANDARD");
  const [notes, setNotes] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const items = cart.map(ci => {
    const product = products.find(p => p.id === ci.productId);
    return product ? { productId: ci.productId, quantity: ci.quantity, price: Number(product.price_per_sqft), name: product.name } : null;
  }).filter(Boolean) as { productId: string; quantity: number; price: number; name: string }[];
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const num = generateOrderNumber();
      await addOrder({
        order_number: num,
        customer_name: name,
        customer_phone: phone,
        customer_whatsapp: whatsapp,
        customer_address: `${address}, ${area}`,
        city: city.trim(),
        order_type: orderType,
        notes: notes || undefined,
        total_amount: total,
        user_id: user?.id,
        items: items.map(i => ({
          product_id: i.productId,
          product_name_snapshot: i.name,
          price_per_sqft_snapshot: i.price,
          quantity_sqft: i.quantity,
          line_total: i.price * i.quantity,
        })),
      });
      clearCart();
      setOrderNumber(num);
    } catch (err) {
      console.error("Checkout error:", err);
      toast({ title: "Error", description: "Failed to place order. Please try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };
  if (orderNumber) {
    const summary = `*BS Marble Karachi - Order*\nOrder: ${orderNumber}\n${items.map(i => `• ${i.name} (${i.quantity} sqft)`).join("\n")}\nSubtotal (delivery extra): Rs. ${total.toLocaleString()}`;
    const wa = settings?.whatsapp_number || BUSINESS_WHATSAPP_NUMBER;
    return (
      <div className="min-h-screen bg-background pb-20 md:pb-0">
        <TopBar />
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
          <CheckCircle className="w-16 h-16 text-green-400 mb-4" />
          <h1 className="font-heading text-3xl font-bold text-foreground mb-2">Order Placed!</h1>
          <p className="text-muted-foreground mb-1">Your order <span className="text-primary font-semibold">{orderNumber}</span> has been placed successfully.</p>
          <p className="text-sm text-muted-foreground mb-6">We'll contact you shortly to confirm delivery details.</p>
          <div className="flex gap-3">
            {wa && (
              <a href={`https://wa.me/${wa}?text=${encodeURIComponent(summary)}`} target="_blank" rel="noopener">
                <Button variant="outline" className="gap-2 border-green-500/30 text-green-400"><MessageCircle className="w-4 h-4" />Share via WhatsApp</Button>
              </a>
            )}
            {user ? <Button onClick={() => navigate("/orders")} className="gold-gradient text-primary-foreground">View Orders</Button> : <Button onClick={() => navigate("/products")} className="gold-gradient text-primary-foreground">Continue Shopping</Button>}
          </div>
        </div>
        <Footer />
      <BottomNav />
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopBar />
      <div className="container mx-auto px-4 py-6">
        <h1 className="font-heading text-3xl font-bold text-foreground mb-2">Checkout</h1>
        {!user && <p className="mb-6 text-sm text-muted-foreground">Guest checkout hai, login zaroori nahi. Naam, phone, city aur address likh kar order kar dein.</p>}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="font-heading text-xl font-semibold text-foreground">Delivery Details</h2>
            <div>
              <label className="text-sm text-muted-foreground">Full Name *</label>
              <input value={name} onChange={e => setName(e.target.value)} required className="w-full mt-1 px-3 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-muted-foreground">Phone *</label>
                <input value={phone} onChange={e => setPhone(e.target.value)} required className="w-full mt-1 px-3 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">WhatsApp *</label>
                <input value={whatsapp} onChange={e => setWhatsapp(e.target.value)} required className="w-full mt-1 px-3 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-muted-foreground">City *</label>
                <input value={city} onChange={e => setCity(e.target.value)} required autoComplete="address-level2" placeholder="e.g. Karachi" className="w-full mt-1 px-3 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Area *</label>
                <input value={area} onChange={e => setArea(e.target.value)} required placeholder="e.g. Gulshan-e-Iqbal" className="w-full mt-1 px-3 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Address *</label>
              <textarea value={address} onChange={e => setAddress(e.target.value)} required rows={2}
                className="w-full mt-1 px-3 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Order Type</label>
              <Select value={orderType} onValueChange={v => setOrderType(v as any)}>
                <SelectTrigger className="mt-1 bg-secondary"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="STANDARD">Standard</SelectItem>
                  <SelectItem value="BULK">Bulk</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Notes (optional)</label>
              <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2}
                className="w-full mt-1 px-3 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
            </div>
          </div>
          <div className="space-y-5 h-fit lg:sticky lg:top-20">
          <PaymentDetails />
          <div className="bg-card border border-border rounded-lg p-6 space-y-4">
            <h3 className="font-heading text-xl font-semibold text-foreground">Order Summary</h3>
            <div className="space-y-3">
              {items.map(i => (
                <div key={i.productId} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{i.name} ({i.quantity} sqft)</span>
                  <span className="text-foreground">Rs. {(i.price * i.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-3 flex justify-between font-bold text-lg">
              <span>Subtotal (delivery extra)</span><span className="text-primary">Rs. {total.toLocaleString()}</span>
            </div>
            <Button type="submit" className="w-full gold-gradient text-primary-foreground font-semibold" disabled={!area.trim() || !city.trim() || items.length === 0 || submitting}>
              {submitting ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Placing Order...</> : "Place Order"}
            </Button>
          </div>
          </div>
        </form>
      </div>
      <Footer />
      <BottomNav />
    </div>
  );
};

export default Checkout;
