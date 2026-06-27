"use client";

import { motion } from "framer-motion";
import { Shield, Clock, Microscope, ThumbsUp, Users2, MapPin } from "lucide-react";

const reasons = [
  {
    icon: <Microscope size={24} />,
    title: "Advanced Technology",
    description: "We use the latest dental and cosmetic equipment for precise, painless treatments with superior outcomes.",
  },
  {
    icon: <Shield size={24} />,
    title: "Sterilized Environment",
    description: "Strict sterilization protocols and infection control measures ensure your complete safety at all times.",
  },
  {
    icon: <Clock size={24} />,
    title: "Flexible Timings",
    description: "Open 6 days a week with extended evening hours to accommodate your busy schedule.",
  },
  {
    icon: <ThumbsUp size={24} />,
    title: "Proven Results",
    description: "1000+ successful treatments and countless transformed smiles, skin, and hair restoration stories.",
  },
  {
    icon: <Users2 size={24} />,
    title: "Expert Team",
    description: "Our doctors hold advanced qualifications (PGDFC, MBA-MHA) and stay updated with global medical advances.",
  },
  {
    icon: <MapPin size={24} />,
    title: "2 Convenient Locations",
    description: "Two branches in Nagpur — Hudkeshwar Naka and Manewada Road — for easy accessibility.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-72 h-72 bg-sky-50 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-emerald-50/30 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Beautiful generated AI image of clinic exterior */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-[32px] overflow-hidden aspect-[4/5] shadow-lg border-4 border-white bg-slate-50">
              <img
                src="/images/clinic_exterior.png"
                alt="Shri Gajanan Clinic Building"
                className="w-full h-full object-cover hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent" />
            </div>

            {/* Floating stats card (White Glass) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -right-4 top-12 bg-white/90 backdrop-blur-md border border-white rounded-2xl p-5 shadow-lg shadow-slate-200/50"
            >
              <div className="text-[#00df89] text-3xl font-black mb-0.5">98%</div>
              <div className="text-slate-800 text-xs font-bold">Patient Satisfaction</div>
              <div className="text-slate-400 text-[10px] mt-1 font-medium">Based on 500+ reviews</div>
            </motion.div>

            {/* Floating safety badge (White Glass) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -left-4 bottom-12 bg-white/90 backdrop-blur-md border border-white rounded-2xl p-5 shadow-lg shadow-slate-200/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#00df89]/15 flex items-center justify-center text-[#00df89]">
                  <Shield size={18} />
                </div>
                <div>
                  <div className="text-slate-800 text-xs font-bold">ISO Certified</div>
                  <div className="text-slate-400 text-[10px] font-medium">Safe & Hygienic</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Text & Reasons Grid */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-4">
                Why Choose Us
              </span>
              <h2
                className="heading-section text-slate-900 mb-4"
              >
                Nagpur&apos;s Most Trusted
                <span className="block text-[#00df89] mt-1">Multispeciality Clinic</span>
              </h2>
              <p className="text-slate-500 mb-10 text-sm sm:text-base leading-relaxed">
                At Shri Gajanan Multispeciality Clinic, we blend cutting-edge technology with compassionate care to deliver results that genuinely change lives.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {reasons.map((reason, i) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group flex gap-3"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#00df89]/10 border border-[#00df89]/10 flex items-center justify-center text-[#00df89] group-hover:bg-[#00df89]/20 transition-colors duration-300">
                    {reason.icon}
                  </div>
                  <div>
                    <h4 className="text-slate-800 font-bold text-sm mb-1 group-hover:text-[#00df89] transition-colors duration-300">
                      {reason.title}
                    </h4>
                    <p className="text-slate-400 text-xs leading-relaxed">{reason.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
