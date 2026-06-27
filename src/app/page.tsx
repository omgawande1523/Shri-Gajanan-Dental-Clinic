import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import HeroSection from "@/components/home/HeroSection";
import TrustIndicators from "@/components/home/TrustIndicators";
import ServicesGrid from "@/components/home/ServicesGrid";
import DoctorSpotlight from "@/components/home/DoctorSpotlight";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import AppointmentCTA from "@/components/home/AppointmentCTA";
import GoogleReviewsSlider from "@/components/home/GoogleReviewsSlider";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustIndicators />
        <ServicesGrid />
        <DoctorSpotlight />
        <WhyChooseUs />
        <TestimonialsSection />
        <GoogleReviewsSlider />
        <AppointmentCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

