"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, User, Phone, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, password: form.password }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(true);
      } else {
        setError(data.error || "Registration failed");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
        <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-slate-100 p-10 text-center shadow-lg">
          <CheckCircle size={52} className="text-[#00df89] mx-auto mb-5 animate-pulse" />
          <h2 className="text-slate-900 text-2xl font-black mb-2">Registration Successful!</h2>
          <p className="text-slate-500 mb-6 text-sm font-semibold">We&apos;ve sent a verification OTP to <strong className="text-slate-700">{form.email}</strong>. Please check your email.</p>
          <Link href="/login">
            <Button className="w-full bg-[#09121f] text-white hover:bg-[#1e293b] rounded-full">Proceed to Login</Button>
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
      <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-slate-50 p-8 text-center border-b border-slate-100">
          <div className="w-11 h-11 rounded-xl bg-[#00df89] flex items-center justify-center mx-auto mb-4 shadow-sm shadow-[#00df89]/20">
            <span className="text-white font-black text-lg">+</span>
          </div>
          <h1 className="text-slate-900 text-xl font-black mb-1">Create Account</h1>
          <p className="text-slate-400 text-xs font-semibold">Register to manage your appointments & records</p>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Full Name *" placeholder="Your full name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} icon={<User size={15} />} required />
            <Input label="Email Address *" type="email" placeholder="patient@email.com" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} icon={<Mail size={15} />} required />
            <Input label="Phone Number" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} icon={<Phone size={15} />} />
            <div className="relative">
              <Input label="Password *" type={showPassword ? "text" : "password"} placeholder="Min. 8 characters" value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} icon={<Lock size={15} />} required />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-9.5 text-slate-400 hover:text-slate-700 transition-colors">
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            <Input label="Confirm Password *" type="password" placeholder="Repeat your password" value={form.confirmPassword} onChange={(e) => setForm((p) => ({ ...p, confirmPassword: e.target.value }))} icon={<Lock size={15} />} required />

            {error && <div className="bg-red-500/5 border border-red-500/10 text-red-500 text-xs px-4 py-3 rounded-xl font-semibold">{error}</div>}

            <p className="text-slate-400 text-xs font-semibold">
              By registering, you agree to our{" "}
              <Link href="/privacy-policy" className="text-[#00df89] hover:underline font-bold">Privacy Policy</Link>
              {" "}and{" "}
              <Link href="/terms" className="text-[#00df89] hover:underline font-bold">Terms of Service</Link>.
            </p>

            <Button type="submit" disabled={loading} className="w-full bg-[#09121f] text-white hover:bg-[#1e293b] rounded-full">
              {loading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>

          <div className="text-center mt-5">
            <p className="text-slate-400 text-xs sm:text-sm font-semibold">
              Already have an account?{" "}
              <Link href="/login" className="text-[#00df89] font-bold hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
