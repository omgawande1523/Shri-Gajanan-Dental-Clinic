"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Ananya Kulkarni", rating: 5, text: "Best dental clinic in Nagpur! Dr. Ankit is very skilled and gentle. No pain at all during root canal.", time: "2 weeks ago" },
  { name: "Vikram Singh", rating: 5, text: "Got my hair PRP done here. Amazing results in just 3 months. Staff is very professional and caring.", time: "1 month ago" },
  { name: "Pallavi Deshpande", rating: 5, text: "Excellent skin treatment. My pigmentation has reduced significantly. The doctors are very knowledgeable.", time: "1 month ago" },
  { name: "Nikhil Joshi", rating: 5, text: "World-class infrastructure. Had my dental implant done here and the result is perfect. Highly recommend!", time: "2 months ago" },
  { name: "Meera Thakur", rating: 5, text: "Dr. Rajnandini is amazing. She explained everything about laser treatment in detail. Very satisfied with results.", time: "3 months ago" },
  { name: "Rohan Bhatt", rating: 5, text: "Wonderful experience. The clinic is extremely clean and the staff is very courteous. Best in Nagpur!", time: "3 months ago" },
];

export default function GoogleReviewsSlider() {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Google Reviews
          </span>
          <h2
            className="heading-section text-slate-900 mb-4"
          >
            Loved By Patients
            <span className="block text-[#00df89] mt-1">Across Nagpur</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-6 h-6 bg-white border border-slate-100 rounded-full flex items-center justify-center shadow-sm">
              <span className="text-xs font-black text-[#4285f4]">G</span>
            </div>
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map((s) => (
                <Star key={s} size={16} className="text-[#00df89] fill-[#00df89]" />
              ))}
            </div>
            <span className="text-slate-900 font-bold text-sm">5.0</span>
            <span className="text-slate-400 text-sm">· 100+ Google Reviews</span>
          </div>
        </motion.div>

        {/* Auto-scrolling reviews */}
        <div className="relative">
          <div className="overflow-hidden">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="flex gap-4"
            >
              {[...reviews, ...reviews].map((review, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-72 bg-white/70 backdrop-blur-sm border border-slate-100 hover:border-[#00df89]/30 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-[#00df89]/10 flex items-center justify-center text-xs font-bold text-[#00df89]">
                      {review.name[0]}
                    </div>
                    <div>
                      <div className="text-slate-800 text-xs font-bold">{review.name}</div>
                      <div className="text-slate-400 text-[10px] font-semibold">{review.time}</div>
                    </div>
                    <div className="ml-auto w-5 h-5 bg-white border border-slate-50 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-black text-[#4285f4]">G</span>
                    </div>
                  </div>
                  <div className="flex gap-0.5 mb-2">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} size={11} className="text-[#00df89] fill-[#00df89]" />
                    ))}
                  </div>
                  <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 font-medium">{review.text}</p>
                </div>
              ))}
            </motion.div>
          </div>
          {/* Fade edges */}
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
