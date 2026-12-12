import type { Metadata } from "next";
import AdminSidebar from "@/components/AdminSidebar";
import { hasAdminSession } from "@/lib/auth";
import { isReadOnlyContent } from "@/lib/json-db";
import AdminLogin from "./AdminLogin";

export const metadata: Metadata = {
  title: "Portfolio CMS",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await hasAdminSession())) {
    return <AdminLogin configured={Boolean(process.env.ADMIN_PASSWORD)} />;
  }

  return (
    <div className="cms-shell">
      <AdminSidebar />
      <main className="cms-content">
        {isReadOnlyContent() && <p className="cms-notice">Content on Vercel is read-only. Edit the JSON files locally and redeploy to publish changes.</p>}
        {children}
      </main>
    </div>
  );
}
