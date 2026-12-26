"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Check, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { useAdminAuth } from "@/components/admin/AdminShell";
import type { ServiceDetail } from "@/data/service-details";

const emptyService: ServiceDetail = {
  slug: "",
  category: "",
  title: "",
  description: "",
  highlights: [],
  deliverables: [],
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function linesToArray(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export default function AdminServicesPage() {
  const { logout } = useAdminAuth();
  const [services, setServices] = useState<ServiceDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<ServiceDetail | null>(null);
  const [originalSlug, setOriginalSlug] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;

    fetch("/api/admin/services")
      .then(async (response) => {
        if (response.status === 401) {
          await logout();
          throw new Error("Session expired. Please log in again.");
        }
        if (!response.ok) throw new Error("Unable to load services");
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        setServices(data.services);
        setLoading(false);
      })
      .catch((error) => {
        if (!active) return;
        setNotice(error instanceof Error ? error.message : "Unable to load services");
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [logout]);

  const categories = useMemo(
    () => Array.from(new Set(services.map((service) => service.category))).sort(),
    [services]
  );

  const filteredServices = useMemo(() => {
    const query = search.toLowerCase();
    return services.filter(
      (service) =>
        service.title.toLowerCase().includes(query) ||
        service.category.toLowerCase().includes(query) ||
        service.slug.includes(query)
    );
  }, [search, services]);

  function openNewService() {
    setOriginalSlug("");
    setSelected({ ...emptyService, category: categories[0] || "" });
  }

  function openEdit(service: ServiceDetail) {
    setOriginalSlug(service.slug);
    setSelected({
      ...service,
      highlights: [...service.highlights],
      deliverables: [...service.deliverables],
    });
  }

  async function saveService() {
    if (!selected) return;
    setSaving(true);
    setNotice("");

    const nextSlug = selected.slug || slugify(selected.title);
    const nextService = { ...selected, slug: nextSlug };
    let nextServices: ServiceDetail[];

    if (originalSlug) {
      nextServices = services.map((service) =>
        service.slug === originalSlug ? nextService : service
      );
    } else {
      if (services.some((service) => service.slug === nextSlug)) {
        setNotice("A service with this slug already exists");
        setSaving(false);
        return;
      }
      nextServices = [...services, nextService];
    }

    try {
      const response = await fetch("/api/admin/services", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ services: nextServices }),
      });
      if (response.status === 401) {
        await logout();
        return;
      }
      if (!response.ok) {
        const data = await response.json();
        setNotice(data.error || "Unable to save service");
        setSaving(false);
        return;
      }

      const data = await response.json();
      setServices(data.services ?? nextServices);
      setSelected(null);
      setNotice("Service saved successfully");
    } catch {
      setNotice("Unable to save service");
    } finally {
      setSaving(false);
    }
  }

  async function deleteService(service: ServiceDetail) {
    if (!window.confirm(`Delete "${service.title}"?`)) return;
    const nextServices = services.filter((item) => item.slug !== service.slug);
    try {
      const response = await fetch("/api/admin/services", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ services: nextServices }),
      });
      if (response.status === 401) {
        await logout();
        return;
      }
      if (!response.ok) {
        setNotice("Unable to delete service");
        return;
      }
      const data = await response.json();
      setServices(data.services ?? nextServices);
      setNotice("Service deleted");
    } catch {
      setNotice("Unable to delete service");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#2563EB] uppercase">
          Dashboard
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#101828]">
          Services
        </h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Manage service pages shown across the website.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#DCE8FF] bg-white p-5">
          <p className="text-xs font-bold text-[#64748B]">Total services</p>
          <p className="mt-2 text-3xl font-black text-[#101828]">
            {services.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#DCE8FF] bg-white p-5">
          <p className="text-xs font-bold text-[#64748B]">Categories</p>
          <p className="mt-2 text-3xl font-black text-[#101828]">
            {categories.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#DCE8FF] bg-white p-5">
          <p className="text-xs font-bold text-[#64748B]">Public pages</p>
          <p className="mt-2 text-3xl font-black text-[#2563EB]">
            {services.length}
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-[24px] border border-[#DCE8FF] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#DCE8FF] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#98A2B3]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search services"
              className="w-full rounded-xl border border-[#DCE8FF] py-3 pr-4 pl-10 text-sm outline-none focus:border-[#2563EB]"
            />
          </div>
          <button
            type="button"
            onClick={openNewService}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-bold text-white hover:bg-[#101828]"
          >
            <Plus className="h-4 w-4" />
            Add service
          </button>
        </div>

        {notice && (
          <div className="mx-4 mt-4 flex items-center gap-2 rounded-xl border border-[#C7DBFF] bg-[#EFF5FF] px-4 py-3 text-sm font-bold text-[#2563EB] sm:mx-5">
            <Check className="h-4 w-4" />
            {notice}
          </div>
        )}

        {loading ? (
          <div className="grid place-items-center px-5 py-16">
            <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#DCE8FF] border-t-[#2563EB]" />
          </div>
        ) : (
          <div className="divide-y divide-[#EDF2FA]">
            {filteredServices.map((service) => (
              <div
                key={service.slug}
                className="flex flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-bold text-[#101828]">
                      {service.title}
                    </h2>
                    <span className="rounded-full bg-[#EFF5FF] px-2.5 py-1 text-[10px] font-bold text-[#2563EB]">
                      {service.category}
                    </span>
                  </div>
                  <p className="mt-1 max-w-2xl truncate text-xs text-[#64748B]">
                    /services/{service.slug}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Link
                    href={`/services/${service.slug}`}
                    target="_blank"
                    className="rounded-xl border border-[#DCE8FF] px-3.5 py-2 text-xs font-bold text-[#475467] hover:bg-[#F5F8FF]"
                  >
                    Preview
                  </Link>
                  <button
                    type="button"
                    onClick={() => openEdit(service)}
                    className="grid h-9 w-9 place-items-center rounded-xl border border-[#DCE8FF] text-[#475467] hover:border-[#93B4FF] hover:text-[#2563EB]"
                    aria-label={`Edit ${service.title}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteService(service)}
                    className="grid h-9 w-9 place-items-center rounded-xl border border-red-100 text-red-500 hover:bg-red-50"
                    aria-label={`Delete ${service.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
            {filteredServices.length === 0 && (
              <div className="px-5 py-14 text-center text-sm text-[#64748B]">
                No services found.
              </div>
            )}
          </div>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-[#101828]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[calc(100vh-2rem)] w-full max-w-2xl overflow-y-auto rounded-[24px] bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#DCE8FF] bg-white px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-bold text-[#2563EB]">
                  {originalSlug ? "Edit service" : "New service"}
                </p>
                <h2 className="mt-1 text-lg font-black text-[#101828]">
                  {originalSlug ? selected.title : "Create service page"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="grid h-9 w-9 place-items-center rounded-xl border border-[#DCE8FF] text-[#64748B]"
                aria-label="Close editor"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-5 px-5 py-6 sm:grid-cols-2 sm:px-6">
              <label className="text-sm font-bold text-[#344054]">
                Service title
                <input
                  value={selected.title}
                  onChange={(event) =>
                    setSelected({
                      ...selected,
                      title: event.target.value,
                      slug: originalSlug
                        ? selected.slug
                        : slugify(event.target.value),
                    })
                  }
                  className="mt-2 w-full rounded-xl border border-[#DCE8FF] px-4 py-3 text-sm font-normal outline-none focus:border-[#2563EB]"
                />
              </label>
              <label className="text-sm font-bold text-[#344054]">
                URL slug
                <input
                  value={selected.slug}
                  onChange={(event) =>
                    setSelected({
                      ...selected,
                      slug: slugify(event.target.value),
                    })
                  }
                  disabled={Boolean(originalSlug)}
                  className="mt-2 w-full rounded-xl border border-[#DCE8FF] px-4 py-3 text-sm font-normal outline-none focus:border-[#2563EB] disabled:bg-[#F5F8FF]"
                />
              </label>
              <label className="text-sm font-bold text-[#344054] sm:col-span-2">
                Category
                <input
                  value={selected.category}
                  onChange={(event) =>
                    setSelected({ ...selected, category: event.target.value })
                  }
                  list="service-categories"
                  className="mt-2 w-full rounded-xl border border-[#DCE8FF] px-4 py-3 text-sm font-normal outline-none focus:border-[#2563EB]"
                />
                <datalist id="service-categories">
                  {categories.map((category) => (
                    <option key={category} value={category} />
                  ))}
                </datalist>
              </label>
              <label className="text-sm font-bold text-[#344054] sm:col-span-2">
                Description
                <textarea
                  value={selected.description}
                  onChange={(event) =>
                    setSelected({
                      ...selected,
                      description: event.target.value,
                    })
                  }
                  rows={4}
                  className="mt-2 w-full resize-y rounded-xl border border-[#DCE8FF] px-4 py-3 text-sm leading-relaxed font-normal outline-none focus:border-[#2563EB]"
                />
              </label>
              <label className="text-sm font-bold text-[#344054]">
                Approach highlights
                <span className="mt-1 mb-2 block text-xs font-normal text-[#98A2B3]">
                  One item per line
                </span>
                <textarea
                  value={selected.highlights.join("\n")}
                  onChange={(event) =>
                    setSelected({
                      ...selected,
                      highlights: linesToArray(event.target.value),
                    })
                  }
                  rows={6}
                  className="w-full resize-y rounded-xl border border-[#DCE8FF] px-4 py-3 text-sm font-normal outline-none focus:border-[#2563EB]"
                />
              </label>
              <label className="text-sm font-bold text-[#344054]">
                Deliverables
                <span className="mt-1 mb-2 block text-xs font-normal text-[#98A2B3]">
                  One item per line
                </span>
                <textarea
                  value={selected.deliverables.join("\n")}
                  onChange={(event) =>
                    setSelected({
                      ...selected,
                      deliverables: linesToArray(event.target.value),
                    })
                  }
                  rows={6}
                  className="w-full resize-y rounded-xl border border-[#DCE8FF] px-4 py-3 text-sm font-normal outline-none focus:border-[#2563EB]"
                />
              </label>
            </div>

            <div className="sticky bottom-0 flex items-center justify-end gap-3 border-t border-[#DCE8FF] bg-white px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-xl border border-[#DCE8FF] px-5 py-3 text-sm font-bold text-[#475467]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveService}
                disabled={
                  saving ||
                  !selected.title.trim() ||
                  !selected.category.trim() ||
                  !selected.description.trim()
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Check className="h-4 w-4" />
                {saving ? "Saving..." : "Save service"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
