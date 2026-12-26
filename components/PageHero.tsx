"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, House } from "lucide-react";

type Props = {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  crumb: string;
  /** Show smooth white → paper fade at bottom. Disable when a strip section follows. */
  trail?: boolean;
  compact?: boolean;
};

// Clean paper page hero with breadcrumb — shared by all sub-pages
export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  crumb,
  trail = true,
  compact = false,
}: Props) {
  return (
    <>
      <section
        className={`relative overflow-hidden bg-[#F4F9F9] pt-32 sm:pt-20 ${
          compact ? "pb-5 sm:pb-6" : "pb-16 sm:pb-15"
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="bg-grid-soft absolute inset-0" />
          <div className="absolute -top-32 left-1/2 h-[22rem] w-[46rem] -translate-x-1/2 rounded-full bg-[#D7EEF2]/70 blur-[130px]" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* <motion.nav
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[13px] font-semibold text-[#64748B]"
          >
            <Link
              href="/"
              className="flex items-center gap-1.5 transition hover:text-[#10243A]"
            >
              <House className="h-3.5 w-3.5" />
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#CBD5E1]" />
            <span aria-current="page" className="text-[#10243A]">
              {crumb}
            </span>
          </motion.nav> */}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 max-w-3xl"
          >
            <p className="font-mono text-[11px] font-bold tracking-[0.24em] text-[#008C95] uppercase">
              {eyebrow}
            </p>
            <h1 className="font-display mt-5 text-4xl font-bold tracking-tight text-balance text-[#10243A] sm:text-5xl lg:text-6xl">
              {title} <span className="font-accent font-normal text-gradient">{highlight}</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#64748B] sm:text-lg">
              {description}
            </p>
          </motion.div>
        </div>
      </section>
      {trail && (
        <div aria-hidden="true" className="h-10 bg-white" />
      )}
    </>
  );
}
