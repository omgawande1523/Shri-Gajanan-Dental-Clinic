"use client";

import { Bell, Search, User } from "lucide-react";

export default function AdminHeader() {
  return (
    <header className="h-14 bg-[#0a1628] border-b border-[#D4AF37]/10 flex items-center justify-between px-6">
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="Search patients, appointments..."
          className="pl-9 pr-4 py-1.5 bg-white/5 border border-[#1e3a5f] rounded-lg text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#D4AF37]/30 w-64"
        />
      </div>
      <div className="flex items-center gap-4">
        <button className="relative w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
          <Bell size={18} />
          <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
            <User size={14} className="text-[#D4AF37]" />
          </div>
          <div>
            <div className="text-white text-xs font-medium">Super Admin</div>
            <div className="text-gray-500 text-xs">admin@shrigajanan.com</div>
          </div>
        </div>
      </div>
    </header>
  );
}
