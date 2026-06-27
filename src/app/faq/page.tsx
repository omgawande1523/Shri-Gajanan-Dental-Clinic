import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import FAQContent from "@/components/faq/FAQContent";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently Asked Questions about dental, skin, hair and laser treatments at Shri Gajanan Multispeciality Clinic, Nagpur.",
};

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main>
        <FAQContent />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
