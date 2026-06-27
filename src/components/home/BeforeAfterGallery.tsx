"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const galleryItems = [
  {
    id: 1,
    category: "Smile Design",
    before: "https://images.unsplash.com/photo-1588776814546-1ffb2e7f4d8b?w=400&h=300&fit=crop",
    after: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=400&h=300&fit=crop",
    label: "Complete Smile Makeover",
  },
  {
    id: 2,
    category: "Skin Treatment",
    before: "https://images.unsplash.com/photo-1615461066159-b769e49e3e0e?w=400&h=300&fit=crop",
    after: "https://images.unsplash.com/photo-1598524374912-7b5a5a8d9f06?w=400&h=300&fit=crop",
    label: "Acne Scar Reduction",
  },
  {
    id: 3,
    category: "Hair Treatment",
    before: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&h=300&fit=crop",
    after: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=300&fit=crop",
    label: "Hair Restoration",
  },
];

function BeforeAfterCard({ item }: { item: typeof galleryItems[0] }) {
  const [showAfter, setShowAfter] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative rounded-3xl overflow-hidden border border-[#D4AF37]/10 hover:border-[#D4AF37]/30 transition-all duration-500"
    >
      {/* Images */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={showAfter ? item.after : item.before}
          alt={`${showAfter ? "After" : "Before"} ${item.label}`}
          className="w-full h-full object-cover transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/80 to-transparent" />

        {/* Toggle Button */}
        <div className="absolute top-3 left-3 flex gap-2">
          <button
            onClick={() => setShowAfter(false)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
              !showAfter
                ? "bg-[#D4AF37] text-[#0a1628]"
                : "bg-black/40 text-white backdrop-blur-sm"
            }`}
          >
            Before
          </button>
          <button
            onClick={() => setShowAfter(true)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
              showAfter
                ? "bg-[#D4AF37] text-[#0a1628]"
                : "bg-black/40 text-white backdrop-blur-sm"
            }`}
          >
            After
          </button>
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 right-3 bg-[#D4AF37]/20 backdrop-blur-sm border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold px-2.5 py-1 rounded-full">
          {item.category}
        </div>

        {/* Label */}
        <div className="absolute bottom-3 left-3 right-3">
          <h4 className="text-white text-sm font-semibold">{item.label}</h4>
        </div>
      </div>
    </motion.div>
  );
}

export default function BeforeAfterGallery() {
  return (
    <section className="section-padding bg-white dark:bg-[#08111e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[#D4AF37] text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            Transformations
          </span>
          <h2
            className="heading-section text-[#0a1628] dark:text-white mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Real Results,
            <span className="block text-gold-gradient">Real People</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-base">
            Witness the transformative power of our treatments. Toggle between before and after to see the difference.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {galleryItems.map((item) => (
            <BeforeAfterCard key={item.id} item={item} />
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-[#D4AF37] font-semibold hover:gap-3 transition-all duration-200"
          >
            View Full Gallery <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
