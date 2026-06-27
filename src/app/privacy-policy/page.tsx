import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 bg-white min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-black text-slate-900 mb-6">
            Privacy Policy
          </h1>
          <p className="text-[#00df89] text-xs font-bold uppercase tracking-wider mb-8">Last updated: June 2026</p>
          <div className="space-y-6 text-slate-500 text-sm sm:text-base leading-relaxed font-medium">
            <section>
              <h2 className="text-slate-900 font-bold text-lg mb-2">1. Information We Collect</h2>
              <p>We collect information you provide directly to us, such as your name, email address, phone number, date of birth, and medical information when you register or book appointments at Shri Gajanan Multispeciality Clinic.</p>
            </section>
            <section>
              <h2 className="text-slate-900 font-bold text-lg mb-2">2. How We Use Your Information</h2>
              <p>We use the information we collect to provide, maintain, and improve our healthcare services, send appointment confirmations and reminders, communicate with you about your health, and comply with legal obligations.</p>
            </section>
            <section>
              <h2 className="text-slate-900 font-bold text-lg mb-2">3. Medical Information Confidentiality</h2>
              <p>All medical information is kept strictly confidential and is only shared with healthcare professionals directly involved in your treatment, or when required by law.</p>
            </section>
            <section>
              <h2 className="text-slate-900 font-bold text-lg mb-2">4. Data Security</h2>
              <p>We implement industry-standard security measures including encryption, secure servers, and regular audits to protect your personal and medical information.</p>
            </section>
            <section>
              <h2 className="text-slate-900 font-bold text-lg mb-2">5. Your Rights</h2>
              <p>You have the right to access, update, or delete your personal information. Contact us at <a href="mailto:info@shrigajananclinic.com" className="text-[#00df89] hover:underline font-bold">info@shrigajananclinic.com</a> for any privacy-related requests.</p>
            </section>
            <section>
              <h2 className="text-slate-900 font-bold text-lg mb-2">6. Contact Us</h2>
              <p>For questions about this Privacy Policy, contact us at Shri Gajanan Multispeciality Clinic, Nagpur, Maharashtra, India. Phone: +91 86239 50983</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
