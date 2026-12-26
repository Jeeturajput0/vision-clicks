"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  CloudCog,
  Code2,
  Globe2,
  Megaphone,
  Palette,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import type { ServiceDetail } from "@/data/service-details";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "Software Development": Code2,
  "Web Development": Globe2,
  "Mobile App Development": Smartphone,
  "UI/UX & Creative Design": Palette,
  "AI & Automation": Bot,
  "Cloud & DevOps": CloudCog,
  "IT Consulting & Security": ShieldCheck,
  "Digital Marketing": Megaphone,
};

export default function ServicesExplorer({
  services,
}: {
  services: ServiceDetail[];
}) {
  const categories = Array.from(
    new Set(services.map((service) => service.category)),
  );
  const [activeCategory, setActiveCategory] = useState(categories[0] ?? "");
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const categoryElements = Array.from(
      sectionRef.current.querySelectorAll<HTMLElement>("[data-service-category]"),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveCategory(
            (visible[0].target as HTMLElement).dataset.serviceCategory ?? "",
          );
        }
      },
      {
        rootMargin: "-18% 0px -48% 0px",
        threshold: [0.15, 0.35, 0.55, 0.75],
      },
    );

    categoryElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [categories.length]);

  const scrollToCategory = (category: string) => {
    setActiveCategory(category);
    document
      .getElementById(`service-category-${category.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section ref={sectionRef} className="bg-white pt-4 pb-10 sm:pt-6 sm:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#008C95] uppercase">
          All services
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-[#10243A] sm:text-4xl">
          Choose a service to explore
        </h2>

        <div className="mt-8 grid items-start gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
          <div className="grid gap-2 lg:sticky lg:top-28">
            {categories.map((category, index) => {
              const Icon = CATEGORY_ICONS[category] ?? Code2;
              const active = category === activeCategory;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => scrollToCategory(category)}
                  aria-pressed={active}
                  className={`group flex w-full items-center gap-4 rounded-xl border px-4 py-4 text-left transition-all ${
                    active
                      ? "border-l-4 border-[#80D6D0] border-y-[#D7EEF2] border-r-[#D7EEF2] bg-[#F4F9F9] shadow-sm"
                      : "border-[#D7EEF2] bg-white hover:border-[#80D6D0] hover:bg-[#F4F9F9]"
                  }`}
                >
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors ${
                      active
                        ? "bg-gradient-to-br from-[#006B73] to-[#008C95] text-white"
                        : "bg-[#EDF7F8] text-[#64748B] group-hover:text-[#008C95]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block text-[14px] font-extrabold leading-snug ${
                        active ? "text-[#008C95]" : "text-[#344054]"
                      }`}
                    >
                      {category}
                    </span>
                    <span className="mt-1 block text-xs text-[#64748B]">
                      {services.filter((service) => service.category === category).length}{" "}
                      services
                    </span>
                  </span>
                  <span className="ml-auto font-mono text-[10px] font-bold text-[#98A2B3]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-10">
            {categories.map((category) => {
              const categoryServices = services.filter(
                (service) => service.category === category,
              );
              const Icon = CATEGORY_ICONS[category] ?? Code2;
              const categoryId = `service-category-${category.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;

              return (
                <div
                  key={category}
                  id={categoryId}
                  data-service-category={category}
                  className="scroll-mt-28"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#EDF7F8] text-[#008C95]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#10243A] sm:text-2xl">
                      {category}
                    </h3>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {categoryServices.map((service) => (
                      <article
                        key={service.slug}
                        className="group flex min-h-[230px] flex-col rounded-[20px] border border-[#E0EEEE] bg-white p-5 shadow-[0_16px_40px_-28px_rgba(16,24,40,.25)] transition-all duration-300 hover:-translate-y-1 hover:border-[#80D6D0] hover:shadow-[0_22px_50px_-28px_rgba(14,111,103,.35)]"
                      >
                        <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#006B73] to-[#008C95] text-white shadow-[0_12px_24px_-12px_rgba(37,108,197,.55)]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h4 className="mt-5 text-[17px] font-extrabold leading-snug text-[#344054]">
                          {service.title}
                        </h4>
                        <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-[#64748B]">
                          {service.description.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()}
                        </p>
                        <Link
                          href={`/services/${service.slug}`}
                          className="mt-auto flex items-center justify-between pt-5 text-sm font-extrabold text-[#008C95]"
                        >
                          Know More
                          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#EDF7F8] transition group-hover:bg-[#008C95] group-hover:text-white">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </Link>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
