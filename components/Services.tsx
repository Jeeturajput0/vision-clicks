"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Minus,
  Plus,
} from "lucide-react";

import SectionHeading from "./SectionHeading";
import { services, allServices, type Service } from "@/data/services";
import { cn } from "@/lib/utils";

// Service images inside public/services
const SERVICE_IMAGES = [
  "/services/01-custom-software.webp",
  "/services/02-mobile-app.webp",
  "/services/03-enterprise-solutions.webp",
  "/services/04-website-development.webp",
  "/services/05-ecommerce-development.webp",
  "/services/06-digital-marketing.webp",
];

function getServiceImage(title: string, index: number) {
  const name = title.toLowerCase();

  if (name.includes("mobile")) return SERVICE_IMAGES[1];

  if (
    name.includes("enterprise") ||
    name.includes("erp") ||
    name.includes("crm")
  ) {
    return SERVICE_IMAGES[2];
  }

  if (name.includes("e-commerce") || name.includes("ecommerce")) {
    return SERVICE_IMAGES[4];
  }

  if (name.includes("digital marketing")) {
    return SERVICE_IMAGES[5];
  }

  if (
    name.includes("website") ||
    name.includes("web development") ||
    name.includes("web application")
  ) {
    return SERVICE_IMAGES[3];
  }

  if (
    name.includes("custom software") ||
    name.includes("software development")
  ) {
    return SERVICE_IMAGES[0];
  }

  return SERVICE_IMAGES[index % SERVICE_IMAGES.length];
}

