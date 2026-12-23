"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Clock, Minus, Plus } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { services, allServices, type Service } from "@/data/services";
import { cn } from "@/lib/utils";

// Icon accent colors sampled from the reference grid
const ICON_ACCENTS = [
  "bg-[#DCE8FF] text-[#2563EB]",
  "bg-[#DCE8FF] text-[#1D4ED8]",
  "bg-[#E0EAFF] text-[#2563EB]",
  "bg-[#DCE8FF] text-[#5B8DEF]",
  "bg-[#DCE8FF] text-[#2563EB]",
  "bg-[#DCE8FF] text-[#1E40AF]",
];

// Click-to-expand service card — click anywhere on the card to reveal full details
function ServiceCard({
  service,
  index,
  open,
  onToggle,
}: {
  service: Service;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const Icon = service.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-gradient-to-br from-white to-[#f6f7f8] transition-all duration-300",
        open
          ? "border-[#2563EB]/50 shadow-[0_28px_56px_-24px_rgb(198_241_53/0.2)]"
          : "border-[#DCE8FF] shadow-[0_14px_36px_-24px_rgb(0_0_0/0.8)] hover:-translate-y-1.5 hover:border-[#2563EB]/30 hover:shadow-[0_28px_56px_-24px_rgb(198_241_53/0.15)]"
      )}
    >
      {/* Clickable header */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-label={`${open ? "Collapse" : "Expand"} ${service.title} details`}
        className="block w-full cursor-pointer p-7 pb-0 text-left"
      >
        <div className="flex items-start justify-between">
          <div
            className={cn(
              "grid h-12 w-12 place-items-center rounded-2xl transition-all duration-300",
              open
                ? "bg-[#2563EB] text-white"
                : `${ICON_ACCENTS[index % ICON_ACCENTS.length]} group-hover:bg-[#101828] group-hover:text-white`
            )}
          >
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-bold text-[#94A3B8]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span
              className={cn(
                "grid h-8 w-8 place-items-center rounded-full transition-all duration-300",
                open ? "rotate-180 bg-[#2563EB] text-white" : "bg-[#DCE8FF]/60 text-[#64748B]"
              )}
            >
              {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            </span>
          </div>
        </div>

        <p className="mt-5 font-mono text-[11px] font-bold tracking-[0.16em] text-[#2563EB] uppercase">
          {service.tagline}
        </p>
        <h3 className="font-display mt-1.5 text-lg font-bold text-[#101828]">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{service.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {service.features.map((f) => (
            <li
              key={f}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8FF] bg-[#DCE8FF]/50 px-2.5 py-1 text-xs font-semibold text-[#64748B]"
            >
              <Check className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>

        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB]">
          {open ? "Show less" : "View details"}
          <ArrowRight
            className={cn(
              "h-4 w-4 transition-transform duration-300",
              open ? "-rotate-90" : "group-hover:translate-x-1.5"
            )}
          />
        </span>
      </button>

      {/* Expandable detail panel */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mx-7 mt-5 rounded-2xl bg-[#DCE8FF]/50 p-5">
              <p className="text-sm leading-relaxed text-[#64748B]">{service.details}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-[13px] font-medium text-[#475467]">
                    <span className="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-[#2563EB]">
                      <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE8FF] pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#64748B]">
                  <Clock className="h-3.5 w-3.5 text-[#2563EB]" />
                  Typical timeline: {service.timeline}
                </span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2.5 text-[13px] font-bold text-white transition hover:bg-[#101828]"
                >
                  Get quote
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-auto p-7 pt-5" aria-hidden="true" />
      {/* bottom accent line */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 bottom-0 h-1 origin-left bg-gradient-to-r from-[#2563EB] via-[#2563EB] to-black/20 transition-transform duration-300",
          open ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        )}
      />
    </motion.article>
  );
}

export default function Services({
  limit,
  showViewAll = false,
  showAll = false,
}: {
  limit?: number;
  showViewAll?: boolean;
  showAll?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const baseItems = showAll ? allServices : services;
  const visibleServices =
    typeof limit === "number" ? baseItems.slice(0, limit) : baseItems;

  return (
    <section id="services" className="scroll-mt-8 py-5 sm:py-5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          // eyebrow="Services"
          title="Click a service to explore"
          highlight="what's inside"
          description="Five core services, one senior team. Tap any card to see deliverables, timelines and what's included."
        />
        <div className="mt-5 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((s, i) => (
            <ServiceCard
              key={s.title}
              service={s}
              index={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
          {/* CTA card */}
          <div className="h-full">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="noise relative flex h-full min-h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#2563EB] p-7 text-white"
            >
              <div aria-hidden="true" className="absolute inset-0">
                <div className="bg-dots-light absolute inset-0 opacity-40" />
                <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-black/10 blur-[80px]" />
                <div className="absolute -right-8 -bottom-16 h-56 w-56 rounded-full bg-[#DCE8FF] blur-[80px]" />
              </div>
              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-3 py-1 font-mono text-[11px] font-bold tracking-[0.16em] text-white uppercase">
                  Custom build
                </span>
                <h3 className="font-display mt-4 text-xl font-bold">
                  Need something <span className="font-accent font-normal text-white">custom?</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Tell us about your idea. We will scope, design and deliver a solution tailored to your business in weeks, not months.
                </p>
              </div>
              <Link
                href="/contact"
                className="relative mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#2563EB] transition hover:bg-[#101828] hover:text-white"
              >
                Get free consultation <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>

        {showViewAll && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-2xl bg-[#2563EB] px-7 py-3.5 text-sm font-bold text-white shadow-[0_18px_40px_-18px_rgb(198_241_53/0.35)] transition hover:bg-[#101828]"
            >
              View all {allServices.length} services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
