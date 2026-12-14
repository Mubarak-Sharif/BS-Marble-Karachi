import { Link } from "react-router-dom";
import { BadgeDollarSign, Calculator, CreditCard, Images, MapPin, MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "How do I get a premium marble rate?",
    answer: "Open the premium product, enter your required area in sqft, and send the rate enquiry on WhatsApp. Our team will confirm the current rate for your selection and quantity.",
  },
  {
    question: "Is delivery available outside Karachi?",
    answer: "Yes. Supply is available across Pakistan, including Karachi, Lahore, Rawalpindi, Islamabad, Faisalabad, Gujranwala, KPK and Kashmir.",
  },
  {
    question: "How are delivery charges confirmed?",
    answer: "Delivery charges and delivery time depend on your city and quantity. Share your location and required marble on WhatsApp so both can be confirmed before you order.",
  },
  {
    question: "How do I estimate marble with wastage?",
    answer: "Use the Marble Calculator with your room dimensions and number of rooms. It includes 10% wastage by default, which you can adjust, and shows base area, wastage and total required area separately.",
  },
  {
    question: "How can I place an order?",
    answer: "Add priced marble to your cart and complete checkout, or contact us on WhatsApp. Payment details are provided at checkout, and final rates and delivery are confirmed before ordering.",
  },
];

const HomeTrustSections = () => (
  <>
    <section aria-label="Why shop with BS Marble" className="border-y border-border bg-card/60 px-4 py-5">
      <div className="container mx-auto grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
        <div className="flex items-center gap-3"><Images className="h-5 w-5 shrink-0 text-primary" /><span>Real marble product pictures</span></div>
        <div className="flex items-center gap-3"><BadgeDollarSign className="h-5 w-5 shrink-0 text-primary" /><span>Per-sqft rates where available</span></div>
        <div className="flex items-center gap-3"><Truck className="h-5 w-5 shrink-0 text-primary" /><span>Supply across Pakistan</span></div>
      </div>
    </section>

    <section className="px-4 py-10">
      <div className="container mx-auto">
        <div className="mb-6 max-w-2xl">
          <p className="mb-1 text-xs font-medium uppercase tracking-widest text-primary">A clearer way to buy stone</p>
          <h2 className="font-heading text-3xl font-bold text-foreground">Why BS Marble</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Explore marble and granite varieties with real product pictures and rates shown per sqft where available. Premium marble rates are confirmed on WhatsApp.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <article className="rounded-xl border border-border bg-card p-5"><ShieldCheck className="mb-3 h-6 w-6 text-primary" /><h3 className="font-heading text-xl font-semibold">Know what you are browsing</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Product names, specifications, available rates and stock labels help you compare options before speaking with us.</p></article>
          <article className="rounded-xl border border-border bg-card p-5"><Calculator className="mb-3 h-6 w-6 text-primary" /><h3 className="font-heading text-xl font-semibold">Plan your required area</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Use the calculator to include adjustable wastage and prepare a material estimate for your rooms.</p></article>
          <article className="rounded-xl border border-border bg-card p-5"><MessageCircle className="mb-3 h-6 w-6 text-primary" /><h3 className="font-heading text-xl font-semibold">Confirm before you order</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Ask about premium rates, final pricing and delivery directly on WhatsApp.</p></article>
        </div>
      </div>
    </section>

    <section className="bg-card/50 px-4 py-10">
      <div className="container mx-auto grid gap-6 md:grid-cols-2">
        <article className="rounded-xl border border-border bg-background p-6">
          <Truck className="mb-4 h-7 w-7 text-primary" />
          <h2 className="font-heading text-2xl font-bold">Delivery across Pakistan</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">We supply marble across Pakistan, including Karachi, Lahore, Rawalpindi, Islamabad, Faisalabad, Gujranwala, KPK and Kashmir.</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Delivery charges and time depend on your city and quantity, and are confirmed before your order.</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-foreground"><MapPin className="h-4 w-4 text-primary" />Share your city and quantity for confirmation.</p>
        </article>
        <article className="rounded-xl border border-border bg-background p-6">
          <CreditCard className="mb-4 h-7 w-7 text-primary" />
          <h2 className="font-heading text-2xl font-bold">Payment and ordering</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Order priced products through the website or contact us on WhatsApp. Payment details are provided at checkout.</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">For premium marble, request the current rate first. Final rate and delivery details are confirmed on WhatsApp.</p>
          <Button asChild variant="outline" className="mt-5 border-primary/30"><Link to="/products">Browse marble</Link></Button>
        </article>
      </div>
    </section>

    <section className="px-4 py-10">
      <div className="container mx-auto max-w-3xl">
        <p className="mb-1 text-xs font-medium uppercase tracking-widest text-primary">Helpful answers</p>
        <h2 className="mb-5 font-heading text-3xl font-bold">Frequently asked questions</h2>
        <Accordion type="single" collapsible className="rounded-xl border border-border bg-card px-5">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`faq-${index}`}>
              <AccordionTrigger className="text-left font-body text-sm text-foreground">{faq.question}</AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  </>
);

export default HomeTrustSections;
