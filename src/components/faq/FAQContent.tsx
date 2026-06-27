"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import Link from "next/link";

const faqs = [
  { category: "General", q: "Where is Shri Gajanan Multispeciality Clinic located?", a: "We have two branches in Nagpur: Branch 1 at Plot No. 3, Parthi Layout, Tajeshwar Nagar, Hudkeshwar Naka; Branch 2 at 4/A, Dyaneshwar Nagar, Manewada Road, opposite Vairagade Hospital." },
  { category: "General", q: "What are the clinic timings?", a: "We are open Monday to Saturday from 10:00 AM to 9:00 PM, and on Sundays from 10:00 AM to 2:00 PM." },
  { category: "General", q: "How do I book an appointment?", a: "You can book online through our website's appointment page, call us at +91 86239 50983, or WhatsApp us for quick assistance." },
  { category: "Dental", q: "Is root canal treatment painful?", a: "With modern anesthesia and our latest digital techniques, root canal treatment is virtually painless. Most patients experience minimal to no discomfort during the procedure." },
  { category: "Dental", q: "How long do dental implants last?", a: "With proper care, dental implants can last a lifetime. The crown on the implant may need replacement after 10-15 years due to normal wear." },
  { category: "Dental", q: "What is Smile Design?", a: "Smile Design is a comprehensive aesthetic dental treatment combining procedures like veneers, crowns, whitening, and orthodontics to create your ideal smile using digital planning." },
  { category: "Dental", q: "How often should I get my teeth cleaned?", a: "Professional cleaning (scaling and polishing) is recommended every 6 months for most adults. Those with gum disease may need more frequent cleanings." },
  { category: "Skin", q: "How many sessions are needed for acne scar treatment?", a: "Most patients see significant improvement in 3-6 sessions. The exact number depends on scar type, severity, and individual response to treatment." },
  { category: "Skin", q: "Is PRP treatment safe?", a: "Yes, PRP (Platelet-Rich Plasma) is extremely safe as it uses your own blood's growth factors. Side effects are minimal and temporary." },
  { category: "Skin", q: "How long does skin whitening last?", a: "Results typically last 6-12 months with proper sun protection and skincare. Maintenance sessions help prolong the effects." },
  { category: "Hair", q: "How effective is Hair PRP?", a: "Hair PRP therapy shows 70-80% improvement in hair density in most patients after 4-6 sessions spaced 4-6 weeks apart." },
  { category: "Hair", q: "What is the success rate of hair transplant?", a: "Our hair transplant procedures have a 90-95% success rate for graft survival. New hair growth is visible from 3-4 months and full results at 12 months." },
  { category: "Laser", q: "How many laser hair removal sessions are needed?", a: "Typically 6-8 sessions spaced 4-6 weeks apart for optimal permanent hair reduction. Maintenance sessions may be needed annually." },
  { category: "Laser", q: "Is laser hair removal painful?", a: "Most patients describe it as a mild snapping sensation. We use cooling technology to minimize discomfort, making sessions very comfortable." },
  { category: "Appointment", q: "Can I reschedule my appointment?", a: "Yes, you can reschedule by calling us at least 2 hours before your appointment or through your patient portal. We understand that schedules change." },
  { category: "Appointment", q: "Do I need a referral to visit the clinic?", a: "No, you don't need a referral. Simply book an appointment directly through our website, phone, or WhatsApp." },
];

const categories = ["All", "General", "Dental", "Skin", "Hair", "Laser", "Appointment"];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04 }}
      className="border border-slate-100 hover:border-[#00df89]/30 rounded-2xl overflow-hidden transition-all duration-200 shadow-sm"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 bg-white hover:bg-slate-50 text-left transition-colors"
      >
        <span className="text-slate-800 font-bold text-sm leading-relaxed">{faq.q}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 text-[#00df89]"
        >
          <ChevronDown size={18} />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-5 py-4 bg-slate-50/50 border-t border-slate-100">
              <p className="text-slate-500 text-sm leading-relaxed font-medium">{faq.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQContent() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = faqs.filter((faq) => {
    const matchesCat = activeCategory === "All" || faq.category === activeCategory;
    const matchesSearch = faq.q.toLowerCase().includes(search.toLowerCase()) || faq.a.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-br from-white via-sky-50/30 to-white overflow-hidden border-b border-slate-100">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-4">Help Center</span>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4">
              Frequently Asked <span className="text-[#00df89]">Questions</span>
            </h1>
            <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto mb-8 font-medium">
              Find answers to common questions about our treatments, booking, and clinic.
            </p>
            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search questions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#00df89]/50 text-xs sm:text-sm shadow-sm"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? "bg-[#00df89] text-white shadow-sm shadow-[#00df89]/20"
                    : "bg-white border border-slate-200 text-slate-500 hover:border-slate-350 hover:text-slate-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filtered.length > 0 ? (
              filtered.map((faq, i) => <FAQItem key={i} faq={faq} index={i} />)
            ) : (
              <div className="text-center py-12 text-slate-400">
                <p className="text-base font-bold mb-2">No results found</p>
                <p className="text-xs">Try a different search term or category</p>
              </div>
            )}
          </div>

          {/* Still have questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center bg-white/70 backdrop-blur-sm border border-slate-100 rounded-3xl p-8 shadow-sm"
          >
            <h3 className="text-slate-900 font-bold text-lg sm:text-xl mb-2">Still have questions?</h3>
            <p className="text-slate-400 mb-6 text-xs sm:text-sm font-semibold">Our team is always happy to help you with any queries.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-[#09121f] text-white font-bold px-6 py-2.5 rounded-full text-xs hover:bg-[#1e293b] transition-colors shadow-sm">
                Contact Us
              </Link>
              <a href="tel:+918623950983" className="inline-flex items-center gap-2 border border-slate-200 text-slate-700 font-bold px-6 py-2.5 rounded-full text-xs hover:bg-slate-50 transition-colors shadow-sm">
                Call +91 86239 50983
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
