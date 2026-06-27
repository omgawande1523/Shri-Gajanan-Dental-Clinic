"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, User, MapPin, Stethoscope, ChevronRight, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { BRANCHES, DOCTORS, DENTAL_SERVICES, SKIN_SERVICES, HAIR_SERVICES, COSMETIC_SERVICES, LASER_SERVICES } from "@/lib/constants";

const allServices = [
  ...DENTAL_SERVICES.map((s) => ({ ...s, category: "Dental" })),
  ...SKIN_SERVICES.map((s) => ({ ...s, category: "Skin" })),
  ...HAIR_SERVICES.map((s) => ({ ...s, category: "Hair" })),
  ...COSMETIC_SERVICES.map((s) => ({ ...s, category: "Cosmetic" })),
  ...LASER_SERVICES.map((s) => ({ ...s, category: "Laser" })),
];

const timeSlots = [
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "02:00 PM", "02:30 PM",
  "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
  "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM",
  "07:00 PM", "07:30 PM", "08:00 PM",
];

const steps = [
  { id: 1, label: "Location & Doctor", icon: <MapPin size={16} /> },
  { id: 2, label: "Service & Schedule", icon: <Calendar size={16} /> },
  { id: 3, label: "Patient Details", icon: <User size={16} /> },
  { id: 4, label: "Confirmation", icon: <CheckCircle size={16} /> },
];

