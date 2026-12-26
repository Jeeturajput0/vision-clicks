"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Search, Trash2 } from "lucide-react";
import { useAdminAuth } from "@/components/admin/AdminShell";

type QueryItem = {
  id: string;
  name: string;
  contact: string;
  email: string;
  mobile: string;
  interest: string;
  message: string;
  status: "new" | "contacted";
  createdAt: string;
};

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      });
}

export default function AdminQueriesPage() {
  const { logout } = useAdminAuth();
  const [queries, setQueries] = useState<QueryItem[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/admin/queries")
      .then(async (response) => {
        if (response.status === 401) {
          await logout();
          throw new Error("Session expired. Please log in again.");
        }
        if (!response.ok) throw new Error("Unable to load enquiries");
        return response.json();
      })
      .then((data) => {
        if (active) setQueries(data.queries);
      })
      .catch((cause) => {
        if (active) setError(cause instanceof Error ? cause.message : "Unable to load enquiries");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [logout]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return queries.filter((item) =>
      [item.name, item.email, item.mobile, item.contact, item.interest, item.message]
        .some((value) => value.toLowerCase().includes(query)),
    );
  }, [queries, search]);

  async function updateStatus(item: QueryItem) {
    const status = item.status === "new" ? "contacted" : "new";
    try {
      const response = await fetch("/api/admin/queries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, status }),
      });
      const data = await response.json();
      if (response.status === 401) {
        await logout();
        return;
      }
      if (!response.ok) throw new Error(data.error || "Unable to update enquiry");
      setQueries((current) => current.map((query) => query.id === item.id ? { ...query, status } : query));
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to update enquiry");
    }
  }

  async function removeQuery(item: QueryItem) {
    if (!window.confirm(`Delete the enquiry from ${item.name}?`)) return;
    try {
      const response = await fetch(`/api/admin/queries?id=${encodeURIComponent(item.id)}`, { method: "DELETE" });
      const data = await response.json();
      if (response.status === 401) {
        await logout();
        return;
      }
      if (!response.ok) throw new Error(data.error || "Unable to delete enquiry");
      setQueries((current) => current.filter((query) => query.id !== item.id));
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to delete enquiry");
    }
  }

  const newCount = queries.filter((item) => item.status === "new").length;

  return (
    <div className="space-y-6">
      <header>
        <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#008C95] uppercase">Inbox</p>
        <h2 className="mt-1 font-display text-3xl font-bold text-[#10243A]">Queries</h2>
        <p className="mt-1 text-sm text-[#64748B]">Enquiries submitted through website forms.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["All enquiries", queries.length],
          ["New", newCount],
          ["Contacted", queries.length - newCount],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-[#D7EEF2] bg-white p-5">
            <p className="text-xs font-bold text-[#64748B]">{label}</p>
            <p className="mt-2 text-3xl font-black text-[#10243A]">{value}</p>
          </div>
        ))}
      </div>

      <section className="overflow-hidden rounded-[24px] border border-[#D7EEF2] bg-white">
        <div className="border-b border-[#D7EEF2] p-4 sm:p-5">
          <label className="relative block w-full sm:max-w-md">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#98A2B3]" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search enquiries" className="w-full rounded-xl border border-[#D7EEF2] py-3 pr-4 pl-10 text-sm outline-none focus:border-[#008C95]" />
          </label>
        </div>
        {error && <p role="alert" className="mx-5 mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
        {loading ? (
          <div className="grid place-items-center px-5 py-16"><div className="h-7 w-7 animate-spin rounded-full border-2 border-[#D7EEF2] border-t-[#008C95]" /></div>
        ) : filtered.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1250px] text-left text-sm">
              <thead className="bg-[#F7FBFC] text-[11px] font-bold tracking-wide text-[#64748B] uppercase">
                <tr>
                  <th scope="col" className="px-5 py-3">Name</th>
                  <th scope="col" className="px-5 py-3">Email</th>
                  <th scope="col" className="px-5 py-3">Mobile</th>
                  <th scope="col" className="px-5 py-3">Interest</th>
                  <th scope="col" className="px-5 py-3">Message</th>
                  <th scope="col" className="px-5 py-3">Submitted</th>
                  <th scope="col" className="px-5 py-3">Status</th>
                  <th scope="col" className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF8F9]">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F7FBFC]">
                    <th scope="row" className="px-5 py-4 align-top font-bold text-[#10243A]">
                      {item.name}
                    </th>
                    <td className="px-5 py-4 align-top text-xs">
                      {item.email ? (
                        <a href={`mailto:${item.email}`} className="font-semibold text-[#008C95] hover:underline">
                          {item.email}
                        </a>
                      ) : item.contact.includes("@") ? (
                        <a href={`mailto:${item.contact}`} className="font-semibold text-[#008C95] hover:underline">
                          {item.contact}
                        </a>
                      ) : "—"}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 align-top text-xs">
                      {item.mobile ? (
                        <a href={`tel:${item.mobile.replace(/[^\d+]/g, "")}`} className="font-semibold text-[#008C95] hover:underline">
                          {item.mobile}
                        </a>
                      ) : !item.contact.includes("@") ? (
                        <a href={`tel:${item.contact.replace(/[^\d+]/g, "")}`} className="font-semibold text-[#008C95] hover:underline">
                          {item.contact}
                        </a>
                      ) : "—"}
                    </td>
                    <td className="px-5 py-4 align-top text-xs font-bold text-[#006B73]">
                      {item.interest || "—"}
                    </td>
                    <td className="max-w-sm whitespace-pre-wrap px-5 py-4 align-top text-xs leading-relaxed text-[#64748B]">
                      {item.message || "—"}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 align-top text-xs text-[#64748B]">
                      {formatDate(item.createdAt)}
                    </td>
                    <td className="px-5 py-4 align-top">
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${item.status === "new" ? "bg-[#E5F7F5] text-[#006B73]" : "bg-emerald-50 text-emerald-700"}`}>
                        {item.status === "new" ? "New" : "Contacted"}
                      </span>
                    </td>
                    <td className="px-5 py-4 align-top">
                      <div className="flex justify-end gap-2">
                        <button type="button" onClick={() => updateStatus(item)} className="inline-flex items-center gap-1.5 rounded-lg border border-[#D7EEF2] px-3 py-2 text-xs font-bold text-[#64748B] hover:bg-[#F4F9F9]">
                          <Check className="h-3.5 w-3.5" />
                          Mark {item.status === "new" ? "contacted" : "new"}
                        </button>
                        <button type="button" onClick={() => removeQuery(item)} aria-label={`Delete enquiry from ${item.name}`} className="grid h-9 w-9 place-items-center rounded-lg border border-red-100 text-red-500 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-16 text-center text-sm text-[#64748B]">{queries.length ? "No matching enquiries." : "No enquiries yet. New website form submissions will appear here."}</div>
        )}
      </section>
    </div>
  );
}
