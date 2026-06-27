import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { COSMETIC_SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Cosmetic Treatments in Nagpur",
  description: "Premium cosmetic and surgical procedures in Nagpur — Face Lift, Body Lift, Breast Reshaping, Cosmetic Surgery & more.",
};

const benefits = [
  "Board-certified cosmetic surgery specialists",
  "Comprehensive pre-surgical consultation and planning",
  "Advanced anesthesia protocols for patient safety",
  "Minimally invasive techniques where applicable",
  "Post-surgical care and follow-up included",
  "Natural-looking, aesthetic outcomes",
  "State-of-the-art surgical facilities",
  "Confidential and private treatment environment",
];

const faqItems = [
  { q: "Am I a suitable candidate for cosmetic surgery?", a: "Suitability depends on your health, goals, and expectations. A detailed consultation with our specialists helps determine the right procedure for you." },
  { q: "What is the recovery time for face lift surgery?", a: "Most patients resume normal activities within 2-3 weeks. Full results are visible after 3-6 months as swelling subsides." },
  { q: "Are cosmetic procedures permanent?", a: "Surgical procedures like face lifts provide long-lasting results (7-10 years). Non-surgical treatments may need periodic maintenance." },
];

export default function CosmeticPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServicePageTemplate
          category="Cosmetic"
          tagline="Enhance Beauty, Transform Lives"
          description="Premium cosmetic and surgical procedures performed by experienced specialists with a focus on safety and natural results."
          heroImage="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1600&q=80"
          services={COSMETIC_SERVICES}
          benefits={benefits}
          faqItems={faqItems}
          color="#8b5cf6"
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
