
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

// Small blue square
function Square({ className = "" }: { className?: string }) {
  return (
    <span
      className={`h-2 w-2 shrink-0 rounded-[2px] bg-[#2563EB] ${className}`}
    />
  );
}

// Auto sliding layered image card
function PhotoCard({
  images,
  alt,
  badge,
  title,
  caption,
  className = "",
  preload = false,
}: {
  images: string[];
  alt: string;
  badge: string;
  title: string;
  caption: string;
  className?: string;
  preload?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className={`relative isolate pb-2 pr-3 ${className}`}>

      {/* Background stacked card layers */}
      <div className="absolute inset-y-2 right-0 w-[97%] rounded-2xl border border-[#DCE8FF] bg-white shadow-md" />

      <div className="absolute inset-y-1 right-1.5 w-[98%] rounded-2xl border border-[#DCE8FF] bg-white" />

      {/* Main card */}
      <article className="relative overflow-hidden rounded-2xl border border-[#DCE8FF] bg-white shadow-[0_24px_50px_-25px_rgba(16,24,40,0.35)]">

        {/* Image section */}
        <div className="relative h-40 overflow-hidden sm:h-44">

          {/* Sliding image */}
          <AnimatePresence initial={false}>
            <motion.div
              key={activeIndex}
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: 0.8,
                ease: [0.76, 0, 0.24, 1],
              }}
              className="absolute inset-0"
            >
              <Image
                src={images[activeIndex]}
                alt={alt}
                fill
                sizes="(max-width: 1024px) 50vw, 280px"
                preload={preload && activeIndex === 0}
                unoptimized
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Image gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#101828]/75 via-[#101828]/10 to-transparent"
          />

          {/* Category badge */}
          <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-md bg-[#101828]/80 px-2 py-1 text-[10px] font-bold text-white backdrop-blur">
            <Square />
            {badge}
          </span>

          {/* Image title */}
          <h3 className="absolute bottom-3 left-3 z-10 max-w-[90%] font-display text-lg font-bold leading-tight text-white sm:text-xl">
            {title}
          </h3>

          {/* Slider indicators */}
          <div className="absolute right-3 top-3 z-10 flex gap-1">
            {images.map((_, index) => (
              <span
                key={index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-5 bg-white"
                    : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

        {/* White caption area */}
        <div className="flex min-h-[76px] items-center bg-white p-4">
          <p className="text-xs font-semibold leading-snug text-[#101828] sm:text-sm">
            {caption}
          </p>
        </div>
      </article>
    </div>
  );
}

// Dark information card
function DarkCard({
  kicker,
  title,
  rows,
  footer,
  className = "",
}: {
  kicker: string;
  title: string;
  rows: { label: string; value: string }[];
  footer: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl bg-[#101828] p-4 text-white shadow-[0_24px_50px_-28px_rgb(16_24_40/0.7)] sm:p-5 ${className}`}
    >
      <p className="flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-white/70 sm:text-[10px]">
        <Square />
        {kicker}
      </p>

      <h3 className="mt-3 font-display text-base font-bold leading-tight sm:text-xl">
        {title}
      </h3>

      <dl className="mt-4 space-y-2.5 border-t border-white/10 pt-3 text-[10px] sm:text-xs">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-2"
          >
            <dt className="text-white/55">{row.label}</dt>

            <dd className="flex items-center gap-1 font-bold text-white">
              <Check className="h-3 w-3 shrink-0 text-[#93B4FF]" />
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 flex items-center gap-1.5 border-t border-white/10 pt-3 text-[10px] font-medium text-white/70 sm:text-xs">
        <Check className="h-3 w-3 shrink-0 text-[#93B4FF]" />
        {footer}
      </p>
    </div>
  );
}

// Main Hero Section
export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F5F8FF] pt-32 pb-16 sm:pt-36 lg:pt-28 lg:pb-20"
    >
      {/* Fine grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(16,24,40,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,24,40,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 78%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">

        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-10">

          {/* LEFT SIDE */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-display text-[2.6rem] font-bold leading-[0.98] tracking-[-0.035em] text-[#101828] sm:text-6xl lg:text-[4rem]"
            >
              India&apos;s{" "}
              <span className="relative inline-block">
                Award-Winning
              </span>{" "}
              Software
              <br />
              Development
              <br />
              Company
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-7 max-w-xl text-base leading-relaxed text-[#475467] sm:text-lg"
            >
              Web and mobile software for brands and creators, and for
              enterprise, government and industry. Our in-house team designs,
              builds and modernises your platform.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-7 py-4 text-sm font-bold text-white shadow-[0_16px_36px_-16px_rgb(37_99_235/0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#101828]"
              >
                Book a free consultation

                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <p className="text-sm leading-snug text-[#64748B]">
                Free 45-minute discovery call
                <br />
                Video or in person in Agra
              </p>
            </motion.div>
          </div>

          {/* RIGHT SIDE — LAYERED IMAGE COLLAGE */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[560px] lg:max-w-none"
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-4">

              {/* LEFT COLUMN */}
              <div className="flex flex-col gap-3 pt-8 sm:gap-4 sm:pt-12">

                <PhotoCard
                  images={[
                    "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=640&q=70",
                    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=640&q=70",
                    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=640&q=70",
                    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=640&q=70",
                  ]}
                  alt="Software development team"
                  badge="Web platform"
                  title="Education & courses"
                  caption="Sell what you know, under your own brand."
                  preload
                  className="-rotate-1"
                />

                <DarkCard
                  kicker="Founders & teams"
                  title="Your knowledge. Your business."
                  rows={[
                    { label: "MVPs", value: "Built in" },
                    { label: "Delivery", value: "Weekly" },
                  ]}
                  footer="You own the code and data"
                  className="-mt-6 ml-3 z-10 rotate-1 sm:-mt-8"
                />
              </div>

              {/* RIGHT COLUMN */}
              <div className="flex flex-col gap-3 sm:gap-4">

                <DarkCard
                  kicker="Enterprise systems"
                  title="One platform. No silos."
                  rows={[
                    { label: "Workflows", value: "Automated" },
                    { label: "Data & payments", value: "Secured" },
                    { label: "Uptime", value: "99.99%" },
                  ]}
                  footer="Built for scale and compliance"
                  className="mr-3 rotate-1"
                />

                <PhotoCard
                  images={[
                    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=640&q=70",
                    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=640&q=70",
                    "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=640&q=70",
                    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=640&q=70",
                  ]}
                  alt="Business analytics dashboard"
                  badge="Cloud platform"
                  title="Healthcare"
                  caption="Billing your finance team can reconcile."
                  className="-mt-6 -rotate-1 sm:-mt-8"
                />
              </div>
            </div>

            {/* Carousel dots */}
            <div
              aria-hidden="true"
              className="mt-8 flex items-center justify-center gap-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#101828]/20" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#101828]/20" />
              <span className="h-1.5 w-6 rounded-full bg-[#101828]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#101828]/20" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
