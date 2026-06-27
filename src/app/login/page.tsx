import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Patient Login",
  description: "Login to your patient portal at Shri Gajanan Multispeciality Clinic to view appointments and medical records.",
};

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-br from-white via-sky-50/30 to-white flex items-center justify-center pt-24 pb-16 px-4">
        <LoginForm />
      </main>
      <Footer />
    </>
  );
}
