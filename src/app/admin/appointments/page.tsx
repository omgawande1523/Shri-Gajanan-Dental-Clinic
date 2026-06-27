import type { Metadata } from "next";
import AdminAppointmentsContent from "@/components/admin/AdminAppointmentsContent";

export const metadata: Metadata = { title: "Appointments" };

export default function AdminAppointmentsPage() {
  return <AdminAppointmentsContent />;
}
