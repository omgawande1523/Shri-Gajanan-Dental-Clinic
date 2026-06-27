"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS, CLINIC_PHONE_DISPLAY } from "@/lib/constants";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isMobileOpen) setIsMobileOpen(false);
      if (activeDropdown !== null) setActiveDropdown(null);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname, isMobileOpen, activeDropdown]);

  const isHome = pathname === "/";

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled || !isHome
            ? "bg-white/80 backdrop-blur-xl border-b border-slate-100 shadow-sm"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 py-3">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-[#00df89] flex items-center justify-center shadow-sm shadow-[#00df89]/30">
                <span className="text-white font-black text-lg leading-none">+</span>
              </div>
              <div>
                <div className="text-slate-900 font-extrabold text-base leading-tight tracking-tight group-hover:text-[#00df89] transition-colors">
                  Shri Gajanan
                </div>
                <div className="text-slate-400 text-[10px] tracking-widest uppercase font-semibold leading-none">
                  Clinic
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
              {NAV_LINKS.map((link) => (
                <div key={link.label} className="relative group">
                  {link.children ? (
                    <button
                      onClick={() =>
                        setActiveDropdown(activeDropdown === link.label ? null : link.label)
                      }
                      className={cn(
                        "flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                        "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      )}
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={cn(
                          "transition-transform duration-200",
                          activeDropdown === link.label && "rotate-180"
                        )}
                      />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className={cn(
                        "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                        pathname === link.href
                          ? "text-[#00df89] bg-[#00df89]/5"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      )}
                    >
                      {link.label}
                    </Link>
                  )}

                  {/* Dropdown */}
                  <AnimatePresence>
                    {link.children && activeDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 w-52 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden py-2"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="flex items-center px-4 py-2.5 text-sm text-slate-600 hover:text-[#00df89] hover:bg-slate-50 transition-colors duration-150"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00df89]/50 mr-3" />
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-5">
              <a
                href={`tel:${CLINIC_PHONE_DISPLAY.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-[#00df89] transition-colors duration-200 font-medium"
              >
                <Phone size={14} className="text-[#00df89]" />
                {CLINIC_PHONE_DISPLAY}
              </a>
              
              <Link href="/appointment">
                <button className="flex items-center gap-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-bold px-4.5 py-1.5 rounded-full text-xs shadow-sm transition-all group">
                  Contact Us
                  <span className="w-5.5 h-5.5 rounded-full bg-[#00df89] text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-3 h-3 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </span>
                </button>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              className="lg:hidden text-slate-800 p-2 rounded-lg hover:bg-slate-50 transition-colors"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white border-t border-slate-100 shadow-inner"
            >
              <div className="px-4 py-6 space-y-1">
                {NAV_LINKS.map((link) => (
                  <div key={link.label}>
                    {link.children ? (
                      <>
                        <button
                          onClick={() =>
                            setActiveDropdown(activeDropdown === link.label ? null : link.label)
                          }
                          className="flex items-center justify-between w-full px-4 py-3 text-slate-600 font-medium rounded-xl hover:bg-slate-50"
                        >
                          {link.label}
                          <ChevronDown
                            size={16}
                            className={cn(
                              "transition-transform duration-200",
                              activeDropdown === link.label && "rotate-180"
                            )}
                          />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === link.label && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="ml-4 mt-1 space-y-1"
                            >
                              {link.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  className="block px-4 py-2.5 text-sm text-slate-500 hover:text-[#00df89] rounded-lg hover:bg-slate-50 transition-colors"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={link.href}
                        className={cn(
                          "block px-4 py-3 text-slate-600 font-medium rounded-xl hover:bg-slate-50 hover:text-slate-900 transition-colors",
                          pathname === link.href && "text-[#00df89] bg-[#00df89]/5"
                        )}
                      >
                        {link.label}
                      </Link>
                    )}
                  </div>
                ))}

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <a
                    href={`tel:${CLINIC_PHONE_DISPLAY.replace(/\s/g, "")}`}
                    className="flex items-center gap-2 px-4 py-3 text-slate-600 rounded-xl hover:bg-slate-50 font-medium"
                  >
                    <Phone size={16} className="text-[#00df89]" />
                    {CLINIC_PHONE_DISPLAY}
                  </a>
                  
                  <Link href="/appointment" className="block px-4">
                    <button className="flex items-center justify-between w-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-bold px-5 py-2.5 rounded-full text-sm shadow-sm transition-all group">
                      Contact Us
                      <span className="w-6 h-6 rounded-full bg-[#00df89] text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                        </svg>
                      </span>
                    </button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Click outside to close dropdown */}
      {activeDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setActiveDropdown(null)}
        />
      )}
    </>
  );
}
