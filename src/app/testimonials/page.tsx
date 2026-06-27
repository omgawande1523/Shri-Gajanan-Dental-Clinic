import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import TestimonialsPage from "@/components/testimonials/TestimonialsPage";

export const metadata: Metadata = {
  title: "Patient Testimonials",
  description: "Read what our patients say about their experience at Shri Gajanan Multispeciality Clinic, Nagpur.",
};

export default function TestimonialsPageRoute() {
  return (
    <>
      <Navbar />
      <main>
        <TestimonialsPage />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
