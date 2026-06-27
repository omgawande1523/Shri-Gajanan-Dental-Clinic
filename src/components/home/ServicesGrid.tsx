"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Smile, Sparkles, Scissors, Wand2, Zap } from "lucide-react";
import { DENTAL_SERVICES, SKIN_SERVICES, HAIR_SERVICES, COSMETIC_SERVICES, LASER_SERVICES } from "@/lib/constants";
import ServiceIcon from "@/components/shared/ServiceIcon";

const categories = [
  {
    id: "dental",
    label: "Dental",
    icon: Smile,
    href: "/services/dental",
    services: DENTAL_SERVICES.slice(0, 8),
    bg: "from-sky-500/5 to-blue-600/5",
    accent: "#00df89",
    description: "Advanced dental care with state-of-the-art technology",
  },
  {
    id: "skin",
    label: "Skin",
    icon: Sparkles,
    href: "/services/skin",
    services: SKIN_SERVICES.slice(0, 8),
    bg: "from-emerald-500/5 to-teal-600/5",
    accent: "#00df89",
    description: "Radiant skin treatments tailored for you",
  },
  {
    id: "hair",
    label: "Hair",
    icon: Scissors,
    href: "/services/hair",
    services: HAIR_SERVICES,
    bg: "from-sky-500/5 to-teal-600/5",
    accent: "#00df89",
    description: "Expert hair restoration and treatment solutions",
  },
  {
    id: "cosmetic",
    label: "Cosmetic",
    icon: Wand2,
    href: "/services/cosmetic",
    services: COSMETIC_SERVICES,
    bg: "from-purple-500/5 to-indigo-600/5",
    accent: "#00df89",
    description: "Premium cosmetic and surgical procedures",
  },
  {
    id: "laser",
    label: "Laser",
    icon: Zap,
    href: "/services/laser",
    services: LASER_SERVICES,
    bg: "from-emerald-500/5 to-green-600/5",
    accent: "#00df89",
    description: "Cutting-edge laser treatments for lasting results",
  },
];

export default function ServicesGrid() {
  const [activeCategory, setActiveCategory] = useState("dental");
  const current = categories.find((c) => c.id === activeCategory)!;

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] w-80 h-80 bg-sky-50 rounded-full blur-3xl" />
        <div className="absolute bottom-[20%] left-[-10%] w-96 h-96 bg-emerald-50/50 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Our Services
          </span>
          <h2
            className="heading-section text-slate-900 mb-4"
          >
            World-Class Treatments
            <span className="block text-[#00df89] mt-1">Under One Roof</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            From advanced dental care to hair restoration and skin rejuvenation — we offer comprehensive specialist treatments using the latest technology.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-[#00df89] text-white shadow-md shadow-[#00df89]/30"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-950"
              }`}
            >
              <cat.icon size={16} />
              {cat.label}
            </motion.button>
          ))}
        </div>

        {/* Services Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className={`bg-gradient-to-br ${current.bg} rounded-[32px] border border-slate-100 p-8 mb-6 shadow-sm`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <h3
                    className="text-slate-900 text-xl sm:text-2xl font-bold mb-1"
                  >
                    {current.label} Services
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm">{current.description}</p>
                </div>
                <Link
                  href={current.href}
                  className="flex items-center gap-1 text-[#00df89] text-xs sm:text-sm font-bold hover:gap-2 transition-all duration-200 whitespace-nowrap"
                >
                  View All <ArrowRight size={14} />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {current.services.map((service, i) => (
                  <motion.div
                    key={service.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <Link href={current.href}>
                      <div className="group bg-white/70 backdrop-blur-sm border border-slate-100/80 hover:border-[#00df89]/30 rounded-2xl p-5 h-full cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 hover:bg-white">
                        <div className="text-[#00df89] mb-3">
                          <ServiceIcon icon={service.icon} size={24} />
                        </div>
                        <h4 className="text-slate-800 text-sm font-bold mb-1 leading-snug group-hover:text-[#00df89] transition-colors">
                          {service.name}
                        </h4>
                        <p className="text-slate-400 text-xs leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <div className="text-center mt-10">
          <Link href="/appointment">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 bg-[#09121f] text-white font-bold px-8 py-3.5 rounded-full shadow-sm hover:bg-[#1e293b] transition-all duration-300"
            >
              Book Your Consultation Today
              <ArrowRight size={16} />
            </motion.button>
          </Link>
        </div>
      </div>
    </section>
  );
}
