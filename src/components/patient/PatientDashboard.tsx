"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, User, FileText, Bell, Upload, CreditCard, Clock, CheckCircle, ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const upcomingAppointments = [
  {
    id: "APT001",
    doctor: "Dr. Ankit Chichghare",
    service: "Root Canal Treatment",
    date: "2026-06-28",
    time: "11:00 AM",
    branch: "Hudkeshwar Branch",
    status: "confirmed",
  },
];

const recentAppointments = [
  {
    id: "APT002",
    doctor: "Dr. Rajnandini Lohakare",
    service: "Acne Scar Treatment",
    date: "2026-06-15",
    time: "3:00 PM",
    status: "completed",
  },
  {
    id: "APT003",
    doctor: "Dr. Ankit Chichghare",
    service: "Teeth Cleaning",
    date: "2026-05-20",
    time: "10:30 AM",
    status: "completed",
  },
];

const navItems = [
  { id: "overview", label: "Overview", icon: <User size={16} /> },
  { id: "appointments", label: "Appointments", icon: <Calendar size={16} /> },
  { id: "records", label: "Medical Records", icon: <FileText size={16} /> },
  { id: "notifications", label: "Notifications", icon: <Bell size={16} /> },
  { id: "billing", label: "Billing", icon: <CreditCard size={16} /> },
];

export default function PatientDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 mb-1">
              Welcome back, Patient
            </h1>
            <p className="text-slate-500 text-sm font-medium">Manage your appointments and health records</p>
          </div>
          <Link href="/appointment">
            <Button size="sm" className="gap-2 bg-[#09121f] text-white hover:bg-[#1e293b] rounded-full px-5">
              <Calendar size={14} />
              Book Appointment
            </Button>
          </Link>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
            {/* Profile Summary */}
            <div className="p-5 text-center border-b border-slate-100">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00df89]/20 to-[#00df89]/5 flex items-center justify-center mx-auto mb-3 border-2 border-[#00df89]/30">
                <User size={28} className="text-[#00df89]" />
              </div>
              <div className="text-slate-800 font-bold text-sm">John Doe</div>
              <div className="text-slate-450 text-xs font-semibold">Patient ID: PAT2024001</div>
              <Badge className="mt-2 bg-[#00df89]/10 text-[#00df89] hover:bg-[#00df89]/20 border-0 rounded-full" variant="green">Verified Patient</Badge>
            </div>

            {/* Nav */}
            <nav className="p-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                    activeTab === item.id
                      ? "bg-[#00df89]/5 text-[#00df89] border border-[#00df89]/10"
                      : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {activeTab === "overview" && (
            <>
              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: "Total Visits", value: "5", color: "text-blue-500 bg-blue-500/5 border-blue-500/10" },
                  { label: "Upcoming", value: "1", color: "text-[#00df89] bg-[#00df89]/5 border-[#00df89]/10" },
                  { label: "Prescriptions", value: "3", color: "text-purple-500 bg-purple-500/5 border-purple-500/10" },
                  { label: "Reports", value: "2", color: "text-emerald-500 bg-emerald-500/5 border-emerald-500/10" },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className={`border rounded-2xl p-4 text-center ${stat.color} bg-white/70`}
                  >
                    <div className="text-2xl font-black mb-0.5">{stat.value}</div>
                    <div className="text-slate-500 text-xs font-semibold">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Upcoming Appointment */}
              {upcomingAppointments.length > 0 && (
                <div className="bg-white/80 border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="text-slate-800 font-bold text-sm mb-4 flex items-center gap-2">
                    <Clock size={15} className="text-[#00df89]" />
                    Upcoming Appointment
                  </h3>
                  {upcomingAppointments.map((apt) => (
                    <div key={apt.id} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="text-slate-800 font-bold text-sm mb-1">{apt.service}</div>
                          <div className="text-[#00df89] text-xs font-bold mb-0.5">{apt.doctor}</div>
                          <div className="text-slate-400 text-xs font-semibold">{apt.branch}</div>
                        </div>
                        <div className="text-left sm:text-right">
                          <div className="text-slate-800 text-sm font-bold">{new Date(apt.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</div>
                          <div className="text-[#00df89] text-xs font-bold">{apt.time}</div>
                          <Badge className="mt-1.5 bg-emerald-50 text-emerald-500 border border-emerald-100 hover:bg-emerald-50 text-[10px] font-bold rounded-full">{apt.status}</Badge>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <button className="flex-1 py-1.5 rounded-lg border border-slate-200 text-slate-700 bg-white text-xs font-bold hover:bg-slate-50 transition-colors">
                          Reschedule
                        </button>
                        <button className="flex-1 py-1.5 rounded-lg border border-red-200 text-red-500 bg-white text-xs font-bold hover:bg-red-50 transition-colors">
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Recent History */}
              <div className="bg-white/80 border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                  <h3 className="text-slate-800 font-bold text-sm">Recent Appointments</h3>
                  <button className="text-[#00df89] text-xs font-bold hover:underline">View All</button>
                </div>
                <div className="divide-y divide-slate-100">
                  {recentAppointments.map((apt) => (
                    <div key={apt.id} className="flex items-center gap-4 px-5 py-3.5">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                        <CheckCircle size={15} className="text-emerald-500" />
                      </div>
                      <div className="flex-1">
                        <div className="text-slate-850 text-xs font-bold">{apt.service}</div>
                        <div className="text-slate-450 text-xs font-semibold">{apt.doctor}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-slate-800 text-xs font-bold">{new Date(apt.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</div>
                        <div className="text-slate-400 text-xs font-semibold">{apt.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { label: "Upload Report", icon: <Upload size={18} />, href: "/patient/dashboard", color: "text-purple-500 bg-purple-500/5 border-purple-500/10" },
                  { label: "View Prescriptions", icon: <FileText size={18} />, href: "/patient/dashboard", color: "text-blue-500 bg-blue-500/5 border-blue-500/10" },
                  { label: "Call Clinic", icon: <Phone size={18} />, href: "tel:+918623950983", color: "text-emerald-500 bg-emerald-500/5 border-emerald-500/10" },
                ].map((action, i) => (
                  <Link key={i} href={action.href}>
                    <div className="bg-white border border-slate-100 hover:border-[#00df89]/30 rounded-2xl p-4 text-center cursor-pointer transition-all hover:-translate-y-0.5 shadow-sm">
                      <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${action.color} mb-2`}>
                        {action.icon}
                      </div>
                      <div className="text-slate-700 text-xs font-bold">{action.label}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}

          {activeTab === "appointments" && (
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
              <h3 className="text-slate-800 font-bold text-sm mb-5">All Appointments</h3>
              <p className="text-slate-450 text-sm font-semibold">Your appointment history will appear here.</p>
              <Link href="/appointment" className="inline-flex items-center gap-1.5 mt-4 text-[#00df89] text-sm font-bold">
                Book New Appointment <ArrowRight size={14} />
              </Link>
            </div>
          )}

          {(activeTab === "records" || activeTab === "notifications" || activeTab === "billing") && (
            <div className="bg-white border border-slate-100 rounded-2xl p-10 text-center shadow-sm flex flex-col items-center justify-center">
              <div className="mb-4 text-[#00df89]">
                {activeTab === "records" ? (
                  <FileText size={40} />
                ) : activeTab === "notifications" ? (
                  <Bell size={40} />
                ) : (
                  <CreditCard size={40} />
                )}
              </div>
              <h3 className="text-slate-800 font-bold text-base mb-2 capitalize">{activeTab}</h3>
              <p className="text-slate-400 text-sm font-semibold">No {activeTab} data available yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
