import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Profile · Admin",
  robots: { index: false, follow: false },
};

export default function AdminProfilePage() {
  return <AdminDashboard mode="profile" />;
}
