import type { Metadata } from "next";

/**
 * Admin layout.
 *
 * Authentication lives in the single-file <AdminDashboard /> component (Firebase
 * client auth), so this layout is a plain passthrough — /admin/login and the
 * guarded admin pages share it without a server-side redirect loop. Server-side
 * enforcement of *writes* is provided by firestore.rules / storage.rules.
 */
export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
