import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import { adminSessionCookie, isValidAdminSession } from "@/lib/admin-auth";

export const instant = false;

export const metadata: Metadata = {
  title: "Admin Dashboard | Vision Clicks",
  description: "Manage services, blogs and FAQs for Vision Clicks.",
};

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const session = cookieStore.get(adminSessionCookie)?.value;

  if (!isValidAdminSession(session)) {
    redirect("/admin/login");
  }

  return <AdminShell>{children}</AdminShell>;
}
