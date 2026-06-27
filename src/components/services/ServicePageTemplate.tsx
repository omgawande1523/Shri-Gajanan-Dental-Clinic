"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import ServiceIcon from "@/components/shared/ServiceIcon";

interface Service {
  name: string;
  icon: string;
  description: string;
}

interface ServicePageProps {
  category: string;
  tagline: string;
  description: string;
  heroImage: string;
  services: Service[];
  benefits: string[];
  faqItems: { q: string; a: string }[];
  color: string;
}

export default function ServicePageTemplate({
  category,
  tagline,
  description,
  heroImage,
  services,
  benefits,
  faqItems,
}: ServicePageProps) {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt={category} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-4">
              {category} Services
            </span>
            <h1 className="text-4xl sm:text-6xl font-black text-slate-900 mb-4">
              {tagline}
            </h1>
            <p className="text-slate-550 text-sm sm:text-base max-w-xl leading-relaxed mb-8 font-medium">{description}</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/appointment">
                <Button size="lg" className="gap-2 bg-[#09121f] text-white hover:bg-[#1e293b] rounded-full">
                  <Calendar size={18} />
                  Book Consultation
                </Button>
              </Link>
              <a href="tel:+918623950983">
                <Button size="lg" variant="outline" className="gap-2 border-slate-200 text-slate-700 bg-white hover:bg-slate-50 rounded-full shadow-sm">
                  <Phone size={18} />
                  Call Now
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl font-black text-slate-900 mb-3">
              Our {category} <span className="text-[#00df89]">Services</span>
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">Comprehensive {category.toLowerCase()} treatments using the latest technology by expert specialists.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {services.map((service, i) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group bg-white/70 border border-slate-100/85 hover:border-[#00df89]/30 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer flex flex-col"
              >
                <div className="text-[#00df89] mb-3">
                  <ServiceIcon icon={service.icon} size={28} />
                </div>
                <h3 className="text-slate-800 text-sm font-bold mb-2 group-hover:text-[#00df89] transition-colors">{service.name}</h3>
                <p className="text-slate-400 text-xs leading-relaxed font-medium">{service.description}</p>
                <div className="mt-auto pt-3 flex items-center gap-1 text-[#00df89] text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <ArrowRight size={11} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl font-black text-slate-900 mb-6">
                Why Choose Our<br /><span className="text-[#00df89]">{category} Treatments?</span>
              </h2>
              <div className="space-y-3">
                {benefits.map((benefit, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-3">
                    <CheckCircle size={18} className="text-[#00df89] flex-shrink-0 mt-0.5" />
                    <span className="text-slate-500 text-sm leading-relaxed font-medium">{benefit}</span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/appointment">
                  <Button className="gap-2 bg-[#09121f] text-white hover:bg-[#1e293b] rounded-full">Book Free Consultation <ArrowRight size={14} /></Button>
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-4">
              {faqItems.slice(0, 3).map((faq, i) => (
                <div key={i} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h4 className="text-slate-800 font-bold text-sm mb-2">{faq.q}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed font-medium">{faq.a}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-white via-sky-50/40 to-white border-b border-slate-100 text-center">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-4">
            Ready for Your {category} Transformation?
          </h2>
          <p className="text-slate-500 mb-8 text-sm sm:text-base leading-relaxed">Book a consultation with our {category.toLowerCase()} specialists today.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/appointment" className="inline-flex items-center gap-2 bg-[#09121f] text-white font-bold px-8 py-3.5 rounded-full hover:bg-[#1e293b] transition-colors shadow-sm">
              Book Now <ArrowRight size={16} />
            </Link>
            <a href="tel:+918623950983" className="inline-flex items-center gap-2 border border-slate-200 bg-white text-slate-700 font-bold px-8 py-3.5 rounded-full hover:bg-slate-50 transition-colors shadow-sm">
              <Phone size={16} /> +91 86239 50983
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
