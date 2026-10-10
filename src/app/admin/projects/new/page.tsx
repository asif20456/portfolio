import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "New project · Admin",
  robots: { index: false, follow: false },
};

export default function AdminNewProjectPage() {
  return <AdminDashboard mode="new" />;
}
