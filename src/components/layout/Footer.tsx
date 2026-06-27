import Link from "next/link";
import { Phone, MapPin, Mail, Clock, ArrowRight } from "lucide-react";
import { CLINIC_PHONE_DISPLAY, CLINIC_WHATSAPP, BRANCHES } from "@/lib/constants";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Doctors", href: "/doctors" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Book Appointment", href: "/appointment" },
];

const services = [
  { label: "Dental Services", href: "/services/dental" },
  { label: "Skin Treatments", href: "/services/skin" },
  { label: "Hair Treatments", href: "/services/hair" },
  { label: "Cosmetic Surgery", href: "/services/cosmetic" },
  { label: "Laser Treatments", href: "/services/laser" },
  { label: "Root Canal", href: "/services/dental#root-canal" },
  { label: "Hair Transplant", href: "/services/hair#transplant" },
  { label: "Smile Design", href: "/services/dental#smile-design" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-100">
      {/* Top CTA Strip */}
      <div className="bg-[#00df89]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white font-extrabold text-sm tracking-wide">
              Ready to Transform Your Smile & Confidence?
            </p>
            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/${CLINIC_WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#09121f] text-white px-5 py-2 rounded-full text-xs font-bold hover:bg-[#1e293b] transition-colors shadow-sm"
              >
                WhatsApp Us
              </a>
              <Link
                href="/appointment"
                className="flex items-center gap-2 bg-white text-slate-900 px-5 py-2 rounded-full text-xs font-bold hover:bg-slate-50 transition-colors shadow-sm"
              >
                Book Now <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg bg-[#00df89] flex items-center justify-center shadow-sm shadow-[#00df89]/20">
                <span className="text-white font-black text-base">+</span>
              </div>
              <div>
                <div className="text-slate-900 font-extrabold text-sm leading-tight">Shri Gajanan</div>
                <div className="text-[#00df89] text-[10px] tracking-widest uppercase font-bold">Multispeciality Clinic</div>
              </div>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6 font-medium">
              Premium multispeciality healthcare in Nagpur offering world-class Dental, Hair, Skin & Laser treatments with compassionate, personalized care.
            </p>
            {/* Social */}
            <div className="flex items-center gap-2.5">
              {[
                { label: "Instagram", href: "#", svg: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg> },
                { label: "Facebook", href: "#", svg: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> },
                { label: "YouTube", href: "#", svg: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg> },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-[#00df89] hover:border-[#00df89]/30 hover:bg-slate-50 transition-all duration-200"
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-slate-900 font-bold text-xs mb-5 uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-500 text-xs sm:text-sm hover:text-[#00df89] transition-colors duration-200 flex items-center gap-1.5 group font-medium"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 text-[#00df89]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-slate-900 font-bold text-xs mb-5 uppercase tracking-widest">Services</h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-slate-500 text-xs sm:text-sm hover:text-[#00df89] transition-colors duration-200 flex items-center gap-1.5 group font-medium"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 text-[#00df89]" />
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-slate-900 font-bold text-xs mb-5 uppercase tracking-widest">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone size={15} className="text-[#00df89] mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:+918623950983" className="text-slate-700 text-xs sm:text-sm hover:text-[#00df89] transition-colors font-semibold">
                    {CLINIC_PHONE_DISPLAY}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={15} className="text-[#00df89] mt-0.5 flex-shrink-0" />
                <a href="mailto:info@shrigajananclinic.com" className="text-slate-500 text-xs sm:text-sm hover:text-[#00df89] transition-colors break-all font-medium">
                  info@shrigajananclinic.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={15} className="text-[#00df89] mt-0.5 flex-shrink-0" />
                <div className="text-slate-500 text-xs sm:text-sm font-medium">
                  <p>Mon – Sat: 10:00 AM – 9:00 PM</p>
                  <p>Sunday: 10:00 AM – 2:00 PM</p>
                </div>
              </div>

              {/* Branches */}
              {BRANCHES.map((branch, i) => (
                <div key={i} className="flex items-start gap-3">
                  <MapPin size={15} className="text-[#00df89] mt-0.5 flex-shrink-0" />
                  <div className="text-slate-500 text-xs leading-normal font-medium">
                    <p className="text-slate-800 font-bold text-xs mb-0.5">{branch.name}</p>
                    <p>{branch.address}, {branch.city}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-100 bg-slate-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-slate-400 text-[10px] sm:text-xs font-semibold">
              © {new Date().getFullYear()} Shri Gajanan Multispeciality Clinic. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-[10px] sm:text-xs text-slate-400 font-semibold">
              <Link href="/privacy-policy" className="hover:text-[#00df89] transition-colors">Privacy Policy</Link>
              <span>·</span>
              <Link href="/terms" className="hover:text-[#00df89] transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
