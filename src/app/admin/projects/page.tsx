import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Projects · Admin",
  robots: { index: false, follow: false },
};

export default function AdminProjectsPage() {
  return <AdminDashboard mode="projects" />;
}
