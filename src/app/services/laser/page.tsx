import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { LASER_SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Laser Treatments in Nagpur",
  description: "Advanced laser treatments in Nagpur — Full Body Hair Removal, Scar Reduction, Tattoo Removal & more at Shri Gajanan Clinic.",
  keywords: ["Laser Clinic Nagpur", "Laser Hair Removal Nagpur", "Tattoo Removal Nagpur"],
};

const benefits = [
  "US-FDA approved laser technology for maximum safety",
  "Permanent results compared to temporary solutions",
  "Suitable for all skin types and tones",
  "Minimal to no downtime after procedures",
  "Certified laser operators with extensive training",
  "Customized protocols based on individual skin assessment",
  "Pain-free to minimal discomfort with cooling technology",
  "Cost-effective compared to long-term conventional methods",
];

const faqItems = [
  { q: "Is laser hair removal permanent?", a: "Laser hair removal provides 80-90% permanent hair reduction. Multiple sessions (6-8) achieve optimal results, with occasional maintenance sessions." },
  { q: "Is laser treatment safe for all skin types?", a: "Our advanced laser technology is suitable for all Indian skin types. We customize settings for each patient during their individual consultation." },
  { q: "How many sessions for tattoo removal?", a: "Complete tattoo removal typically requires 6-12 sessions depending on the size, ink color, and depth of the tattoo." },
];

export default function LaserPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServicePageTemplate
          category="Laser"
          tagline="Precision Laser, Lasting Results"
          description="State-of-the-art laser treatments for permanent hair removal, scar reduction, and tattoo removal with minimal discomfort."
          heroImage="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1600&q=80"
          services={LASER_SERVICES}
          benefits={benefits}
          faqItems={faqItems}
          color="#10b981"
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
