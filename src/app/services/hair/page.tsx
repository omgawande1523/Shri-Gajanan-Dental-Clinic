import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { HAIR_SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Hair Treatment in Nagpur",
  description: "Expert hair treatments in Nagpur — Hair PRP, Hair Transplant, Hair Fall Treatment, Mesotherapy & more at Shri Gajanan Clinic.",
  keywords: ["Hair PRP Nagpur", "Hair Transplant Nagpur", "Hair Fall Treatment Nagpur", "Mesotherapy Nagpur"],
};

const benefits = [
  "Customized hair analysis and treatment protocols",
  "Advanced FUE hair transplant techniques",
  "PRP therapy using latest centrifuge technology",
  "90%+ success rate in hair transplant procedures",
  "Natural-looking results with minimal downtime",
  "Comprehensive hair care guidance and follow-up",
  "Combination treatments for enhanced growth",
  "Scalp health assessment and treatment",
];

const faqItems = [
  { q: "How effective is Hair PRP?", a: "Hair PRP shows 70-80% improvement in hair density in most patients after 4-6 sessions. Results vary based on the stage of hair loss." },
  { q: "What is the recovery time after hair transplant?", a: "Most patients return to normal activities within 3-5 days. The transplanted hair sheds at 2-4 weeks, and new growth begins around 3-4 months." },
  { q: "Is mesotherapy effective for hair growth?", a: "Yes, mesotherapy delivers nutrients directly to hair follicles, improving blood circulation and stimulating hair regrowth effectively." },
];

export default function HairPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServicePageTemplate
          category="Hair"
          tagline="Restore Your Hair, Restore Your Life"
          description="Advanced hair restoration treatments to combat hair loss, thinning, and baldness with proven, effective solutions."
          heroImage="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1600&q=80"
          services={HAIR_SERVICES}
          benefits={benefits}
          faqItems={faqItems}
          color="#f59e0b"
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
