"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Target, Eye, Heart, Award, ArrowRight, MapPin } from "lucide-react";
import { BRANCHES, TRUST_STATS } from "@/lib/constants";

const values = [
  { icon: <Target size={20} />, title: "Our Mission", desc: "To provide world-class, compassionate multispeciality healthcare that transforms lives and builds lasting confidence in every patient." },
  { icon: <Eye size={20} />, title: "Our Vision", desc: "To become Nagpur's most trusted and premium multispeciality clinic, setting new benchmarks in dental, hair, skin, and cosmetic care." },
  { icon: <Heart size={20} />, title: "Our Values", desc: "Patient-first approach, clinical excellence, ethical practice, continuous learning, and genuine care for every individual we serve." },
];

export default function AboutContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-end pb-16 overflow-hidden bg-gradient-to-br from-white via-sky-50/30 to-white">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600&q=80" alt="Clinic" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-4">About The Clinic</span>
            <h1 className="text-4xl sm:text-6xl font-black text-slate-900 mb-6">
              Premium Healthcare,<br />
              <span className="text-[#00df89]">Personalised Care</span>
            </h1>
            <p className="text-slate-500 text-lg sm:text-xl max-w-2xl leading-relaxed">
              Shri Gajanan Multispeciality Clinic stands at the forefront of modern healthcare in Nagpur, combining cutting-edge technology with genuine compassion.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-[#00df89]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {TRUST_STATS.map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="text-3xl sm:text-4xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-white/80 text-sm font-bold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#00df89]/10 border border-[#00df89]/20 flex items-center justify-center text-[#00df89] mb-5">{v.icon}</div>
                <h3 className="text-slate-900 text-xl font-bold mb-3">{v.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-4">Our Story</span>
              <h2 className="text-4xl font-black text-slate-900 mb-6">
                Building Trust,<br /><span className="text-[#00df89]">One Patient at a Time</span>
              </h2>
              <div className="space-y-4 text-slate-500 text-sm sm:text-base leading-relaxed">
                <p>
                  Shri Gajanan Multispeciality Clinic was founded with a singular vision — to bring world-class multispeciality healthcare to Nagpur at an accessible level, without compromising on quality or care.
                </p>
                <p>
                  Under the leadership of Dr. Ankit Chichghare (BDS, PGDFC) and Dr. Rajnandini Lohakare Chichghare (BDS, PGDFC, MBA-MHA), the clinic has grown from a single dental practice to a comprehensive multispeciality center offering dental, hair, skin, laser, and cosmetic treatments.
                </p>
                <p>
                  Today, with two state-of-the-art branches in Nagpur and over 1000 satisfied patients, we continue to set new standards in clinical excellence and patient experience.
                </p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative flex justify-center">
              <div className="rounded-3xl overflow-hidden shadow-md max-w-md w-full">
                <img src="https://images.unsplash.com/photo-1631217872822-6b8cf0dd23dc?w=600&q=80" alt="Clinic Interior" className="w-full aspect-[4/3] object-cover" />
              </div>
              <div className="absolute -bottom-4 left-6 bg-white/95 backdrop-blur-md border border-slate-100 rounded-2xl p-5 shadow-lg">
                <div className="flex items-center gap-3">
                  <Award size={24} className="text-[#00df89]" />
                  <div>
                    <div className="text-slate-800 font-bold text-sm">Award Winning</div>
                    <div className="text-slate-400 text-xs font-semibold">Best Dental Clinic, Nagpur</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Branches */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-4">Locations</span>
            <h2 className="text-3xl font-black text-slate-900">Our Branches in Nagpur</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {BRANCHES.map((branch, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl bg-[#00df89]/10 flex items-center justify-center text-[#00df89] mb-4">
                  <MapPin size={18} />
                </div>
                <h3 className="text-slate-900 font-bold text-base mb-2">{branch.name}</h3>
                <p className="text-slate-400 text-xs sm:text-sm mb-3 leading-normal">{branch.address}<br />{branch.city}, {branch.state} — {branch.pincode}</p>
                <a href={branch.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[#00df89] text-xs font-bold hover:gap-2 transition-all">
                  View on Map <ArrowRight size={12} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-white via-sky-50/40 to-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-slate-900 mb-4">
            Begin Your Transformation Today
          </h2>
          <p className="text-slate-500 mb-8 max-w-md mx-auto text-sm sm:text-base leading-relaxed">Book a consultation with our specialists and experience the Shri Gajanan difference.</p>
          <Link href="/appointment" className="inline-flex items-center gap-2 bg-[#09121f] text-white font-bold px-8 py-3.5 rounded-full hover:bg-[#1e293b] transition-colors shadow-sm">
            Book Appointment <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
