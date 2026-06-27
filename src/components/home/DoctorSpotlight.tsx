"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Award, GraduationCap, Stethoscope } from "lucide-react";
import { DOCTORS } from "@/lib/constants";

export default function DoctorSpotlight() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[30%] left-[-10%] w-72 h-72 bg-sky-50/50 rounded-full blur-3xl" />
        <div className="absolute bottom-[20%] right-[-10%] w-80 h-80 bg-emerald-50/20 rounded-full blur-3xl" />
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
            Meet Our Specialists
          </span>
          <h2
            className="heading-section text-slate-900 mb-4"
          >
            Expert Doctors Dedicated
            <span className="block text-[#00df89] mt-1">To Your Well-being</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm sm:text-base">
            Our experienced specialists combine clinical expertise with compassionate care to deliver exceptional results.
          </p>
        </motion.div>

        {/* Specialists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {DOCTORS.map((doctor, i) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <div className="group relative bg-white/70 backdrop-blur-md rounded-3xl overflow-hidden border border-slate-100 hover:border-[#00df89]/30 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-500">
                {/* Accent highlights */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00df89]/3 rounded-full blur-2xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-sky-100/20 rounded-full blur-2xl" />

                <div className="relative p-8">
                  {/* Doctor Image and Name */}
                  <div className="flex items-start gap-5 mb-6">
                    <div className="relative flex-shrink-0">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden ring-2 ring-[#00df89]/20 group-hover:ring-[#00df89]/40 transition-all duration-300">
                        <Image
                          src={doctor.photo}
                          alt={doctor.name}
                          width={80}
                          height={80}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3
                        className="text-slate-900 font-bold text-lg leading-tight mb-1"
                      >
                        {doctor.name}
                      </h3>
                      <p className="text-[#00df89] text-xs font-bold mb-0.5">{doctor.specialization}</p>
                      <p className="text-slate-400 text-[10px] font-semibold">{doctor.qualification}</p>
                    </div>
                  </div>

                  {/* Info Chips */}
                  <div className="grid grid-cols-3 gap-3 mb-5">
                    <div className="bg-[#00df89]/5 border border-[#00df89]/10 rounded-xl p-3 text-center">
                      <GraduationCap size={16} className="text-[#00df89] mx-auto mb-1" />
                      <div className="text-slate-800 text-xs font-bold">{doctor.qualification.split(",")[0]}</div>
                    </div>
                    <div className="bg-[#00df89]/5 border border-[#00df89]/10 rounded-xl p-3 text-center">
                      <Stethoscope size={16} className="text-[#00df89] mx-auto mb-1" />
                      <div className="text-slate-800 text-xs font-bold">{doctor.experience}+ Yrs</div>
                    </div>
                    <div className="bg-[#00df89]/5 border border-[#00df89]/10 rounded-xl p-3 text-center">
                      <Award size={16} className="text-[#00df89] mx-auto mb-1" />
                      <div className="text-slate-800 text-xs font-bold">Reg.</div>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">{doctor.bio}</p>

                  {/* Footer Stats / Link */}
                  <div className="flex items-center justify-between border-t border-slate-50 pt-4">
                    <div className="text-[10px] text-slate-400 font-semibold">
                      Reg. No:{" "}
                      <span className="text-[#00df89] font-bold">{doctor.registrationNo}</span>
                    </div>
                    <Link
                      href="/doctors"
                      className="flex items-center gap-1.5 text-[#00df89] text-xs font-bold hover:gap-2.5 transition-all duration-200"
                    >
                      View Profile <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/appointment">
            <button className="inline-flex items-center gap-2 bg-[#09121f] text-white font-bold px-8 py-3.5 rounded-full shadow-sm hover:bg-[#1e293b] transition-all duration-300">
              Book Appointment With Our Doctors
              <ArrowRight size={16} />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