export default function AppointmentForm() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [form, setForm] = useState({
    branchId: "",
    doctorId: "",
    serviceCategory: "",
    serviceName: "",
    date: "",
    timeSlot: "",
    isNewPatient: "yes",
    name: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    symptoms: "",
    notes: "",
  });

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const filteredServices = form.serviceCategory
    ? allServices.filter((s) => s.category === form.serviceCategory)
    : allServices;

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setIsSuccess(true);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-20 bg-white/80 backdrop-blur-md rounded-3xl border border-slate-100 shadow-sm"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="w-20 h-20 rounded-full bg-[#00df89]/10 border border-[#00df89]/30 flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle size={40} className="text-[#00df89]" />
        </motion.div>
        <h2 className="text-slate-900 text-2xl font-black mb-3">
          Appointment Booked!
        </h2>
        <p className="text-slate-500 mb-8 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
          Your appointment request has been received. We&apos;ll send a confirmation email shortly. Our team will call you to confirm the slot.
        </p>
        <Button onClick={() => { setIsSuccess(false); setStep(1); setForm({ branchId: "", doctorId: "", serviceCategory: "", serviceName: "", date: "", timeSlot: "", isNewPatient: "yes", name: "", email: "", phone: "", dob: "", gender: "", symptoms: "", notes: "" }); }} className="bg-[#09121f] text-white hover:bg-[#1e293b] rounded-full">
          Book Another
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-100 overflow-hidden shadow-sm relative">
      {/* Steps Header */}
      <div className="bg-slate-50 border-b border-slate-100 px-6 py-4">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2">
              <div
                className={`flex items-center gap-2 cursor-pointer ${step >= s.id ? "text-[#00df89]" : "text-slate-400"}`}
                onClick={() => step > s.id && setStep(s.id)}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border transition-all duration-300 ${
                    step === s.id
                      ? "bg-[#00df89] text-white border-[#00df89]"
                      : step > s.id
                      ? "bg-[#00df89]/10 border-[#00df89] text-[#00df89]"
                      : "border-slate-200 text-slate-400 bg-white"
                  }`}
                >
                  {step > s.id ? "✓" : s.id}
                </div>
                <span className="text-xs font-bold hidden sm:block">{s.label}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`h-px w-4 sm:w-8 lg:w-12 mx-1 transition-all duration-300 ${step > s.id ? "bg-[#00df89]/40" : "bg-slate-200"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <AnimatePresence mode="wait">
          {/* Step 1: Branch & Doctor */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-slate-900 font-bold text-lg flex items-center gap-2">
                <MapPin size={20} className="text-[#00df89]" />
                Select Branch & Doctor
              </h3>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Choose Branch</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BRANCHES.map((branch) => (
                    <button
                      key={branch.id}
                      onClick={() => update("branchId", branch.id)}
                      className={`text-left p-4 rounded-2xl border transition-all duration-200 ${
                        form.branchId === branch.id
                          ? "border-[#00df89] bg-[#00df89]/5"
                          : "border-slate-100 bg-slate-50/50 hover:border-slate-250"
                      }`}
                    >
                      <div className="text-slate-800 font-bold text-sm mb-1">{branch.name}</div>
                      <div className="text-slate-400 text-xs leading-relaxed font-semibold">{branch.address}, {branch.city}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Select Doctor</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DOCTORS.map((doctor) => (
                    <button
                      key={doctor.id}
                      onClick={() => update("doctorId", doctor.id)}
                      className={`text-left p-4 rounded-2xl border transition-all duration-200 ${
                        form.doctorId === doctor.id
                          ? "border-[#00df89] bg-[#00df89]/5"
                          : "border-slate-100 bg-slate-50/50 hover:border-slate-250"
                      }`}
                    >
                      <div className="text-slate-800 font-bold text-sm mb-0.5">{doctor.name}</div>
                      <div className="text-[#00df89] text-xs font-bold mb-1">{doctor.qualification}</div>
                      <div className="text-slate-400 text-xs font-semibold">{doctor.specialization}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <Button
                  onClick={() => setStep(2)}
                  disabled={!form.branchId || !form.doctorId}
                  className="gap-2 bg-[#09121f] text-white hover:bg-[#1e293b] rounded-full px-6"
                >
                  Next Step <ChevronRight size={16} />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Service & Schedule */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-slate-900 font-bold text-lg flex items-center gap-2">
                <Stethoscope size={20} className="text-[#00df89]" />
                Service & Schedule
              </h3>

              <Select
                label="Service Category"
                value={form.serviceCategory}
                onChange={(e) => update("serviceCategory", e.target.value)}
                options={[
                  { value: "Dental", label: "Dental" },
                  { value: "Skin", label: "Skin" },
                  { value: "Hair", label: "Hair" },
                  { value: "Cosmetic", label: "Cosmetic" },
                  { value: "Laser", label: "Laser" },
                ]}
                placeholder="All Categories"
              />

              <Select
                label="Select Service"
                value={form.serviceName}
                onChange={(e) => update("serviceName", e.target.value)}
                options={filteredServices.map((s) => ({ value: s.name, label: `${s.name} (${s.category})` }))}
                placeholder="Choose a service"
              />

              <Input
                label="Preferred Date"
                type="date"
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />

              {form.date && (
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Clock size={14} className="text-[#00df89]" />
                    Available Time Slots
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => update("timeSlot", slot)}
                        className={`py-2 px-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                          form.timeSlot === slot
                            ? "bg-[#00df89] text-white shadow-sm shadow-[#00df89]/20"
                            : "bg-white border border-slate-200 text-slate-500 hover:border-slate-350 hover:text-slate-700"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-between pt-2">
                <Button variant="outline" onClick={() => setStep(1)} className="border-slate-200 text-slate-600 bg-white hover:bg-slate-50 rounded-full px-6">
                  Back
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  disabled={!form.serviceName || !form.date || !form.timeSlot}
                  className="gap-2 bg-[#09121f] text-white hover:bg-[#1e293b] rounded-full px-6"
                >
                  Next Step <ChevronRight size={16} />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Patient Details */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-slate-900 font-bold text-lg flex items-center gap-2">
                <User size={20} className="text-[#00df89]" />
                Patient Details
              </h3>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Patient Type</label>
                <div className="flex gap-3">
                  {[
                    { value: "yes", label: "New Patient" },
                    { value: "no", label: "Existing Patient" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => update("isNewPatient", opt.value)}
                      className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all duration-200 ${
                        form.isNewPatient === opt.value
                          ? "bg-[#00df89] text-white border-[#00df89] shadow-sm shadow-[#00df89]/20"
                          : "bg-white border-slate-200 text-slate-500 hover:border-slate-350"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Full Name *"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                />
                <Input
                  label="Phone *"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                />
                <Input
                  label="Email"
                  type="email"
                  placeholder="email@example.com"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                />
                <Select
                  label="Gender"
                  value={form.gender}
                  onChange={(e) => update("gender", e.target.value)}
                  options={[
                    { value: "male", label: "Male" },
                    { value: "female", label: "Female" },
                    { value: "other", label: "Other" },
                  ]}
                  placeholder="Select gender"
                />
              </div>

              <Textarea
                label="Symptoms / Chief Complaint"
                placeholder="Describe your symptoms or reason for visit..."
                value={form.symptoms}
                onChange={(e) => update("symptoms", e.target.value)}
                rows={3}
              />

              <div className="flex justify-between pt-2">
                <Button variant="outline" onClick={() => setStep(2)} className="border-slate-200 text-slate-600 bg-white hover:bg-slate-50 rounded-full px-6">
                  Back
                </Button>
                <Button
                  onClick={() => setStep(4)}
                  disabled={!form.name || !form.phone}
                  className="gap-2 bg-[#09121f] text-white hover:bg-[#1e293b] rounded-full px-6"
                >
                  Review Booking <ChevronRight size={16} />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Review & Confirm */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-slate-900 font-bold text-lg flex items-center gap-2">
                <CheckCircle size={20} className="text-[#00df89]" />
                Review & Confirm
              </h3>

              <div className="bg-slate-50/50 rounded-2xl border border-slate-100 p-6 space-y-4 shadow-inner">
                {[
                  { label: "Branch", value: BRANCHES.find((b) => b.id === form.branchId)?.name },
                  { label: "Doctor", value: DOCTORS.find((d) => d.id === form.doctorId)?.name },
                  { label: "Service", value: form.serviceName },
                  { label: "Date", value: form.date },
                  { label: "Time", value: form.timeSlot },
                  { label: "Patient", value: form.name },
                  { label: "Phone", value: form.phone },
                  { label: "Patient Type", value: form.isNewPatient === "yes" ? "New Patient" : "Existing Patient" },
                ].filter((item) => item.value).map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                    <span className="text-slate-400 text-xs sm:text-sm font-semibold">{item.label}</span>
                    <span className="text-slate-800 font-bold text-xs sm:text-sm">{item.value}</span>
                  </div>
                ))}
              </div>

              {form.symptoms && (
                <div className="bg-slate-50/50 rounded-2xl border border-slate-100 p-4">
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Symptoms</p>
                  <p className="text-slate-700 text-sm font-medium">{form.symptoms}</p>
                </div>
              )}

              <div className="bg-[#00df89]/5 border border-[#00df89]/20 rounded-2xl p-4 flex items-start gap-3">
                <AlertCircle size={18} className="text-[#00df89] flex-shrink-0 mt-0.5" />
                <p className="text-[#00df89] text-xs font-bold leading-normal">
                  Please arrive 10 minutes before your appointment. Bring any previous medical reports.
                  A confirmation will be sent to {form.email || "your contact"}.
                </p>
              </div>

              <div className="flex justify-between pt-2">
                <Button variant="outline" onClick={() => setStep(3)} className="border-slate-200 text-slate-600 bg-white hover:bg-slate-50 rounded-full px-6">
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="gap-2 bg-[#09121f] text-white hover:bg-[#1e293b] rounded-full px-10"
                >
                  {isSubmitting ? "Booking..." : "Confirm Appointment"}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
