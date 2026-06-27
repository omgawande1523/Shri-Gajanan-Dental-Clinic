"use client";

import { motion } from "framer-motion";
import { Users, Award, Cpu, Heart } from "lucide-react";

const indicators = [
  {
    icon: <Users size={28} />,
    value: "1000+",
    label: "Happy Patients",
    description: "Trusted by over a thousand satisfied patients across Nagpur",
  },
  {
    icon: <Award size={28} />,
    value: "Expert",
    label: "Specialists",
    description: "Highly qualified doctors with PGDFC & MBA-MHA credentials",
  },
  {
    icon: <Cpu size={28} />,
    value: "Latest",
    label: "Technology",
    description: "State-of-the-art equipment for precise, painless treatments",
  },
  {
    icon: <Heart size={28} />,
    value: "Personal",
    label: "Care",
    description: "Tailored treatment plans for every individual patient",
  },
];

export default function TrustIndicators() {
  return (
    <section className="py-20 bg-gradient-to-b from-white via-sky-50/10 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-sky-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#00df89]/5 rounded-full blur-3xl" />
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-slate-100" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-slate-100" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {indicators.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white/50 backdrop-blur-sm border border-white hover:border-[#00df89]/30 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 text-center"
            >
              <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#00df89]/10 text-[#00df89] mb-4 group-hover:bg-[#00df89]/20 group-hover:scale-105 transition-all duration-300">
                {item.icon}
                <div className="absolute inset-0 rounded-2xl bg-[#00df89]/5 blur-sm" />
              </div>
              <div
                className="text-3xl font-extrabold text-slate-900 mb-1"
              >
                {item.value}
              </div>
              <div className="text-slate-800 font-semibold text-sm mb-2">{item.label}</div>
              <p className="text-slate-400 text-xs leading-relaxed max-w-[200px] mx-auto">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
