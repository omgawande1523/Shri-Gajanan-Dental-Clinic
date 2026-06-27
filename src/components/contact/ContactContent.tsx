"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BRANCHES, CLINIC_PHONE_DISPLAY, CLINIC_WHATSAPP } from "@/lib/constants";

export default function ContactContent() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSuccess(true);
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setError("Failed to send message. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-br from-white via-sky-50/30 to-white overflow-hidden border-b border-slate-100">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-100/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-4">Get In Touch</span>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4">
              Contact <span className="text-[#00df89]">Us</span>
            </h1>
            <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto">
              We&apos;d love to hear from you. Reach out for appointments, queries, or feedback.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Info */}
            <div className="space-y-6">
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-slate-100 shadow-sm">
                <h3 className="text-slate-900 font-bold text-lg mb-5">Contact Information</h3>
                <div className="space-y-4">
                  <a href="tel:+918623950983" className="flex items-start gap-3 group">
                    <div className="w-9 h-9 rounded-xl bg-[#00df89]/10 flex items-center justify-center text-[#00df89] flex-shrink-0 group-hover:bg-[#00df89]/20 transition-colors">
                      <Phone size={16} />
                    </div>
                    <div>
                      <div className="text-slate-400 text-[10px] font-semibold mb-0.5">Phone</div>
                      <div className="text-slate-800 text-sm font-bold group-hover:text-[#00df89] transition-colors">{CLINIC_PHONE_DISPLAY}</div>
                    </div>
                  </a>
                  <a href="mailto:info@shrigajananclinic.com" className="flex items-start gap-3 group">
                    <div className="w-9 h-9 rounded-xl bg-[#00df89]/10 flex items-center justify-center text-[#00df89] flex-shrink-0 group-hover:bg-[#00df89]/20 transition-colors">
                      <Mail size={16} />
                    </div>
                    <div>
                      <div className="text-slate-400 text-[10px] font-semibold mb-0.5">Email</div>
                      <div className="text-slate-800 text-sm font-bold group-hover:text-[#00df89] transition-colors break-all">info@shrigajananclinic.com</div>
                    </div>
                  </a>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#00df89]/10 flex items-center justify-center text-[#00df89] flex-shrink-0">
                      <Clock size={16} />
                    </div>
                    <div>
                      <div className="text-slate-400 text-[10px] font-semibold mb-0.5">Hours</div>
                      <div className="text-slate-800 text-sm font-bold">Mon–Sat: 10 AM – 9 PM</div>
                      <div className="text-slate-800 text-sm font-bold">Sunday: 10 AM – 2 PM</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a href={`https://wa.me/${CLINIC_WHATSAPP}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] text-white font-bold px-5 py-3.5 rounded-2xl hover:bg-[#20b957] transition-colors shadow-sm text-sm"
              >
                <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a9.9 9.9 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
                Chat on WhatsApp
              </a>

              {/* Branches */}
              {BRANCHES.map((b, i) => (
                <div key={i} className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={15} className="text-[#00df89]" />
                    <span className="text-slate-800 text-sm font-bold">{b.name}</span>
                  </div>
                  <p className="text-slate-500 text-xs leading-normal font-medium">{b.address}, {b.city} {b.pincode}</p>
                  <a href={b.mapUrl} target="_blank" rel="noopener noreferrer" className="text-[#00df89] text-xs font-bold mt-2 inline-block hover:underline">
                    Get Directions →
                  </a>
                </div>
              ))}
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 border border-slate-100 shadow-sm">
                <h3 className="text-slate-900 font-bold text-xl mb-6">Send Us a Message</h3>

                {success ? (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                    <CheckCircle size={48} className="text-[#00df89] mx-auto mb-4" />
                    <h4 className="text-slate-900 font-bold text-lg mb-2">Message Sent!</h4>
                    <p className="text-slate-500 text-sm">We&apos;ll get back to you within 24 hours.</p>
                    <button onClick={() => setSuccess(false)} className="mt-6 text-[#00df89] text-sm underline font-bold">Send another message</button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input label="Full Name *" placeholder="Your full name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} required />
                      <Input label="Phone" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
                    </div>
                    <Input label="Email *" type="email" placeholder="email@example.com" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} required />
                    <Input label="Subject" placeholder="How can we help?" value={form.subject} onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))} />
                    <Textarea label="Message *" placeholder="Describe your query or concern..." value={form.message} onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))} rows={5} required />
                    {error && <p className="text-red-500 text-sm font-semibold">{error}</p>}
                    <Button type="submit" disabled={loading} className="w-full gap-2 py-3 bg-[#09121f] text-white hover:bg-[#1e293b] rounded-full">
                      <Send size={16} />
                      {loading ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Maps */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-slate-900 text-2xl font-bold text-center mb-8">Find Us on the Map</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BRANCHES.map((b, i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <div className="bg-slate-50 px-4 py-3 flex items-center gap-2 border-b border-slate-100">
                  <MapPin size={14} className="text-[#00df89]" />
                  <span className="text-slate-800 text-sm font-bold">{b.name}</span>
                </div>
                <iframe
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(b.address + ', ' + b.city)}&output=embed`}
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={b.name}
                  className="block"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
