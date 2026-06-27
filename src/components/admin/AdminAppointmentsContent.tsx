"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Calendar, CheckCircle, XCircle, Clock, Eye, MoreVertical } from "lucide-react";

const mockAppointments = [
  { id: "APT001", patient: "Priya Sharma", phone: "9876543210", doctor: "Dr. Ankit Chichghare", service: "Smile Design", date: "2026-06-25", time: "10:00 AM", branch: "Hudkeshwar", status: "confirmed", isNew: true },
  { id: "APT002", patient: "Rahul Deshmukh", phone: "9123456789", doctor: "Dr. Rajnandini", service: "Hair PRP", date: "2026-06-25", time: "11:30 AM", branch: "Manewada", status: "pending", isNew: false },
  { id: "APT003", patient: "Sunita Patel", phone: "9988776655", doctor: "Dr. Ankit Chichghare", service: "Root Canal", date: "2026-06-25", time: "2:00 PM", branch: "Hudkeshwar", status: "confirmed", isNew: true },
  { id: "APT004", patient: "Amit Wankhede", phone: "8765432109", doctor: "Dr. Rajnandini", service: "Acne Treatment", date: "2026-06-26", time: "3:30 PM", branch: "Manewada", status: "cancelled", isNew: false },
  { id: "APT005", patient: "Kavya Nair", phone: "7654321098", doctor: "Dr. Ankit Chichghare", service: "Teeth Whitening", date: "2026-06-26", time: "5:00 PM", branch: "Hudkeshwar", status: "completed", isNew: false },
  { id: "APT006", patient: "Nikhil Joshi", phone: "6543210987", doctor: "Dr. Rajnandini", service: "Laser Hair Removal", date: "2026-06-27", time: "11:00 AM", branch: "Manewada", status: "pending", isNew: true },
];

const statusConfig = {
  confirmed: { label: "Confirmed", bg: "bg-emerald-400/10", text: "text-emerald-400", border: "border-emerald-400/20" },
  pending: { label: "Pending", bg: "bg-[#D4AF37]/10", text: "text-[#D4AF37]", border: "border-[#D4AF37]/20" },
  cancelled: { label: "Cancelled", bg: "bg-red-400/10", text: "text-red-400", border: "border-red-400/20" },
  completed: { label: "Completed", bg: "bg-blue-400/10", text: "text-blue-400", border: "border-blue-400/20" },
};

export default function AdminAppointmentsContent() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedDate, setSelectedDate] = useState("");

  const filtered = mockAppointments.filter((apt) => {
    const matchSearch = apt.patient.toLowerCase().includes(search.toLowerCase()) ||
      apt.service.toLowerCase().includes(search.toLowerCase()) ||
      apt.doctor.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || apt.status === statusFilter;
    const matchDate = !selectedDate || apt.date === selectedDate;
    return matchSearch && matchStatus && matchDate;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white" style={{ fontFamily: "var(--font-playfair)" }}>Appointments</h1>
          <p className="text-gray-400 text-sm">{filtered.length} appointments found</p>
        </div>
        <button className="flex items-center gap-2 bg-[#D4AF37] text-[#0a1628] font-bold px-4 py-2 rounded-xl text-sm hover:bg-[#E8D07A] transition-colors">
          <Calendar size={16} />
          New Appointment
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search by patient, doctor, service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#0d1f36] border border-[#1e3a5f] rounded-xl text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#D4AF37]/30"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-[#0d1f36] border border-[#1e3a5f] text-gray-300 text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-[#D4AF37]/30 appearance-none pr-8"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="bg-[#0d1f36] border border-[#1e3a5f] text-gray-300 text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-[#D4AF37]/30"
        />
      </div>

      {/* Table */}
      <div className="bg-[#0d1f36] border border-[#1e3a5f] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1e3a5f] bg-[#0a1628]">
                <th className="text-left py-3 px-4 text-gray-400 text-xs font-semibold">APT ID</th>
                <th className="text-left py-3 px-4 text-gray-400 text-xs font-semibold">Patient</th>
                <th className="text-left py-3 px-4 text-gray-400 text-xs font-semibold">Doctor</th>
                <th className="text-left py-3 px-4 text-gray-400 text-xs font-semibold">Service</th>
                <th className="text-left py-3 px-4 text-gray-400 text-xs font-semibold">Date & Time</th>
                <th className="text-left py-3 px-4 text-gray-400 text-xs font-semibold">Branch</th>
                <th className="text-left py-3 px-4 text-gray-400 text-xs font-semibold">Status</th>
                <th className="text-left py-3 px-4 text-gray-400 text-xs font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e3a5f]">
              {filtered.map((apt, i) => {
                const sc = statusConfig[apt.status as keyof typeof statusConfig];
                return (
                  <motion.tr
                    key={apt.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="hover:bg-white/2 transition-colors"
                  >
                    <td className="py-3 px-4 text-[#D4AF37] text-xs font-mono">{apt.id}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] text-xs font-bold">
                          {apt.patient[0]}
                        </div>
                        <div>
                          <div className="text-white text-xs font-medium">{apt.patient}</div>
                          {apt.isNew && <span className="text-emerald-400 text-xs">New Patient</span>}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-300 text-xs">{apt.doctor}</td>
                    <td className="py-3 px-4 text-gray-300 text-xs">{apt.service}</td>
                    <td className="py-3 px-4">
                      <div className="text-white text-xs">{new Date(apt.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</div>
                      <div className="text-gray-500 text-xs">{apt.time}</div>
                    </td>
                    <td className="py-3 px-4 text-gray-400 text-xs">{apt.branch}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${sc.bg} ${sc.text} ${sc.border}`}>
                        {apt.status === "confirmed" && <CheckCircle size={11} />}
                        {apt.status === "pending" && <Clock size={11} />}
                        {apt.status === "cancelled" && <XCircle size={11} />}
                        {apt.status === "completed" && <CheckCircle size={11} />}
                        {sc.label}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1.5">
                        <button className="p-1.5 text-gray-400 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-lg transition-colors">
                          <Eye size={13} />
                        </button>
                        {apt.status === "pending" && (
                          <button className="p-1.5 text-gray-400 hover:text-emerald-400 hover:bg-emerald-400/10 rounded-lg transition-colors">
                            <CheckCircle size={13} />
                          </button>
                        )}
                        <button className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                          <MoreVertical size={13} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
