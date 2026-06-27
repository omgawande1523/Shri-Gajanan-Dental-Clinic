import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import BlogContent from "@/components/blog/BlogContent";

export const metadata: Metadata = {
  title: "Health Blog",
  description: "Read expert articles on dental care, skin health, hair restoration, and cosmetic treatments from Shri Gajanan Clinic specialists.",
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main>
        <BlogContent />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
