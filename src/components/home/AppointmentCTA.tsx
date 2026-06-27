"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Phone, ArrowRight } from "lucide-react";
import { CLINIC_PHONE_DISPLAY, CLINIC_WHATSAPP } from "@/lib/constants";

export default function AppointmentCTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-white via-sky-50/40 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-sky-100/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-50/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-px bg-slate-100" />
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-slate-100" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-slate-100" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-6">
            Ready to Begin?
          </span>

          <h2
            className="heading-section text-slate-900 mb-6"
          >
            Take The First Step
            <span className="block text-[#00df89] mt-1">Towards Your Best Self</span>
          </h2>

          <p className="text-slate-500 text-sm sm:text-base leading-relaxed mb-12 max-w-xl mx-auto">
            Book a consultation with our specialists today. Your journey to a confident smile, radiant skin, and healthy hair starts here.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link href="/appointment">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-3 bg-[#09121f] text-white font-bold px-10 py-4 rounded-full text-sm sm:text-base shadow-md hover:bg-[#1e293b] transition-all duration-300"
              >
                <Calendar size={20} />
                Book Appointment Now
                <ArrowRight size={16} />
              </motion.button>
            </Link>
            <a
              href={`https://wa.me/${CLINIC_WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-3 border border-slate-200 bg-white text-slate-700 font-semibold px-10 py-4 rounded-full text-sm sm:text-base hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 shadow-sm"
              >
                <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a9.9 9.9 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                </svg>
                Chat on WhatsApp
              </motion.button>
            </a>
          </div>

          <a
            href={`tel:${CLINIC_PHONE_DISPLAY.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-[#00df89] transition-colors duration-200 text-xs sm:text-sm font-semibold"
          >
            <Phone size={14} />
            Or call us at <strong className="text-slate-800 font-bold">{CLINIC_PHONE_DISPLAY}</strong>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
