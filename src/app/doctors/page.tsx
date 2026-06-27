import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import DoctorsContent from "@/components/doctors/DoctorsContent";

export const metadata: Metadata = {
  title: "Our Doctors",
  description: "Meet Dr. Ankit Chichghare and Dr. Rajnandini Lohakare — expert specialists at Shri Gajanan Multispeciality Clinic, Nagpur.",
};

export default function DoctorsPage() {
  return (
    <>
      <Navbar />
      <main>
        <DoctorsContent />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
