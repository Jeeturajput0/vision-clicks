"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CircleHelp,
  ExternalLink,
  Layers3,
  LogOut,
  Menu,
  Newspaper,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

type AdminAuthValue = {
  logout: () => Promise<void>;
};

const AdminAuthContext = createContext<AdminAuthValue | null>(null);

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminAuth must be used inside AdminShell");
  }
  return context;
}

const navItems = [
  {
    label: "Services",
    href: "/admin/services",
    icon: Layers3,
  },
  {
    label: "Blogs",
    href: "/admin/blogs",
    icon: Newspaper,
  },
  {
    label: "FAQs",
    href: "/admin/faqs",
    icon: CircleHelp,
  },
];

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const logout = useCallback(async () => {
    try {
      await fetch("/api/admin/login", { method: "DELETE" });
    } catch {
      // Ignore network errors while logging out.
    }
    router.replace("/admin/login");
    router.refresh();
  }, [router]);

  const authValue = useMemo(() => ({ logout }), [logout]);

  return (
    <AdminAuthContext.Provider value={authValue}>
      <div className="min-h-screen bg-[#F5F8FF]">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#DCE8FF] bg-white px-4 py-3 lg:hidden">
          <Link href="/admin/services" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#2563EB] text-white">
              <Layers3 className="h-[18px] w-[18px]" />
            </span>
            <span className="text-sm font-black text-[#101828]">
              Vision Clicks
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-[#DCE8FF] text-[#475467]"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        {sidebarOpen && (
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-[#101828]/50 backdrop-blur-sm lg:hidden"
            aria-label="Close sidebar"
          />
        )}

        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#DCE8FF] bg-white transition-transform duration-200 lg:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex items-center justify-between border-b border-[#DCE8FF] px-5 py-5">
            <Link
              href="/admin/services"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#2563EB] text-white">
                <Layers3 className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-black text-[#101828]">
                  Vision Clicks
                </span>
                <span className="block text-[11px] font-semibold text-[#64748B]">
                  Admin dashboard
                </span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="grid h-9 w-9 place-items-center rounded-xl border border-[#DCE8FF] text-[#64748B] lg:hidden"
              aria-label="Close sidebar"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-4">
            <p className="px-3 pb-2 font-mono text-[10px] font-bold tracking-[0.18em] text-[#98A2B3] uppercase">
              Manage
            </p>
            {navItems.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold transition",
                    active
                      ? "bg-[#2563EB] text-white shadow-[0_12px_24px_-14px_rgba(37,99,235,.9)]"
                      : "text-[#475467] hover:bg-[#F5F8FF] hover:text-[#2563EB]"
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-[#DCE8FF] p-3">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-[#475467] transition hover:bg-[#F5F8FF] hover:text-[#2563EB]"
            >
              <ExternalLink className="h-4 w-4" />
              View website
            </Link>
            <button
              type="button"
              onClick={logout}
              className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-[#475467] transition hover:bg-red-50 hover:text-red-600"
            >
              <LogOut className="h-4 w-4" />
              Log out
            </button>
          </div>
        </aside>

        <div className="lg:pl-64">
          <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            {children}
          </main>
        </div>
      </div>
    </AdminAuthContext.Provider>
  );
}