// Service Card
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
  const serviceImage = getServiceImage(service.title, index);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className={cn(
        "group relative flex h-[460px] flex-col overflow-hidden rounded-[22px] border border-[#D7EEF2] bg-white shadow-[0_18px_45px_-30px_rgba(16,24,40,.35)] transition-all duration-500",
        open
          ? "border-[#80D6D0] shadow-[0_24px_55px_-28px_rgba(14,111,103,.32)]"
          : "hover:-translate-y-2 hover:border-[#80D6D0] hover:shadow-[0_24px_55px_-28px_rgba(14,111,103,.32)]",
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-label={`${open ? "Collapse" : "Expand"} ${service.title} details`}
        className="relative flex h-full w-full cursor-pointer flex-col overflow-hidden text-left"
      >
        {/* Card header */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-[#008C95] shadow-[0_8px_20px_-10px_rgba(16,24,40,.45)]">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <span className="absolute top-5 right-5 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/90 font-mono text-[10px] font-bold text-[#64748B] shadow-sm">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* REAL SERVICE IMAGE */}
        <div className="relative z-[1] mx-4 mt-4 h-[238px] shrink-0 overflow-hidden rounded-[16px] bg-[#EDF7F8]">
          <Image
            src={serviceImage}
            alt={service.title}
            fill
            sizes="(max-width: 768px) 90vw, 340px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10243A]/20 via-transparent to-transparent" />
        </div>

        {/* Card title and footer */}
        <div className="relative z-[2] mt-auto px-5 pb-5">
          <p className="mb-2 text-[10px] font-bold tracking-[0.16em] text-[#008C95] uppercase">
            {service.tagline}
          </p>
          <h3 className="max-w-[290px] text-[21px] leading-[1.12] font-black tracking-[-0.025em] text-[#10243A]">
            {service.title}
          </h3>

          <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#64748B]">
            {service.description}
          </p>

          <div className="mt-4 flex items-center justify-between border-t border-[#E7F1F3] pt-3">
            <span className="text-xs font-bold text-[#64748B]">Explore service</span>

            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#EDF7F8] text-[#008C95] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#008C95] group-hover:text-white">
              {open ? (
                <Minus className="h-4 w-4" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
            </span>
          </div>
        </div>
      </button>

      {/* Expanded service details */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-x-0 bottom-0 z-20 max-h-[78%] overflow-y-auto rounded-t-[24px] border-t border-white/15 bg-[#F4F9F9] p-6 text-[#10243A]"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm leading-relaxed text-[#64748B]">
                {service.details}
              </p>

              <button
                type="button"
                onClick={onToggle}
                className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full bg-[#10243A] text-white"
                aria-label={`Close ${service.title} details`}
              >
                <Minus className="h-4 w-4" />
              </button>
            </div>

            <ul className="mt-4 grid gap-2">
              {service.deliverables.map((deliverable) => (
                <li
                  key={deliverable}
                  className="flex items-start gap-2 text-[13px] font-medium text-[#64748B]"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#008C95]" />
                  {deliverable}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center justify-between border-t border-[#D7EEF2] pt-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#64748B]">
                <Clock className="h-3.5 w-3.5 text-[#008C95]" />
                {service.timeline}
              </span>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#008C95] px-4 py-2.5 text-[13px] font-bold text-white"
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

// Custom project CTA card
function CustomBuildCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="noise relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl bg-[#008C95] p-7 text-white"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="bg-dots-light absolute inset-0 opacity-40" />
        <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-black/10 blur-[80px]" />
        <div className="absolute -right-8 -bottom-16 h-56 w-56 rounded-full bg-[#D7EEF2] blur-[80px]" />
      </div>

      <div className="relative">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-3 py-1 font-mono text-[11px] font-bold tracking-[0.16em] text-white uppercase">
          Custom build
        </span>

        <h3 className="font-display mt-4 text-xl font-bold">
          Need something{" "}
          <span className="font-accent font-normal text-white">custom?</span>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-white/75">
          Tell us about your idea. We will scope, design and deliver a solution
          tailored to your business in weeks, not months.
        </p>
      </div>

      <Link
        href="/contact"
        className="relative mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#008C95] transition hover:bg-[#10243A] hover:text-white"
      >
        Get free consultation
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    </motion.div>
  );
}

// Main Services Section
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

  // Scroll-controlled horizontal cards
  useEffect(() => {
    if (!isStickyHorizontal) return;

    const section = sectionRef.current;
    const viewport = trackViewportRef.current;
    const track = trackRef.current;

    if (!section || !viewport || !track) return;

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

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
        1,
      );

      const progress = Math.min(
        1,
        Math.max(0, (window.scrollY - sectionTop) / scrollableDistance),
      );

      const distance = Math.max(track.scrollWidth - viewport.clientWidth, 0);

      track.style.transform = `translate3d(${-distance * progress}px, 0, 0)`;
    };

    const requestUpdate = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();

    window.addEventListener("scroll", requestUpdate, {
      passive: true,
    });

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

  const toggleService = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className={cn(
        "scroll-mt-8",
        isStickyHorizontal
          ? "relative py-5 md:h-[260vh] md:py-0"
          : "py-5 sm:py-5",
      )}
    >
      <div
        className={cn(
          "mx-auto max-w-7xl px-4 sm:px-6 lg:px-1",
          isStickyHorizontal &&
            "md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:overflow-hidden",
        )}
      >
        {/* Section heading */}
        <SectionHeading
          title="Click a service to explore"
          highlight="what's inside"
          description="Five core services, one senior team. Tap any card to see deliverables, timelines and what's included."
        />

        {isStickyHorizontal ? (
          <>
            {/* Desktop horizontal scroll */}
            <div
              ref={trackViewportRef}
              className=" hidden w-full overflow-hidden md:block"
            >
              <div
                ref={trackRef}
                className="flex w-max items-stretch gap-5 will-change-transform"
              >
                {visibleServices.map((service, index) => (
                  <div key={service.title} className="w-[340px] shrink-0">
                    <ServiceCard
                      service={service}
                      index={index}
                      open={openIndex === index}
                      onToggle={() => toggleService(index)}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile service cards */}
            <div className="mt-5 grid items-stretch gap-5 md:hidden">
              {visibleServices.map((service, index) => (
                <ServiceCard
                  key={service.title}
                  service={service}
                  index={index}
                  open={openIndex === index}
                  onToggle={() => toggleService(index)}
                />
              ))}

              <CustomBuildCard />
            </div>
          </>
        ) : (
          /* Normal responsive grid */
          <div className="mt-5 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service, index) => (
              <ServiceCard
                key={service.title}
                service={service}
                index={index}
                open={openIndex === index}
                onToggle={() => toggleService(index)}
              />
            ))}

            <CustomBuildCard />
          </div>
        )}

        {/* View all button */}
        {showViewAll && (
          <div className="mt-5 flex justify-center">
           <div className="flex flex-wrap items-center gap-4">
            {/* Primary Button */}
            <Link
              href="/services"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#006B73] to-[#008C95] px-9 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-[0_8px_25px_rgba(0,140,149,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,140,149,0.35)]"
            >
              View Full Service Scope
              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            {/* Secondary Button */}
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-[#D7EEF2] bg-white px-9 py-4 text-sm font-bold uppercase tracking-wide text-[#10243A] transition-all duration-300 hover:-translate-y-1 hover:border-[#008C95] hover:text-[#006B73] hover:shadow-lg"
            >
              Request Project Proposal
            </Link>
          </div>
          </div>
        )}
      </div>
    </section>
  );
}
