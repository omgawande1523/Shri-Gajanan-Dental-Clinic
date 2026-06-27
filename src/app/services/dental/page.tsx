import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { DENTAL_SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Dental Services in Nagpur",
  description: "Advanced dental treatments in Nagpur — Root Canal, Implants, Smile Design, Orthodontics, Cosmetic Dentistry & more at Shri Gajanan Clinic.",
  keywords: ["Best Dentist in Nagpur", "Dental Implant Nagpur", "Root Canal Nagpur", "Smile Design Nagpur", "Cosmetic Dentist Nagpur"],
};

const benefits = [
  "Painless procedures using the latest digital anesthesia technology",
  "Digital X-rays for accurate, radiation-minimized diagnosis",
  "PGDFC-qualified specialist with 8+ years of expertise",
  "Same-day emergency dental care available",
  "FDA-approved materials for all dental restorations",
  "Comprehensive treatment plans tailored to your needs",
  "Child-friendly environment with gentle care",
  "Flexible payment options and reasonable pricing",
];

const faqItems = [
  { q: "Is root canal treatment painful?", a: "With modern anesthesia techniques, root canal treatment at our clinic is virtually painless. Most patients report minimal discomfort." },
  { q: "How long does a dental implant procedure take?", a: "The implant placement takes 1-2 hours. The complete process including osseointegration typically takes 3-6 months for permanent restoration." },
  { q: "How often should I visit the dentist?", a: "We recommend a dental check-up every 6 months for healthy teeth. Patients with specific conditions may need more frequent visits." },
  { q: "What is Smile Design?", a: "Smile Design is a comprehensive aesthetic treatment combining veneers, crowns, whitening, and other procedures to create your perfect smile." },
];

export default function DentalPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServicePageTemplate
          category="Dental"
          tagline="Perfect Smiles, Lasting Confidence"
          description="Advanced dental care delivered by PGDFC-qualified specialists using the latest technology for painless, precise treatments."
          heroImage="https://images.unsplash.com/photo-1588776814546-1ffb2e7f4d8b?w=1600&q=80"
          services={DENTAL_SERVICES}
          benefits={benefits}
          faqItems={faqItems}
          color="#3b82f6"
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
