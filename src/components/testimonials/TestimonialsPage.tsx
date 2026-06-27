"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const testimonials = [
  { id: 1, name: "Priya Sharma", location: "Wardha Road, Nagpur", service: "Smile Design", rating: 5, review: "Dr. Ankit completely transformed my smile! I was always self-conscious about my teeth, but after the smile design procedure, I can't stop smiling. The clinic is extremely hygienic and the staff is very professional. It's worth every rupee!", image: "https://images.unsplash.com/photo-1494790108755-2616b612b9e5?w=100&h=100&fit=crop&crop=face" },
  { id: 2, name: "Rahul Deshmukh", location: "Sitabuldi, Nagpur", service: "Hair Transplant", rating: 5, review: "I had significant hair loss and was very hesitant about hair transplant. Dr. Rajnandini explained everything patiently. The results after 6 months are incredible — my confidence is completely restored. Highly recommend!", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face" },
  { id: 3, name: "Sunita Patel", location: "Dharampeth, Nagpur", service: "Acne Scar Treatment", rating: 5, review: "The skin treatment here is outstanding. My acne scars have reduced by 80% after just 4 sessions. The doctors genuinely care about your skin health and the results are visible and lasting. Absolutely love this clinic!", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face" },
  { id: 4, name: "Amit Wankhede", location: "Manewada, Nagpur", service: "Root Canal Treatment", rating: 5, review: "I was terrified of root canals, but Dr. Ankit made the entire procedure completely painless. The advanced equipment they use is top-notch. This is truly the best dental clinic in Nagpur — can't recommend enough!", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" },
  { id: 5, name: "Kavya Nair", location: "Pratap Nagar, Nagpur", service: "Laser Hair Removal", rating: 5, review: "The laser hair removal sessions were very comfortable and effective. The staff is incredibly professional and the results after the full treatment course are amazing. Worth every penny!", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&crop=face" },
  { id: 6, name: "Vikram Singh", location: "Sadar, Nagpur", service: "Hair PRP", rating: 5, review: "Got my Hair PRP done here. Amazing results in just 3 months. My hair thickness and density has increased significantly. Staff is very professional and caring throughout the treatment process.", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face" },
  { id: 7, name: "Pallavi Deshpande", location: "Laxmi Nagar, Nagpur", service: "Hyperpigmentation Treatment", rating: 5, review: "Excellent skin treatment. My hyperpigmentation has reduced significantly. The doctors are very knowledgeable and the results are visible from the first few sessions itself. Five stars!", image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face" },
  { id: 8, name: "Nikhil Joshi", location: "Hingna Road, Nagpur", service: "Dental Implant", rating: 5, review: "World-class infrastructure. Had my dental implant done here and the result is perfect — feels exactly like a natural tooth. The entire process was smooth and Dr. Ankit's expertise is exceptional!", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" },
];

export default function TestimonialsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-br from-white via-sky-50/30 to-white overflow-hidden border-b border-slate-100">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-4">Patient Reviews</span>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4">
              Stories of <span className="text-[#00df89]">Transformation</span>
            </h1>
            <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto font-medium">
              Real experiences from real patients who found their confidence at Shri Gajanan Multispeciality Clinic.
            </p>
            <div className="flex items-center justify-center gap-3 mt-6">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map((s) => <Star key={s} size={20} className="text-[#00df89] fill-[#00df89]" />)}
              </div>
              <span className="text-slate-800 font-bold text-xl">5.0</span>
              <span className="text-slate-400 text-sm font-semibold">· 100+ Google Reviews</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white/70 border border-slate-100 hover:border-[#00df89]/30 rounded-3xl p-6 relative transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md"
              >
                <Quote size={40} className="absolute top-5 right-5 text-[#00df89]/5 rotate-180" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 ring-2 ring-[#00df89]/20">
                    <Image src={t.image} alt={t.name} width={48} height={48} className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-slate-900 font-bold text-sm truncate">{t.name}</div>
                    <div className="text-slate-400 text-xs font-semibold">{t.location}</div>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-2">
                  {[1,2,3,4,5].map((s) => <Star key={s} size={12} className="text-[#00df89] fill-[#00df89]" />)}
                </div>
                <span className="inline-block text-xs font-bold text-[#00df89] bg-[#00df89]/5 border border-[#00df89]/10 px-2.5 py-0.5 rounded-full mb-3">{t.service}</span>
                <p className="text-slate-500 text-xs leading-relaxed line-clamp-4 font-medium">&ldquo;{t.review}&rdquo;</p>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100">
                  <div className="w-4 h-4 bg-white border border-slate-50 rounded-full flex items-center justify-center shadow-sm">
                    <span className="text-[10px] font-black text-[#4285f4]">G</span>
                  </div>
                  <span className="text-slate-450 text-[10px] uppercase font-bold tracking-wider">Verified Google Review</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-50 border-t border-slate-100 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h3 className="text-slate-900 text-2xl font-black mb-3">Ready to Write Your Own Story?</h3>
          <p className="text-slate-500 mb-6 text-sm sm:text-base leading-relaxed">Join 1000+ satisfied patients who transformed their smile, skin, and confidence.</p>
          <Link href="/appointment">
            <Button className="bg-[#09121f] text-white hover:bg-[#1e293b] rounded-full">Book Your Consultation</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
