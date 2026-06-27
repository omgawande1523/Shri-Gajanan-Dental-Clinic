"use client";

import { motion } from "framer-motion";
import { Users, Calendar, TrendingUp, Activity, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend } from "recharts";

const statsCards = [
  { label: "Total Patients", value: "1,248", change: "+12%", icon: <Users size={20} />, color: "text-blue-400", bg: "bg-blue-400/10" },
  { label: "Appointments Today", value: "18", change: "+3", icon: <Calendar size={20} />, color: "text-[#D4AF37]", bg: "bg-[#D4AF37]/10" },
  { label: "Revenue (Month)", value: "₹2,45,000", change: "+18%", icon: <TrendingUp size={20} />, color: "text-emerald-400", bg: "bg-emerald-400/10" },
  { label: "Conversion Rate", value: "78%", change: "+5%", icon: <Activity size={20} />, color: "text-purple-400", bg: "bg-purple-400/10" },
];

const revenueData = [
  { month: "Jan", revenue: 120000, patients: 45 },
  { month: "Feb", revenue: 145000, patients: 52 },
  { month: "Mar", revenue: 165000, patients: 61 },
  { month: "Apr", revenue: 158000, patients: 58 },
  { month: "May", revenue: 190000, patients: 70 },
  { month: "Jun", revenue: 210000, patients: 78 },
  { month: "Jul", revenue: 245000, patients: 88 },
];

const serviceData = [
  { name: "Dental", value: 42, color: "#3b82f6" },
  { name: "Skin", value: 28, color: "#ec4899" },
  { name: "Hair", value: 18, color: "#f59e0b" },
  { name: "Laser", value: 8, color: "#10b981" },
  { name: "Cosmetic", value: 4, color: "#8b5cf6" },
];

const upcomingAppointments = [
  { id: 1, patient: "Priya Sharma", time: "10:00 AM", doctor: "Dr. Ankit", service: "Smile Design", status: "confirmed" },
  { id: 2, patient: "Rahul Deshmukh", time: "11:30 AM", doctor: "Dr. Rajnandini", service: "Hair PRP", status: "pending" },
  { id: 3, patient: "Sunita Patel", time: "2:00 PM", doctor: "Dr. Ankit", service: "Root Canal", status: "confirmed" },
  { id: 4, patient: "Amit Wankhede", time: "3:30 PM", doctor: "Dr. Rajnandini", service: "Acne Treatment", status: "confirmed" },
  { id: 5, patient: "Kavya Nair", time: "5:00 PM", doctor: "Dr. Ankit", service: "Teeth Whitening", status: "pending" },
];

const statusIcon = {
  confirmed: <CheckCircle size={14} className="text-emerald-400" />,
  pending: <AlertCircle size={14} className="text-[#D4AF37]" />,
  cancelled: <XCircle size={14} className="text-red-400" />,
};

export default function AdminDashboardContent() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-black text-white" style={{ fontFamily: "var(--font-playfair)" }}>Dashboard</h1>
        <p className="text-gray-400 text-sm mt-0.5">Welcome back! Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statsCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#0d1f36] border border-[#1e3a5f] rounded-2xl p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center ${card.color}`}>
                {card.icon}
              </div>
              <span className="text-emerald-400 text-xs font-semibold bg-emerald-400/10 px-2 py-0.5 rounded-full">{card.change}</span>
            </div>
            <div className="text-2xl font-black text-white mb-0.5">{card.value}</div>
            <div className="text-gray-400 text-xs">{card.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <div className="xl:col-span-2 bg-[#0d1f36] border border-[#1e3a5f] rounded-2xl p-5">
          <h3 className="text-white font-bold text-sm mb-5">Revenue & Patient Trends</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
              <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ background: "#0a1628", border: "1px solid #D4AF3720", borderRadius: 12, color: "#fff", fontSize: 12 }}
                formatter={(v) => [`₹${Number(v).toLocaleString()}`, "Revenue"]}
              />
              <Area type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={2} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Service Mix Pie */}
        <div className="bg-[#0d1f36] border border-[#1e3a5f] rounded-2xl p-5">
          <h3 className="text-white font-bold text-sm mb-5">Service Mix</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={serviceData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                {serviceData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "#0a1628", border: "1px solid #D4AF3720", borderRadius: 8, color: "#fff", fontSize: 11 }} formatter={(v) => [`${v}%`, ""]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-3">
            {serviceData.map((s) => (
              <div key={s.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                  <span className="text-gray-400 text-xs">{s.name}</span>
                </div>
                <span className="text-white text-xs font-medium">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Today's Appointments */}
      <div className="bg-[#0d1f36] border border-[#1e3a5f] rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#1e3a5f]">
          <h3 className="text-white font-bold text-sm flex items-center gap-2">
            <Clock size={16} className="text-[#D4AF37]" />
            Today&apos;s Appointments
          </h3>
          <a href="/admin/appointments" className="text-[#D4AF37] text-xs hover:underline">View All</a>
        </div>
        <div className="divide-y divide-[#1e3a5f]">
          {upcomingAppointments.map((apt) => (
            <div key={apt.id} className="flex items-center gap-4 px-5 py-3 hover:bg-white/2 transition-colors">
              <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] text-xs font-bold flex-shrink-0">
                {apt.patient[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white text-sm font-medium truncate">{apt.patient}</div>
                <div className="text-gray-500 text-xs">{apt.service} · {apt.doctor}</div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-white text-xs font-medium">{apt.time}</div>
                <div className="flex items-center gap-1 justify-end mt-0.5">
                  {statusIcon[apt.status as keyof typeof statusIcon]}
                  <span className="text-xs text-gray-500 capitalize">{apt.status}</span>
                </div>
              </div>
              <div className="flex gap-1.5">
                <button className="text-xs bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 px-2.5 py-1 rounded-lg hover:bg-[#D4AF37]/20 transition-colors">View</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
