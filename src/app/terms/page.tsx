import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 bg-white min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-black text-slate-900 mb-6">
            Terms & Conditions
          </h1>
          <p className="text-[#00df89] text-xs font-bold uppercase tracking-wider mb-8">Last updated: June 2026</p>
          <div className="space-y-6 text-slate-500 text-sm sm:text-base leading-relaxed font-medium">
            <section>
              <h2 className="text-slate-900 font-bold text-lg mb-2">1. Appointment Booking</h2>
              <p>All appointments booked through our website are subject to availability. We reserve the right to reschedule appointments in exceptional circumstances. Patients are requested to arrive 10 minutes before their scheduled appointment time.</p>
            </section>
            <section>
              <h2 className="text-slate-900 font-bold text-lg mb-2">2. Cancellation Policy</h2>
              <p>Please cancel or reschedule appointments at least 2 hours in advance. Late cancellations or no-shows may affect future appointment priority. Emergency cancellations are always accommodated.</p>
            </section>
            <section>
              <h2 className="text-slate-900 font-bold text-lg mb-2">3. Medical Disclaimer</h2>
              <p>Information on this website is for educational purposes only and does not constitute medical advice. Treatment outcomes vary between individuals. Our doctors will provide personalized advice during consultation.</p>
            </section>
            <section>
              <h2 className="text-slate-900 font-bold text-lg mb-2">4. Payment Terms</h2>
              <p>Consultation fees are collected at the time of service. Specific treatment costs will be discussed and agreed upon before commencing any procedure. We accept cash, UPI, and card payments.</p>
            </section>
            <section>
              <h2 className="text-slate-900 font-bold text-lg mb-2">5. Website Use</h2>
              <p>By using this website, you agree not to misuse the information, engage in unauthorized data collection, or violate any applicable laws. We reserve the right to update these terms at any time.</p>
            </section>
            <section>
              <h2 className="text-slate-900 font-bold text-lg mb-2">6. Contact</h2>
              <p>Questions about these Terms? Contact us at <a href="mailto:info@shrigajananclinic.com" className="text-[#00df89] hover:underline font-bold">info@shrigajananclinic.com</a> or +91 86239 50983.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
