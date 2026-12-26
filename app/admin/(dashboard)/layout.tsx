import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Suspense } from "react";
import AdminLoginForm from "@/components/admin/AdminLoginForm";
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
  return (
    <Suspense
      fallback={
        <div className="grid min-h-screen place-items-center bg-[#F4F9F9]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#D7EEF2] border-t-[#008C95]" />
        </div>
      }
    >
      <AuthenticatedAdminLayout>{children}</AuthenticatedAdminLayout>
    </Suspense>
  );
}

async function AuthenticatedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const session = cookieStore.get(adminSessionCookie)?.value;

  if (!isValidAdminSession(session)) {
    return <AdminLoginForm />;
  }

  return <AdminShell>{children}</AdminShell>;
}
