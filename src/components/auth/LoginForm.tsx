"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      // Use NextAuth signIn
      const { signIn } = await import("next-auth/react");
      const res = await signIn("credentials", {
        email: form.email,
        password: form.password,
        redirect: false,
      });
      if (res?.error) {
        setError("Invalid email or password");
      } else {
        window.location.href = "/patient/dashboard";
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md"
    >
      <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-slate-50 p-8 text-center border-b border-slate-100">
          <div className="w-11 h-11 rounded-xl bg-[#00df89] flex items-center justify-center mx-auto mb-4 shadow-sm shadow-[#00df89]/20">
            <span className="text-white font-black text-lg">+</span>
          </div>
          <h1 className="text-slate-900 text-xl font-black mb-1">
            Patient Login
          </h1>
          <p className="text-slate-400 text-xs font-semibold">Sign in to access your patient portal</p>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="patient@email.com"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              icon={<Mail size={15} />}
              required
            />
            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                icon={<Lock size={15} />}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-9.5 text-slate-400 hover:text-slate-700 transition-colors"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>

            <div className="flex items-center justify-between text-xs font-semibold">
              <label className="flex items-center gap-2 text-slate-450 cursor-pointer">
                <input type="checkbox" className="rounded border-slate-200" />
                Remember me
              </label>
              <Link href="/forgot-password" className="text-[#00df89] hover:underline font-bold">
                Forgot password?
              </Link>
            </div>

            {error && (
              <div className="bg-red-500/5 border border-red-500/10 text-red-500 text-xs px-4 py-3 rounded-xl font-semibold">
                {error}
              </div>
            )}

            <Button type="submit" disabled={loading} className="w-full gap-2 mt-2 bg-[#09121f] text-white hover:bg-[#1e293b] rounded-full">
              <LogIn size={16} />
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="text-center mt-6">
            <p className="text-slate-400 text-xs sm:text-sm font-semibold">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="text-[#00df89] font-bold hover:underline">
                Register here
              </Link>
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100 text-center">
            <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-3">Admin & Doctor Access</p>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 border border-slate-200 text-slate-650 text-xs px-4.5 py-1.5 rounded-full hover:bg-slate-50 transition-colors font-bold"
            >
              Go to Admin Panel →
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
