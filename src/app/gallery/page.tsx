import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import GalleryContent from "@/components/gallery/GalleryContent";

export const metadata: Metadata = {
  title: "Gallery",
  description: "See real patient transformations — before and after results from dental, skin, hair, and cosmetic treatments at Shri Gajanan Clinic, Nagpur.",
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main>
        <GalleryContent />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
