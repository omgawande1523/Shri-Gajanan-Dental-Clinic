"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "10 Signs You Need a Root Canal (And What to Expect)",
    excerpt: "Pain, sensitivity, and swelling are common signs of tooth infection. Learn when root canal treatment is necessary and how modern techniques make it painless.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffb2e7f4d8b?w=600&q=80",
    category: "Dental",
    author: "Dr. Ankit Chichghare",
    date: "2026-06-15",
    readTime: "5 min read",
    slug: "signs-you-need-root-canal",
  },
  {
    id: 2,
    title: "PRP Hair Treatment: Everything You Need to Know in 2026",
    excerpt: "Platelet-Rich Plasma therapy has revolutionized hair loss treatment. Discover how PRP works, who it's suitable for, and what results to expect.",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&q=80",
    category: "Hair",
    author: "Dr. Rajnandini Lohakare",
    date: "2026-06-08",
    readTime: "7 min read",
    slug: "prp-hair-treatment-guide",
  },
  {
    id: 3,
    title: "Chemical Peels for Acne Scars: Types, Benefits & Recovery",
    excerpt: "Chemical peels can dramatically improve acne scars. Learn about different peel types, how to choose the right one for your skin, and what recovery looks like.",
    image: "https://images.unsplash.com/photo-1598524374912-7b5a5a8d9f06?w=600&q=80",
    category: "Skin",
    author: "Dr. Rajnandini Lohakare",
    date: "2026-05-28",
    readTime: "6 min read",
    slug: "chemical-peels-acne-scars",
  },
  {
    id: 4,
    title: "Smile Design: How to Get Your Dream Smile in Nagpur",
    excerpt: "A smile makeover can transform your appearance and confidence. Learn about the smile design process, procedures involved, and real patient outcomes.",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&q=80",
    category: "Dental",
    author: "Dr. Ankit Chichghare",
    date: "2026-05-15",
    readTime: "8 min read",
    slug: "smile-design-nagpur",
  },
  {
    id: 5,
    title: "Laser Hair Removal vs Waxing: Which is Better Long-Term?",
    excerpt: "A detailed comparison of laser hair removal and waxing for permanent hair reduction. Find out which option offers better value and results.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
    category: "Laser",
    author: "Dr. Rajnandini Lohakare",
    date: "2026-05-02",
    readTime: "5 min read",
    slug: "laser-vs-waxing",
  },
  {
    id: 6,
    title: "Why Dental Implants Are Better Than Dentures in 2026",
    excerpt: "Modern dental implants offer superior stability, aesthetics, and longevity compared to traditional dentures. Here's an in-depth comparison.",
    image: "https://images.unsplash.com/photo-1629909615184-74f495363b67?w=600&q=80",
    category: "Dental",
    author: "Dr. Ankit Chichghare",
    date: "2026-04-20",
    readTime: "6 min read",
    slug: "dental-implants-vs-dentures",
  },
];

const categoryColors: Record<string, string> = {
  Dental: "bg-sky-50 text-sky-650 border-sky-100",
  Hair: "bg-amber-50 text-amber-650 border-amber-100",
  Skin: "bg-rose-50 text-rose-650 border-rose-100",
  Laser: "bg-emerald-50 text-emerald-650 border-emerald-100",
};

export default function BlogContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-br from-white via-sky-50/30 to-white overflow-hidden border-b border-slate-100">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block text-[#00df89] text-xs font-bold tracking-[0.2em] uppercase mb-4">Health Insights</span>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4">
              Expert <span className="text-[#00df89]">Health Blog</span>
            </h1>
            <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto font-medium">
              Evidence-based insights on dental care, skin health, hair restoration, and cosmetic treatments from our specialists.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Post */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-white/70 border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-[16/10] lg:aspect-auto overflow-hidden">
                <img src={blogPosts[0].image} alt={blogPosts[0].title} className="w-full h-full object-cover" />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full border w-fit mb-4 ${categoryColors[blogPosts[0].category]}`}>
                  <Tag size={10} />
                  {blogPosts[0].category}
                </span>
                <h2 className="text-slate-900 text-xl sm:text-2xl font-black mb-3 leading-tight">
                  {blogPosts[0].title}
                </h2>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-5 font-medium">{blogPosts[0].excerpt}</p>
                <div className="flex items-center gap-4 text-[10px] text-slate-400 font-bold mb-5 uppercase tracking-wide">
                  <span className="flex items-center gap-1"><Calendar size={11} />{new Date(blogPosts[0].date).toLocaleDateString("en-IN", { month: "long", day: "numeric" })}</span>
                  <span className="flex items-center gap-1"><Clock size={11} />{blogPosts[0].readTime}</span>
                </div>
                <Link href={`/blog/${blogPosts[0].slug}`} className="inline-flex items-center gap-1.5 text-[#00df89] font-bold text-xs sm:text-sm hover:gap-2 transition-all">
                  Read Article <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {blogPosts.slice(1).map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/blog/${post.slug}`} className="group block h-full">
                  <div className="bg-white/70 border border-slate-100 hover:border-[#00df89]/30 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                    <div className="aspect-[16/10] overflow-hidden bg-slate-50">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full border mb-3 w-fit ${categoryColors[post.category]}`}>
                        <Tag size={10} />
                        {post.category}
                      </span>
                      <h3 className="text-slate-800 font-bold text-sm leading-tight mb-2 group-hover:text-[#00df89] transition-colors">{post.title}</h3>
                      <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-2 font-medium">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider pt-3 border-t border-slate-100 mt-auto">
                        <span>{post.author}</span>
                        <span className="flex items-center gap-1"><Clock size={10} />{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
