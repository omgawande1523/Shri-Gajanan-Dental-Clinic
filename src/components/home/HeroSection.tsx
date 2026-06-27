"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Zap, Briefcase, Trophy, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-gradient-to-br from-white via-sky-50/40 to-white pt-28 pb-12">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[40rem] h-[40rem] bg-sky-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[35rem] h-[35rem] bg-emerald-50/30 rounded-full blur-3xl" />
        
        {/* Soft floating circle graphics */}
        <div className="absolute top-1/4 right-1/3 w-3 h-3 bg-[#00df89]/20 rounded-full" />
        <div className="absolute bottom-1/3 left-1/4 w-2.5 h-2.5 bg-sky-300/30 rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Headline & Text (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center text-left">
            {/* Tag / Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 bg-white border border-slate-200/80 rounded-full px-3.5 py-1 mb-6 self-start shadow-sm shadow-slate-100"
            >
              <Zap size={12} className="text-[#00df89] fill-[#00df89]/20" />
              <span className="text-slate-500 text-[10px] font-bold tracking-wider uppercase">
                Fast Treatment
              </span>
            </motion.div>

            {/* Huge Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-slate-900 font-black tracking-tight leading-[0.95] mb-5 text-[2.75rem] sm:text-[3.5rem] md:text-[4rem]"
            >
              QUICK
              <br />
              <span className="text-slate-900/90 font-black">SMART MEDIC</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-500 text-sm sm:text-base leading-relaxed mb-8 max-w-md"
            >
              Shri Gajanan Clinic is your destination for world-class treatments, compassionate doctors, and precise diagnostics all under one roof in Nagpur.
            </motion.p>

            {/* Explore Button */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center gap-4"
            >
              <Link href="/services">
                <button className="flex items-center gap-4 bg-[#09121f] hover:bg-[#1e293b] text-white font-bold pl-6 pr-2 py-2.5 rounded-full text-sm shadow-md transition-all group">
                  Explore More
                  <span className="w-7 h-7 rounded-full bg-white/10 text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                    <svg className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </span>
                </button>
              </Link>
            </motion.div>
          </div>

          {/* Column 2: Doctor Arch Photo (4 cols) */}
          <div className="lg:col-span-4 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative w-full max-w-[290px] aspect-[3/4]"
            >
              {/* Arch Container */}
              <div className="w-full h-full rounded-t-[145px] rounded-b-[45px] overflow-hidden border-4 border-white shadow-xl bg-gradient-to-b from-sky-100/60 to-white/10 relative">
                <img
                  src="/images/doctor_male_portrait.png"
                  alt="Dr. Ankit Chichghare"
                  className="w-full h-full object-cover object-top hover:scale-102 transition-transform duration-500"
                />
              </div>

              {/* Badges Overlaying Arch */}
              {/* 8+ Years badge at bottom */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md border border-white px-4 py-2.5 rounded-2xl shadow-lg shadow-slate-200/50 flex items-center gap-2.5 whitespace-nowrap"
              >
                <div className="w-8 h-8 rounded-xl bg-[#00df89]/10 flex items-center justify-center text-[#00df89]">
                  <Briefcase size={16} />
                </div>
                <div>
                  <div className="text-slate-900 font-extrabold text-xs leading-none">8+ Years</div>
                  <div className="text-slate-400 text-[8px] uppercase tracking-wider font-bold">Medical Excellence</div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Column 3: Stats & Floating Organ Badges (3 cols) */}
          <div className="lg:col-span-3 flex flex-col justify-between h-full lg:min-h-[380px] gap-8">
            {/* Awards Badge at top */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/85 backdrop-blur-md border border-white px-4 py-3 rounded-2xl shadow-md flex items-center gap-3 self-center lg:self-end"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500 shadow-sm shadow-amber-100">
                <Trophy size={18} className="fill-amber-500/20" />
              </div>
              <div>
                <div className="text-slate-900 font-black text-sm leading-none">490</div>
                <div className="text-slate-400 text-[8px] uppercase tracking-wider font-bold">Awards Won</div>
              </div>
            </motion.div>

            {/* Floating Organ: Laser / Skin Treatment Technology */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative flex items-center justify-center float-animation my-4"
            >
              <img
                src="/images/laser_3d.png"
                alt="Laser Technology Model"
                className="w-48 h-48 object-contain"
              />

              {/* Floating laser stats badge */}
              <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-md border border-white px-3 py-1.5 rounded-xl shadow-md flex items-center gap-2">
                <Sparkles size={12} className="text-[#00df89] fill-[#00df89]/20" />
                <div>
                  <div className="text-slate-900 font-black text-[10px] leading-none">5000+</div>
                  <div className="text-slate-400 text-[6px] uppercase tracking-wider font-bold">Laser Sessions</div>
                </div>
              </div>
            </motion.div>

            {/* Doctor Avatar Card at bottom */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white/85 backdrop-blur-md border border-white px-4 py-2.5 rounded-2xl shadow-md flex items-center gap-3 self-center lg:self-start"
            >
              <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-sm shadow-slate-100">
                <img
                  src="/images/avatar_doctor.png"
                  alt="Clinical Director"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="text-slate-900 font-black text-xs">@Dr_Ankit</div>
                <div className="text-slate-400 text-[8px] font-bold leading-none">Clinic Director</div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* 3 Interactive Services Cards at the bottom */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-6xl mx-auto w-full"
        >
          {/* Card 1: Dental Care */}
          <div className="bg-white/75 backdrop-blur-md border border-white p-5 rounded-3xl shadow-sm shadow-slate-100 flex items-center justify-between hover:-translate-y-1 hover:shadow-md transition-all duration-300 group">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 flex items-center justify-center bg-sky-50 rounded-2xl overflow-hidden">
                <img src="/images/tooth_3d.png" alt="Dental Care" className="w-14 h-14 object-contain" />
              </div>
              <div>
                <h4 className="text-slate-900 font-bold text-sm leading-tight">Dental Implants & Care</h4>
                <p className="text-slate-400 text-xs mt-0.5">Smile design & restorations</p>
              </div>
            </div>
            <Link href="/services/dental">
              <button className="w-8 h-8 rounded-full bg-[#00df89] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </button>
            </Link>
          </div>

          {/* Card 2: Skin Rejuvenation */}
          <div className="bg-white/75 backdrop-blur-md border border-white p-5 rounded-3xl shadow-sm shadow-slate-100 flex items-center justify-between hover:-translate-y-1 hover:shadow-md transition-all duration-300 group">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 flex items-center justify-center bg-emerald-50/50 rounded-2xl overflow-hidden">
                <img src="/images/skin_3d.png" alt="Skin Care" className="w-14 h-14 object-contain" />
              </div>
              <div>
                <h4 className="text-slate-900 font-bold text-sm leading-tight">Skin Rejuvenation Care</h4>
                <p className="text-slate-400 text-xs mt-0.5">Dermatology & aesthetics</p>
              </div>
            </div>
            <Link href="/services/skin">
              <button className="w-8 h-8 rounded-full bg-[#00df89] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </button>
            </Link>
          </div>

          {/* Card 3: Hair Restoration (Dark Accent Card for Contrast) */}
          <div className="bg-gradient-to-br from-[#0f172a] to-[#09121f] p-5 rounded-3xl shadow-md flex items-center justify-between hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group border border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 flex items-center justify-center bg-white/5 rounded-2xl overflow-hidden">
                <img src="/images/hair_3d.png" alt="Hair PRP" className="w-14 h-14 object-contain" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm leading-tight">Hair PRP & Restoration</h4>
                <p className="text-slate-400 text-xs mt-0.5">Follicle care & transplants</p>
              </div>
            </div>
            <Link href="/services/hair">
              <button className="w-8 h-8 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-sm group-hover:scale-105 transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </button>
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
