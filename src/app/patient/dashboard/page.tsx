import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PatientDashboard from "@/components/patient/PatientDashboard";

export const metadata: Metadata = { title: "Patient Dashboard" };

export default function PatientDashboardPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pt-24 pb-16">
        <PatientDashboard />
      </main>
      <Footer />
    </>
  );
}
