"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Award, GraduationCap, Stethoscope, Calendar, CheckCircle } from "lucide-react";
import { DOCTORS } from "@/lib/constants";
import { Button } from "@/components/ui/button";

const skills = {
  "doctor-1": ["Root Canal Treatment", "Dental Implants", "Smile Design", "Cosmetic Dentistry", "Gum Surgery", "Orthodontics"],
  "doctor-2": ["Dental Surgery", "Skin Treatments", "Hair PRP", "Patient Management", "Healthcare Administration", "Cosmetic Procedures"],
};

export default function DoctorsContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-br from-white via-sky-50/30 to-white overflow-hidden border-b border-slate-100">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-100/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-4">Our Team</span>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4">
              Meet Our Expert <span className="text-[#00df89]">Specialists</span>
            </h1>
            <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto">
              Highly qualified, experienced, and compassionate doctors dedicated to transforming your health and confidence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Doctors */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {DOCTORS.map((doctor, i) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
                  {/* Image */}
                  <div className={`relative ${i % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-sm mx-auto shadow-md border border-slate-100">
                      <Image src={doctor.photo} alt={doctor.name} fill className="object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                      {/* Credentials badge (Light Glass) */}
                      <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-sm border border-white">
                        <div className="text-[#00df89] font-bold text-sm mb-1">{doctor.qualification}</div>
                        <div className="text-slate-800 text-xs font-semibold">Reg. No: {doctor.registrationNo}</div>
                      </div>
                    </div>
                    {/* Decorative element */}
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#00df89]/5 rounded-full blur-2xl" />
                  </div>

                  {/* Info */}
                  <div className={i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                    <span className="inline-block text-[#00df89] text-xs font-bold tracking-widest uppercase mb-3">
                      {i === 0 ? "Lead Dental Surgeon" : "Dental Surgeon & Administrator"}
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-2">
                      {doctor.name}
                    </h2>
                    <p className="text-[#00df89] text-sm font-bold mb-1">{doctor.specialization}</p>
                    <p className="text-slate-500 text-sm sm:text-base mb-6 leading-relaxed font-medium">{doctor.bio}</p>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="bg-white/70 border border-slate-100 rounded-2xl p-4 text-center shadow-sm">
                        <GraduationCap size={20} className="text-[#00df89] mx-auto mb-2" />
                        <div className="text-slate-800 text-xs font-bold">{doctor.qualification.split(",")[0]}</div>
                        <div className="text-slate-400 text-[10px] font-semibold mt-0.5">Qualification</div>
                      </div>
                      <div className="bg-white/70 border border-slate-100 rounded-2xl p-4 text-center shadow-sm">
                        <Stethoscope size={20} className="text-[#00df89] mx-auto mb-2" />
                        <div className="text-slate-800 text-xs font-bold">{doctor.experience}+ Yrs</div>
                        <div className="text-slate-400 text-[10px] font-semibold mt-0.5">Experience</div>
                      </div>
                      <div className="bg-white/70 border border-slate-100 rounded-2xl p-4 text-center shadow-sm">
                        <Award size={20} className="text-[#00df89] mx-auto mb-2" />
                        <div className="text-slate-800 text-xs font-bold">{doctor.registrationNo}</div>
                        <div className="text-slate-400 text-[10px] font-semibold mt-0.5">Reg. No.</div>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="mb-8">
                      <h4 className="text-slate-400 text-xs font-bold tracking-widest uppercase mb-3">Expertise</h4>
                      <div className="flex flex-wrap gap-2">
                        {(skills[doctor.id as keyof typeof skills] || []).map((skill) => (
                          <span key={skill} className="flex items-center gap-1.5 bg-[#00df89]/5 border border-[#00df89]/10 text-[#00df89] text-xs px-3.5 py-1.5 rounded-full font-semibold">
                            <CheckCircle size={11} />
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link href="/appointment">
                      <Button className="gap-2 bg-[#09121f] text-white hover:bg-[#1e293b] rounded-full">
                        <Calendar size={16} />
                        Book Appointment with {doctor.name.split(" ")[0]} {doctor.name.split(" ")[1]}
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
