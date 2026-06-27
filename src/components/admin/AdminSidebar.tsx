"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, Calendar, Stethoscope, BarChart3, Settings, FileText, Image, Star, MessageSquare, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: <LayoutDashboard size={18} /> },
  { label: "Appointments", href: "/admin/appointments", icon: <Calendar size={18} /> },
  { label: "Patients", href: "/admin/patients", icon: <Users size={18} /> },
  { label: "Doctors", href: "/admin/doctors", icon: <Stethoscope size={18} /> },
  { label: "Analytics", href: "/admin/analytics", icon: <BarChart3 size={18} /> },
  { label: "Blog", href: "/admin/blog", icon: <FileText size={18} /> },
  { label: "Gallery", href: "/admin/gallery", icon: <Image size={18} /> },
  { label: "Testimonials", href: "/admin/testimonials", icon: <Star size={18} /> },
  { label: "Messages", href: "/admin/messages", icon: <MessageSquare size={18} /> },
  { label: "Settings", href: "/admin/settings", icon: <Settings size={18} /> },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 flex-shrink-0 bg-[#0a1628] border-r border-[#D4AF37]/10 flex flex-col">
      {/* Logo */}
      <div className="p-5 border-b border-[#D4AF37]/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#c9a227] flex items-center justify-center">
            <span className="text-[#0a1628] font-black text-sm">SG</span>
          </div>
          <div>
            <div className="text-white font-bold text-xs">Shri Gajanan</div>
            <div className="text-[#D4AF37] text-xs">Admin Panel</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
              pathname === item.href || pathname.startsWith(item.href + "/")
                ? "bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            )}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-[#D4AF37]/10">
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-400 hover:text-red-400 hover:bg-red-400/5 w-full transition-all duration-200">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
