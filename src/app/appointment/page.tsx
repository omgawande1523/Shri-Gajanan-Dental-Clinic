import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import AppointmentForm from "@/components/appointment/AppointmentForm";

export const metadata: Metadata = {
  title: "Book Appointment",
  description: "Book an appointment at Shri Gajanan Multispeciality Clinic, Nagpur. Choose your preferred doctor, date, and time slot.",
};

export default function AppointmentPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-24 pb-16">
        {/* Hero */}
        <div className="relative py-16 text-center overflow-hidden bg-gradient-to-br from-white via-sky-50/30 to-white border-b border-slate-100 mb-12">
          <div className="relative max-w-4xl mx-auto px-4">
            <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-4">
              Schedule a Visit
            </span>
            <h1
              className="text-4xl sm:text-5xl font-black text-slate-900 mb-4"
            >
              Book Your{" "}
              <span className="text-[#00df89]">Appointment</span>
            </h1>
            <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto font-medium">
              Choose your preferred branch, doctor, service, and available time slot.
              Confirmation will be sent to your email instantly.
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AppointmentForm />
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
