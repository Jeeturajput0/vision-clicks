"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Clock, Minus, Plus } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { services, allServices, type Service } from "@/data/services";
import { cn } from "@/lib/utils";

const CARD_PALETTES = [
  "from-[#10264d] via-[#0a1b38] to-[#071225]",
  "from-[#18325f] via-[#102747] to-[#09172d]",
  "from-[#0c2a4d] via-[#091e3a] to-[#071225]",
  "from-[#1a3154] via-[#111f39] to-[#091225]",
  "from-[#10254a] via-[#0c1d38] to-[#091225]",
];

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
  const palette = CARD_PALETTES[index % CARD_PALETTES.length];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className={cn(
        "group relative flex h-[520px] flex-col overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-b shadow-[0_24px_70px_-32px_rgba(3,10,26,0.9)] transition-all duration-500",
        palette,
        open
          ? "border-[#7c9eff]/70"
          : "hover:-translate-y-2 hover:border-[#86a7ff]/50"
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-label={`${open ? "Collapse" : "Expand"} ${service.title} details`}
        className="relative flex h-full w-full cursor-pointer flex-col overflow-hidden text-left"
      >
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:42px_42px]" />
        <div className="absolute top-5 left-5 z-10 flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-white/60 uppercase">
            {service.tagline}
          </span>
        </div>
        <span className="absolute top-5 right-5 z-10 font-mono text-xs font-bold text-white/50">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="relative z-[1] mx-5 mt-16 h-[300px] shrink-0 overflow-hidden rounded-[18px] border border-white/10 bg-[#09182f]/70 shadow-[0_22px_50px_rgba(0,0,0,0.38)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(75,143,255,.30),transparent_28%),radial-gradient(circle_at_20%_80%,rgba(35,109,218,.18),transparent_32%)]" />
          <div className="absolute top-4 left-4 flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-[#69a4ff]/80" />
          </div>
          <div className="absolute top-10 left-5 right-5 flex items-center justify-between">
            <div>
              <div className="h-2 w-24 rounded-full bg-white/20" />
              <div className="mt-2 h-2 w-16 rounded-full bg-white/10" />
            </div>
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#2563EB] text-white shadow-[0_8px_24px_rgba(37,99,235,.55)]">
              <Icon className="h-5 w-5" />
            </div>
          </div>
          <div className="absolute bottom-5 left-5 right-5">
            <div className="grid grid-cols-[1.2fr_.8fr] gap-3">
              <div className="h-40 rounded-xl border border-white/10 bg-white/[0.07] p-3 backdrop-blur-sm">
                <div className="flex h-full items-end gap-2">
                  {[58, 82, 44, 96, 68, 112, 88].map((height, barIndex) => (
                    <span
                      key={barIndex}
                      className="w-full rounded-t-sm bg-gradient-to-t from-[#2563EB] to-[#91b9ff]"
                      style={{ height: `${height * 0.72}px` }}
                    />
                  ))}
                </div>
              </div>
              <div className="flex h-40 flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.07] p-3 backdrop-blur-sm">
                <div className="grid h-16 place-items-center rounded-lg bg-[#2563EB]/25">
                  <div className="h-10 w-10 rounded-full border-[5px] border-[#82aaff] border-r-white/10" />
                </div>
                <div className="space-y-2">
                  <div className="h-2 rounded-full bg-white/20" />
                  <div className="h-2 w-3/4 rounded-full bg-white/10" />
                  <div className="h-2 w-1/2 rounded-full bg-white/10" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-[2] mt-auto px-6 pb-6">
          <h3 className="max-w-[290px] text-[25px] leading-[1.08] font-black tracking-[-0.035em] text-white uppercase">
            {service.title}
          </h3>
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-xs text-white/55">View service</span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white transition-transform duration-300 group-hover:translate-x-1">
              {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            </span>
          </div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 bottom-0 z-20 max-h-[78%] overflow-y-auto rounded-t-[24px] border-t border-white/15 bg-[#f4f7fb] p-6 text-[#101828]"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm leading-relaxed text-[#64748B]">{service.details}</p>
              <button
                type="button"
                onClick={onToggle}
                className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full bg-[#101828] text-white"
                aria-label={`Close ${service.title} details`}
              >
                <Minus className="h-4 w-4" />
              </button>
            </div>
            <ul className="mt-4 grid gap-2">
              {service.deliverables.map((deliverable) => (
                <li key={deliverable} className="flex items-start gap-2 text-[13px] font-medium text-[#475467]">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                  {deliverable}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center justify-between border-t border-[#DCE8FF] pt-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#64748B]">
                <Clock className="h-3.5 w-3.5 text-[#2563EB]" />
                {service.timeline}
              </span>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2.5 text-[13px] font-bold text-white"
              >
                Get quote
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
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
  const sectionRef = useRef<HTMLElement>(null);
  const trackViewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const baseItems = showAll ? allServices : services;
  const visibleServices =
    typeof limit === "number" ? baseItems.slice(0, limit) : baseItems;
  const isStickyHorizontal = typeof limit === "number" && !showAll;

  useEffect(() => {
    if (!isStickyHorizontal) return;

    const section = sectionRef.current;
    const viewport = trackViewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!desktopQuery.matches || reducedMotionQuery.matches) {
        track.style.transform = "";
        return;
      }

      const sectionTop = section.offsetTop;
      const scrollableDistance = Math.max(
        section.offsetHeight - window.innerHeight,
        1
      );
      const progress = Math.min(
        1,
        Math.max(0, (window.scrollY - sectionTop) / scrollableDistance)
      );
      const distance = Math.max(track.scrollWidth - viewport.clientWidth, 0);
      track.style.transform = `translate3d(${-distance * progress}px, 0, 0)`;
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    desktopQuery.addEventListener("change", requestUpdate);
    reducedMotionQuery.addEventListener("change", requestUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      desktopQuery.removeEventListener("change", requestUpdate);
      reducedMotionQuery.removeEventListener("change", requestUpdate);
    };
  }, [isStickyHorizontal, visibleServices.length]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className={cn(
        "scroll-mt-8",
        isStickyHorizontal ? "relative py-5 md:h-[260vh] md:py-0" : "py-5 sm:py-5"
      )}
    >
      <div
        className={cn(
          "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
          isStickyHorizontal && "md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:overflow-hidden"
        )}
      >
        <SectionHeading
          // eyebrow="Services"
          title="Click a service to explore"
          highlight="what's inside"
          description="Five core services, one senior team. Tap any card to see deliverables, timelines and what's included."
        />
        {isStickyHorizontal ? (
          <>
          <div ref={trackViewportRef} className="mt-5 hidden w-full overflow-hidden md:block">
            <div ref={trackRef} className="flex w-max items-stretch gap-5 will-change-transform">
              {visibleServices.map((s, i) => (
                <div key={s.title} className="w-[420px] shrink-0">
                  <ServiceCard
                    service={s}
                    index={i}
                    open={openIndex === i}
                    onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                  />
                </div>
              ))}
              <div className="h-full w-[420px] shrink-0">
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
          </div>
          <div className="mt-5 grid items-stretch gap-5 md:hidden">
            {visibleServices.map((s, i) => (
              <ServiceCard
                key={s.title}
                service={s}
                index={i}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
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
          </>
        ) : (
          <div
            className={cn(
              "mt-5 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3",
              isStickyHorizontal && "md:hidden"
            )}
          >
            {visibleServices.map((s, i) => (
              <ServiceCard
                key={s.title}
                service={s}
                index={i}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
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
        )}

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
