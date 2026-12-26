"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  CircleHelp,
  Layers3,
  LoaderCircle,
  MailQuestion,
  Newspaper,
  Plus,
  type LucideIcon,
} from "lucide-react";
import { useAdminAuth } from "@/components/admin/AdminShell";

type QuerySummary = {
  id: string;
  name: string;
  interest: string;
  status: "new" | "contacted";
  createdAt: string;
};

const quickActions: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Add a service", href: "/admin/services/new", icon: Layers3 },
  { label: "Write a blog", href: "/admin/blogs/new", icon: Newspaper },
  { label: "Review queries", href: "/admin/queries", icon: MailQuestion },
  { label: "Manage FAQs", href: "/admin/faqs", icon: CircleHelp },
];

export default function AdminOverview() {
  const { logout } = useAdminAuth();
  const [counts, setCounts] = useState({ services: 0, blogs: 0, faqs: 0, queries: 0, newQueries: 0 });
  const [recentQueries, setRecentQueries] = useState<QuerySummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/admin/services"),
      fetch("/api/admin/blogs"),
      fetch("/api/admin/faqs"),
      fetch("/api/admin/queries"),
    ])
      .then(async ([servicesResponse, blogsResponse, faqsResponse, queriesResponse]) => {
        const responses = [servicesResponse, blogsResponse, faqsResponse, queriesResponse];
        if (responses.some((response) => response.status === 401)) {
          await logout();
          throw new Error("Session expired. Please log in again.");
        }
        if (responses.some((response) => !response.ok)) {
          throw new Error("Unable to load dashboard data.");
        }
        return Promise.all(responses.map((response) => response.json()));
      })
      .then(([servicesData, blogsData, faqsData, queriesData]) => {
        if (!active) return;
        const queries = queriesData.queries as QuerySummary[];
        setCounts({
          services: servicesData.services.length,
          blogs: blogsData.blogs.length,
          faqs: faqsData.faqs.length,
          queries: queries.length,
          newQueries: queries.filter((query) => query.status === "new").length,
        });
        setRecentQueries(queries.slice(0, 4));
      })
      .catch((cause) => {
        if (active) setError(cause instanceof Error ? cause.message : "Unable to load dashboard data.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [logout]);

  const statCards = [
    { label: "Services", value: counts.services, href: "/admin/services", icon: Layers3, color: "text-[#008C95] bg-[#EEF8F9]" },
    { label: "Blog posts", value: counts.blogs, href: "/admin/blogs", icon: Newspaper, color: "text-[#006B73] bg-[#E5F7F5]" },
    { label: "FAQs", value: counts.faqs, href: "/admin/faqs", icon: CircleHelp, color: "text-[#006B73] bg-[#E5F7F5]" },
    { label: "New queries", value: counts.newQueries, href: "/admin/queries", icon: MailQuestion, color: "text-[#C26A18] bg-[#FFF5E8]" },
  ];

  return (
    <div className="space-y-7">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#008C95] uppercase">Overview</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#10243A]">Welcome back</h2>
          <p className="mt-1 text-sm text-[#64748B]">Here&apos;s what&apos;s happening across your website.</p>
        </div>
        <Link href="/admin/services/new" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#008C95] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#006B73]">
          <Plus className="h-4 w-4" /> Add service
        </Link>
      </header>

      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map(({ label, value, href, icon: Icon, color }) => (
          <Link key={label} href={href} className="group rounded-2xl border border-[#D7EEF2] bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-26px_rgba(16,24,40,.35)]">
            <div className="flex items-center justify-between">
              <span className={`grid h-11 w-11 place-items-center rounded-xl ${color}`}><Icon className="h-5 w-5" /></span>
              <ArrowUpRight className="h-4 w-4 text-[#98A2B3] transition group-hover:text-[#008C95]" />
            </div>
            <p className="mt-5 text-sm font-semibold text-[#64748B]">{label}</p>
            <p className="mt-1 text-3xl font-black text-[#10243A]">{loading ? <LoaderCircle className="h-7 w-7 animate-spin text-[#98A2B3]" /> : value}</p>
          </Link>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_.8fr]">
        <section className="overflow-hidden rounded-[24px] border border-[#D7EEF2] bg-white">
          <div className="flex items-center justify-between border-b border-[#D7EEF2] px-5 py-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[#10243A]">Recent queries</h3>
              <p className="mt-0.5 text-xs text-[#64748B]">{counts.queries} total enquiries</p>
            </div>
            <Link href="/admin/queries" className="text-xs font-bold text-[#008C95] hover:underline">View inbox</Link>
          </div>
          {loading ? (
            <div className="grid h-36 place-items-center"><LoaderCircle className="h-6 w-6 animate-spin text-[#008C95]" /></div>
          ) : recentQueries.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead className="bg-[#F7FBFC] text-[10px] font-bold tracking-wide text-[#64748B] uppercase">
                  <tr>
                    <th scope="col" className="px-5 py-3">Name</th>
                    <th scope="col" className="px-5 py-3">Interest</th>
                    <th scope="col" className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF8F9]">
                  {recentQueries.map((query) => (
                    <tr key={query.id}>
                      <th scope="row" className="px-5 py-4 font-bold text-[#344054]">{query.name}</th>
                      <td className="px-5 py-4 text-xs text-[#64748B]">{query.interest || "Project enquiry"}</td>
                      <td className="px-5 py-4">
                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${query.status === "new" ? "bg-[#E5F7F5] text-[#006B73]" : "bg-emerald-50 text-emerald-700"}`}>
                          {query.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="px-5 py-12 text-center text-sm text-[#64748B]">New website enquiries will show here.</p>
          )}
        </section>

        <section className="rounded-[24px] border border-[#D7EEF2] bg-white p-5">
          <h3 className="font-display text-lg font-bold text-[#10243A]">Quick actions</h3>
          <div className="mt-4 grid gap-2">
            {quickActions.map(({ label, href, icon: ActionIcon }) => {
              return (
                <Link key={label} href={href} className="flex items-center gap-3 rounded-xl border border-[#EEF8F9] px-3 py-3 text-sm font-bold text-[#64748B] transition hover:border-[#BCDFE4] hover:bg-[#F7FBFC] hover:text-[#008C95]">
                  <ActionIcon className="h-4 w-4" /> {label}
                  <ArrowUpRight className="ml-auto h-4 w-4 text-[#98A2B3]" />
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
