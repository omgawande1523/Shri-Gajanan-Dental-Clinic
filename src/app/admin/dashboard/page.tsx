import type { Metadata } from "next";
import AdminDashboardContent from "@/components/admin/AdminDashboardContent";

export const metadata: Metadata = { title: "Dashboard" };

export default function AdminDashboardPage() {
  return <AdminDashboardContent />;
}
