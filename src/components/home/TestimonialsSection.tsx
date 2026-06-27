"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Nagpur",
    service: "Smile Design",
    rating: 5,
    review: "Dr. Ankit completely transformed my smile! I was always self-conscious about my teeth, but after the smile design procedure, I can't stop smiling. The clinic is extremely hygienic and the staff is very professional. Highly recommended!",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b9e5?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 2,
    name: "Rahul Deshmukh",
    location: "Nagpur",
    service: "Hair Transplant",
    rating: 5,
    review: "I had significant hair loss for years and was very hesitant about hair transplant. Dr. Rajnandini explained everything patiently and the results after 6 months are incredible. My confidence is back completely!",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 3,
    name: "Sunita Patel",
    location: "Nagpur",
    service: "Acne Scar Treatment",
    rating: 5,
    review: "The skin treatment at Shri Gajanan Clinic is outstanding. My acne scars have reduced by 80% after just 4 sessions. The doctors here genuinely care about your skin health and the results speak for themselves.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 4,
    name: "Amit Wankhede",
    location: "Nagpur",
    service: "Root Canal Treatment",
    rating: 5,
    review: "I was terrified of root canals, but Dr. Ankit made the entire procedure completely painless. The advanced equipment they use is top-notch. This is truly the best dental clinic in Nagpur!",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 5,
    name: "Kavya Nair",
    location: "Nagpur",
    service: "Laser Hair Removal",
    rating: 5,
    review: "The laser hair removal sessions were very comfortable and effective. The staff is incredibly professional and the results after the full treatment course are amazing. Worth every penny!",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&crop=face",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={14}
          className={s <= rating ? "text-[#00df89] fill-[#00df89]" : "text-slate-200"}
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-80 h-80 bg-sky-50 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-50/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Patient Stories
          </span>
          <h2
            className="heading-section text-slate-900 mb-4"
          >
            What Our Patients
            <span className="block text-[#00df89] mt-1">Say About Us</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Main Testimonial Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="bg-white/80 backdrop-blur-md rounded-3xl border border-slate-100 p-8 sm:p-12 mb-8 relative shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <Quote
                size={60}
                className="absolute top-8 right-8 text-[#00df89]/5 rotate-180"
              />

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden ring-2 ring-[#00df89]/20">
                      <Image
                        src={t.image}
                        alt={t.name}
                        width={56}
                        height={56}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-bold text-base">{t.name}</h4>
                    <p className="text-slate-400 text-xs font-semibold">{t.location}</p>
                    <div className="mt-1">
                      <StarRating rating={t.rating} />
                    </div>
                  </div>
                </div>
                <div className="sm:ml-auto self-start sm:self-center mt-2 sm:mt-0">
                  <span className="bg-[#00df89]/5 border border-[#00df89]/10 text-[#00df89] text-xs font-bold px-3.5 py-1 rounded-full">
                    {t.service}
                  </span>
                </div>
              </div>

              <blockquote className="text-slate-600 text-base leading-relaxed italic relative z-10 font-medium">
                &ldquo;{t.review}&rdquo;
              </blockquote>

              {/* Google Verified Review */}
              <div className="flex items-center gap-2 mt-6 pt-6 border-t border-slate-100">
                <div className="w-5 h-5 bg-white border border-slate-100 rounded-full flex items-center justify-center shadow-sm">
                  <span className="text-[10px] font-black text-[#4285f4]">G</span>
                </div>
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Verified Google Review</span>
                <div className="ml-auto flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={11} className="text-[#00df89] fill-[#00df89]" />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-8 h-2 bg-[#00df89]"
                      : "w-2 h-2 bg-slate-200 hover:bg-[#00df89]/30"
                  }`}
                />
              ))}
            </div>
            {/* Arrows */}
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-350 transition-all duration-200 flex items-center justify-center"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full bg-[#09121f] text-white hover:bg-[#1e293b] transition-all duration-200 flex items-center justify-center"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
