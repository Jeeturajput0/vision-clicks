"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Code2, Cpu, House, Layers3 } from "lucide-react";

type Props = {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  crumb: string;
  /** Show smooth white → paper fade at bottom. Disable when a strip section follows. */
  trail?: boolean;
  compact?: boolean;
  techIllustration?: boolean;
};

function TechnologyIllustration({
  reduceMotion,
}: {
  reduceMotion: boolean | null;
}) {
  const animate = !reduceMotion;

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto mt-8 flex h-64 w-full max-w-lg items-center justify-center [perspective:1000px] sm:h-72 lg:mt-0 lg:h-80"
    >
      <motion.div
        animate={animate ? { rotate: 360 } : undefined}
        transition={
          animate
            ? { duration: 36, repeat: Infinity, ease: "linear" }
            : undefined
        }
        className="absolute h-52 w-52 rounded-full border border-dashed border-[#008C95]/30 sm:h-64 sm:w-64"
      />
      <div className="absolute h-44 w-44 rounded-full border border-[#80D6D0]/40 sm:h-52 sm:w-52" />

      <motion.div
        animate={
          animate
            ? {
                y: [0, -9, 0],
                rotateY: [-8, 8, -8],
                rotateX: [4, -4, 4],
              }
            : undefined
        }
        transition={
          animate
            ? { duration: 7, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
        style={{ transformStyle: "preserve-3d" }}
        className="relative z-10 w-64 rounded-[26px] border border-white/80 bg-white/85 p-5 shadow-[0_30px_80px_-34px_rgba(16,36,58,.45)] backdrop-blur-xl sm:w-72 sm:p-6"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E5F7F5] px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.16em] text-[#006B73]">
            <Layers3 className="h-3.5 w-3.5" />
            TECH / INSIGHTS
          </span>
          <span className="h-2 w-2 rounded-full bg-[#16B8B0] shadow-[0_0_14px_rgba(22,184,176,.8)]" />
        </div>

        <div className="mt-6 rounded-2xl bg-[#10243A] p-4 text-white shadow-inner">
          <div className="mb-4 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#80D6D0]" />
            <span className="h-2 w-2 rounded-full bg-white/40" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="ml-auto font-mono text-[9px] text-white/45">
              ideas.ts
            </span>
          </div>
          <p className="font-mono text-xs leading-6 text-[#80D6D0]">
            &lt;ideas /&gt;
            <br />
            <span className="text-white/75">design · build · grow</span>
          </p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div
              animate={animate ? { width: ["34%", "78%", "52%"] } : undefined}
              transition={
                animate
                  ? { duration: 5, repeat: Infinity, ease: "easeInOut" }
                  : undefined
              }
              className="h-full rounded-full bg-gradient-to-r from-[#006B73] to-[#16B8B0]"
              style={animate ? undefined : { width: "56%" }}
            />
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={animate ? { y: [0, -7, 0], rotate: [0, 5, 0] } : undefined}
        transition={
          animate
            ? { duration: 5, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
        className="absolute top-8 left-2 z-20 grid h-12 w-12 place-items-center rounded-2xl border border-[#D7EEF2] bg-white text-[#008C95] shadow-lg sm:left-7"
      >
        <Code2 className="h-5 w-5" />
      </motion.div>

      <motion.div
        animate={animate ? { y: [0, 8, 0], rotate: [0, -6, 0] } : undefined}
        transition={
          animate
            ? { duration: 6, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
        className="absolute right-1 bottom-8 z-20 grid h-14 w-14 place-items-center rounded-2xl border border-[#D7EEF2] bg-white text-[#006B73] shadow-lg sm:right-6"
      >
        <Cpu className="h-6 w-6" />
      </motion.div>
    </div>
  );
}

// Clean paper page hero with breadcrumb — shared by all sub-pages
export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  crumb,
  trail = true,
  compact = false,
  techIllustration = false,
}: Props) {
  const reduceMotion = useReducedMotion();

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

        <div
          className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
            techIllustration
              ? "grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]"
              : ""
          }`}
        >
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
          {techIllustration && (
            <TechnologyIllustration reduceMotion={reduceMotion} />
          )}
        </div>
      </section>
      {trail && (
        <div aria-hidden="true" className="h-10 bg-white" />
      )}
    </>
  );
}
