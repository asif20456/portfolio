import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Messages · Admin",
  robots: { index: false, follow: false },
};

export default function AdminMessagesPage() {
  return <AdminDashboard mode="messages" />;
}
