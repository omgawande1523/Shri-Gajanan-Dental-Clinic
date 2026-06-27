import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { SKIN_SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Skin Treatments in Nagpur",
  description: "Advanced skin treatments in Nagpur — Acne Scar Treatment, Pigmentation, PRP, Skin Tightening, Body Polishing & more.",
  keywords: ["Skin Clinic Nagpur", "Acne Treatment Nagpur", "PRP Nagpur", "Skin Whitening Nagpur"],
};

const benefits = [
  "Personalized skin analysis before every treatment",
  "FDA-approved skincare products and procedures",
  "Expert dermatologist guidance for lasting results",
  "Non-invasive treatment options available",
  "Combination therapies for enhanced outcomes",
  "Pre and post-treatment care guidance",
  "Safe treatments for all skin types and tones",
  "Proven results with measurable improvements",
];

const faqItems = [
  { q: "How many sessions are needed for acne scar treatment?", a: "Most patients see significant improvement in 3-6 sessions. The exact number depends on scar severity and skin type." },
  { q: "Is PRP treatment painful?", a: "PRP involves micro-injections. A numbing cream is applied beforehand, making the procedure very comfortable for most patients." },
  { q: "How long does skin whitening last?", a: "With proper maintenance and sun protection, skin brightening results can last 6-12 months. Maintenance sessions help prolong effects." },
];

export default function SkinPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServicePageTemplate
          category="Skin"
          tagline="Radiant Skin, Renewed Confidence"
          description="Expert skin treatments designed to rejuvenate, brighten, and transform your skin with cutting-edge technology."
          heroImage="https://images.unsplash.com/photo-1598524374912-7b5a5a8d9f06?w=1600&q=80"
          services={SKIN_SERVICES}
          benefits={benefits}
          faqItems={faqItems}
          color="#ec4899"
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
