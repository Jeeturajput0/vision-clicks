import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminLoginForm from "@/components/admin/AdminLoginForm";
import { adminSessionCookie, isValidAdminSession } from "@/lib/admin-auth";

export const instant = false;

export const metadata: Metadata = {
  title: "Admin Login | Vision Clicks",
  description: "Sign in to the Vision Clicks admin dashboard.",
};

export default async function AdminLoginPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get(adminSessionCookie)?.value;

  if (isValidAdminSession(session)) {
    redirect("/admin/services");
  }

  return <AdminLoginForm />;
}
