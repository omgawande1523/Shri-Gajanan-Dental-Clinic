import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Register as a patient at Shri Gajanan Multispeciality Clinic for seamless appointment booking and medical record management.",
};

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-br from-white via-sky-50/30 to-white flex items-center justify-center pt-24 pb-16 px-4">
        <RegisterForm />
      </main>
      <Footer />
    </>
  );
}
