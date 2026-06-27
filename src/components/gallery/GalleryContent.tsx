"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

const categories = ["All", "Dental", "Skin", "Hair", "Laser"];

const galleryImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&q=80", category: "Dental", label: "Smile Design - Before & After", type: "after" },
  { id: 2, src: "https://images.unsplash.com/photo-1588776814546-1ffb2e7f4d8b?w=600&q=80", category: "Dental", label: "Root Canal Treatment", type: "treatment" },
  { id: 3, src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?w=600&q=80", category: "Dental", label: "Dental Implant", type: "treatment" },
  { id: 4, src: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80", category: "Dental", label: "Cosmetic Dentistry", type: "after" },
  { id: 5, src: "https://images.unsplash.com/photo-1598524374912-7b5a5a8d9f06?w=600&q=80", category: "Skin", label: "Skin Rejuvenation", type: "after" },
  { id: 6, src: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80", category: "Skin", label: "Acne Scar Treatment", type: "after" },
  { id: 7, src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80", category: "Skin", label: "Chemical Peel", type: "treatment" },
  { id: 8, src: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80", category: "Skin", label: "PRP Face Treatment", type: "treatment" },
  { id: 9, src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80", category: "Hair", label: "Hair PRP Results", type: "after" },
  { id: 10, src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&q=80", category: "Hair", label: "Hair Transplant", type: "treatment" },
  { id: 11, src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&q=80", category: "Hair", label: "Hair Restoration", type: "after" },
  { id: 12, src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80", category: "Laser", label: "Laser Hair Removal", type: "treatment" },
  { id: 13, src: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=80", category: "Dental", label: "Clinic Interior", type: "clinic" },
  { id: 14, src: "https://images.unsplash.com/photo-1631217872822-6b8cf0dd23dc?w=600&q=80", category: "Dental", label: "Treatment Room", type: "clinic" },
  { id: 15, src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80", category: "Skin", label: "Skin Consultation", type: "treatment" },
  { id: 16, src: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=600&q=80", category: "Hair", label: "Mesotherapy", type: "treatment" },
];

export default function GalleryContent() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filtered = activeCategory === "All"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-br from-white via-sky-50/30 to-white overflow-hidden border-b border-slate-100">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-4">Our Work</span>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4">
              Real <span className="text-[#00df89]">Transformations</span>
            </h1>
            <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto font-medium">
              Witness the results our specialists have achieved for patients across Nagpur. Every result is a testament to our commitment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-250 ${
                  activeCategory === cat
                    ? "bg-[#00df89] text-white shadow-sm shadow-[#00df89]/20"
                    : "bg-white border border-slate-200 text-slate-500 hover:border-slate-350 hover:text-slate-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence>
              {filtered.map((img) => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative rounded-2xl overflow-hidden aspect-square cursor-pointer shadow-sm border border-slate-100/50"
                  onClick={() => setLightboxImage(img.src)}
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white text-xs font-bold leading-normal">{img.label}</p>
                    <span className="text-[#00df89] text-[10px] font-black uppercase tracking-wider">{img.category}</span>
                  </div>
                  <div className="absolute top-3 right-3 w-8 h-8 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn size={14} className="text-white" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-3xl max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={lightboxImage} alt="Gallery" className="rounded-2xl max-h-[80vh] object-contain shadow-2xl" />
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute -top-3 -right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-50 shadow-md border border-slate-100"
              >
                <X size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
