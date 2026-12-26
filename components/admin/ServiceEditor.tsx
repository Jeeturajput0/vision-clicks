"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Check, LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAdminAuth } from "@/components/admin/AdminShell";
import RichTextEditor from "@/components/admin/RichTextEditor";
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
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function splitLines(value: string) {
  return value.split("\n").map((line) => line.trim()).filter(Boolean);
}

export default function ServiceEditor({ slug }: { slug?: string }) {
  const router = useRouter();
  const { logout } = useAdminAuth();
  const [services, setServices] = useState<ServiceDetail[]>([]);
  const [service, setService] = useState<ServiceDetail>(emptyService);
  const [slugEdited, setSlugEdited] = useState(Boolean(slug));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/admin/services")
      .then(async (response) => {
        if (response.status === 401) {
          await logout();
          throw new Error("Session expired. Please log in again.");
        }
        if (!response.ok) throw new Error("Unable to load service data");
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        const allServices = data.services as ServiceDetail[];
        setServices(allServices);
        if (slug) {
          const existing = allServices.find((item) => item.slug === slug);
          if (!existing) {
            setError("Service not found.");
          } else {
            setService({ ...existing });
          }
        } else {
          setService({
            ...emptyService,
            category: allServices[0]?.category ?? "",
          });
        }
      })
      .catch((cause) => {
        if (active) setError(cause instanceof Error ? cause.message : "Unable to load service data");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [logout, slug]);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    const nextSlug = slug || service.slug || slugify(service.title);
    if (services.some((item) => item.slug === nextSlug && item.slug !== slug)) {
      setError("A service with this URL slug already exists.");
      setSaving(false);
      return;
    }

    const nextService = { ...service, slug: nextSlug };
    const nextServices = slug
      ? services.map((item) => item.slug === slug ? nextService : item)
      : [...services, nextService];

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
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to save service");
      router.push("/admin/services");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to save service");
    } finally {
      setSaving(false);
    }
  }

  const fieldClass = "mt-2 w-full rounded-xl border border-[#D7EEF2] bg-white px-4 py-3 text-sm font-normal text-[#10243A] outline-none focus:border-[#008C95] focus:ring-2 focus:ring-[#008C95]/10";
  const updateLines = (key: "highlights" | "deliverables", value: string) =>
    setService((current) => ({ ...current, [key]: splitLines(value) }));

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link href="/admin/services" className="inline-flex items-center gap-2 text-sm font-bold text-[#64748B] hover:text-[#008C95]">
        <ArrowLeft className="h-4 w-4" /> Back to services
      </Link>
      <header>
        <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#008C95] uppercase">Services</p>
        <h2 className="mt-1 font-display text-3xl font-bold text-[#10243A]">{slug ? "Edit service" : "Add a service"}</h2>
        <p className="mt-1 text-sm text-[#64748B]">Create the service page and describe what your team delivers.</p>
      </header>

      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
      {loading ? (
        <div className="grid min-h-56 place-items-center rounded-2xl border border-[#D7EEF2] bg-white"><LoaderCircle className="h-7 w-7 animate-spin text-[#008C95]" /></div>
      ) : (
        <form onSubmit={save} className="space-y-6 rounded-[24px] border border-[#D7EEF2] bg-white p-5 shadow-sm sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-bold text-[#344054]">
              Service title *
              <input required value={service.title} onChange={(event) => setService((current) => ({
                ...current,
                title: event.target.value,
                slug: slugEdited ? current.slug : slugify(event.target.value),
              }))} className={fieldClass} />
            </label>
            <label className="text-sm font-bold text-[#344054]">
              URL slug *
              <input required value={service.slug} disabled={Boolean(slug)} onChange={(event) => {
                setSlugEdited(true);
                setService((current) => ({ ...current, slug: slugify(event.target.value) }));
              }} className={`${fieldClass} disabled:bg-[#F4F9F9]`} />
            </label>
            <label className="text-sm font-bold text-[#344054] sm:col-span-2">
              Category *
              <input required value={service.category} onChange={(event) => setService((current) => ({ ...current, category: event.target.value }))} list="service-category-options" className={fieldClass} />
              <datalist id="service-category-options">{Array.from(new Set(services.map((item) => item.category))).map((category) => <option key={category} value={category} />)}</datalist>
            </label>
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-[#344054]">Description *</label>
            <RichTextEditor value={service.description} onChange={(description) => setService((current) => ({ ...current, description }))} placeholder="Describe this service..." minHeight="min-h-40" />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-bold text-[#344054]">
              Approach highlights
              <span className="mt-1 mb-2 block text-xs font-normal text-[#98A2B3]">One item per line</span>
              <textarea value={service.highlights.join("\n")} onChange={(event) => updateLines("highlights", event.target.value)} rows={6} className={fieldClass} />
            </label>
            <label className="text-sm font-bold text-[#344054]">
              Deliverables
              <span className="mt-1 mb-2 block text-xs font-normal text-[#98A2B3]">One item per line</span>
              <textarea value={service.deliverables.join("\n")} onChange={(event) => updateLines("deliverables", event.target.value)} rows={6} className={fieldClass} />
            </label>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-[#EEF8F9] pt-5 sm:flex-row sm:justify-end">
            <Link href="/admin/services" className="rounded-xl border border-[#D7EEF2] px-5 py-3 text-center text-sm font-bold text-[#64748B]">Cancel</Link>
            <button type="submit" disabled={saving || loading || !service.title.trim() || !service.category.trim() || !service.description.replace(/<[^>]*>/g, "").trim()} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#008C95] px-5 py-3 text-sm font-bold text-white hover:bg-[#006B73] disabled:cursor-not-allowed disabled:opacity-50">
              <Check className="h-4 w-4" /> {saving ? "Saving..." : "Save service"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
