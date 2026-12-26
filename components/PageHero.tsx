"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  ChevronRight,
  Code2,
  Cpu,
  FileText,
  House,
  Layers3,
  Mail,
  MessageCircle,
  Palette,
  Rocket,
  ShieldCheck,
  Target,
  Zap,
} from "lucide-react";

type Illustration =
  | "about"
  | "article"
  | "contact"
  | "faq"
  | "insights"
  | "service"
  | "services"
  | "work";

type Props = {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  crumb: string;
  /** Show smooth white → paper fade at bottom. Disable when a strip section follows. */
  trail?: boolean;
  compact?: boolean;
  illustration?: Illustration;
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

function PageHeroIllustration({
  illustration,
  title,
  eyebrow,
  reduceMotion,
}: {
  illustration: Illustration;
  title: string;
  eyebrow: string;
  reduceMotion: boolean | null;
}) {
  if (illustration === "insights") {
    return <TechnologyIllustration reduceMotion={reduceMotion} />;
  }

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto mt-8 flex h-64 w-full max-w-lg items-center justify-center sm:h-72 lg:mt-0 lg:h-80"
    >
      <motion.div
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 42, repeat: Infinity, ease: "linear" }
        }
        className="absolute h-52 w-52 rounded-full border border-dashed border-[#008C95]/25 sm:h-64 sm:w-64"
      />
      <div className="absolute h-44 w-44 rounded-full border border-[#80D6D0]/40 sm:h-52 sm:w-52" />

      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative z-10 w-64 rounded-[26px] border border-white/80 bg-white/90 p-5 shadow-[0_30px_80px_-34px_rgba(16,36,58,.45)] backdrop-blur-xl sm:w-72 sm:p-6"
      >
        {illustration === "about" && (
          <>
            <div className="flex items-center gap-2 text-[#008C95]">
              <Target className="h-4 w-4" />
              <span className="font-mono text-[10px] font-bold tracking-[0.16em]">
                OUR PURPOSE
              </span>
            </div>
            <h3 className="mt-5 font-display text-2xl font-black leading-tight text-[#10243A]">
              Technology with a human touch.
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#E5F7F5] p-3">
                <ShieldCheck className="h-5 w-5 text-[#008C95]" />
                <p className="mt-2 text-xs font-bold text-[#10243A]">
                  Built on trust
                </p>
              </div>
              <div className="rounded-2xl bg-[#F4F9F9] p-3">
                <Zap className="h-5 w-5 text-[#008C95]" />
                <p className="mt-2 text-xs font-bold text-[#10243A]">
                  Made for impact
                </p>
              </div>
            </div>
          </>
        )}

        {illustration === "contact" && (
          <>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#008C95]">
                LET&apos;S CONNECT
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E5F7F5] text-[#008C95]">
                <MessageCircle className="h-5 w-5" />
              </span>
            </div>
            <h3 className="mt-5 font-display text-2xl font-black leading-tight text-[#10243A]">
              Your next big idea starts with a conversation.
            </h3>
            <div className="mt-5 space-y-2">
              <div className="flex items-center gap-3 rounded-xl border border-[#D7EEF2] p-3">
                <Mail className="h-4 w-4 text-[#008C95]" />
                <span className="text-xs font-semibold text-[#64748B]">
                  Tell us what you have in mind
                </span>
              </div>
              <div className="h-2 w-3/4 rounded-full bg-[#D7EEF2]" />
              <div className="h-2 w-1/2 rounded-full bg-[#E5F7F5]" />
            </div>
          </>
        )}

        {illustration === "faq" && (
          <>
            <div className="flex items-center gap-2 text-[#008C95]">
              <MessageCircle className="h-4 w-4" />
              <span className="font-mono text-[10px] font-bold tracking-[0.16em]">
                QUICK ANSWERS
              </span>
            </div>
            <div className="mt-5 rounded-2xl bg-[#006B73] p-4 text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/60">
                Question
              </p>
              <p className="mt-2 font-display text-lg font-bold">
                How can we help you grow?
              </p>
            </div>
            <div className="mt-3 rounded-2xl border border-[#D7EEF2] bg-white p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#008C95]">
                Answer
              </p>
              <div className="mt-2 space-y-2">
                <div className="h-2 rounded-full bg-[#D7EEF2]" />
                <div className="h-2 w-4/5 rounded-full bg-[#E5F7F5]" />
              </div>
            </div>
          </>
        )}

        {illustration === "article" && (
          <>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E5F7F5] px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.12em] text-[#006B73]">
                <BookOpen className="h-3.5 w-3.5" />
                {eyebrow}
              </span>
              <FileText className="h-5 w-5 text-[#008C95]" />
            </div>
            <h3 className="mt-6 line-clamp-3 font-display text-2xl font-black leading-tight text-[#10243A]">
              {title}
            </h3>
            <div className="mt-5 space-y-2">
              <div className="h-2 rounded-full bg-[#D7EEF2]" />
              <div className="h-2 w-5/6 rounded-full bg-[#E5F7F5]" />
              <div className="h-2 w-2/3 rounded-full bg-[#E5F7F5]" />
            </div>
            <div className="mt-5 flex items-center gap-2 text-xs font-bold text-[#008C95]">
              <BookOpen className="h-4 w-4" />
              Ideas worth sharing
            </div>
          </>
        )}

        {illustration === "services" && (
          <>
            <div className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#008C95]">
              ONE TEAM, EVERY STEP
            </div>
            <h3 className="mt-3 font-display text-xl font-black text-[#10243A]">
              From first sketch to full scale.
            </h3>
            <div className="mt-5 space-y-2">
              {[
                { icon: Palette, label: "Design with clarity" },
                { icon: Code2, label: "Build with care" },
                { icon: Rocket, label: "Launch and grow" },
              ].map(({ icon: Icon, label }, index) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-[#D7EEF2] bg-white p-3"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E5F7F5] text-[#008C95]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-bold text-[#344054]">{label}</span>
                  <span className="ml-auto font-mono text-[10px] text-[#94A3B8]">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {illustration === "service" && (
          <>
            <div className="flex items-center gap-2 text-[#008C95]">
              <Layers3 className="h-4 w-4" />
              <span className="font-mono text-[10px] font-bold tracking-[0.16em]">
                {eyebrow}
              </span>
            </div>
            <h3 className="mt-5 line-clamp-2 font-display text-2xl font-black leading-tight text-[#10243A]">
              {title}
            </h3>
            <div className="mt-5 rounded-2xl bg-[#10243A] p-4 text-white">
              <p className="text-[10px] font-bold tracking-[0.14em] text-[#80D6D0] uppercase">
                Our approach
              </p>
              <div className="mt-3 flex items-center justify-between gap-2">
                {["Discover", "Design", "Deliver"].map((step, index) => (
                  <div key={step} className="text-center">
                    <span className="mx-auto grid h-7 w-7 place-items-center rounded-full bg-white/10 font-mono text-[10px] text-[#80D6D0]">
                      0{index + 1}
                    </span>
                    <span className="mt-2 block text-[9px] font-semibold text-white/70">
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {illustration === "work" && (
          <>
            <div className="flex items-center justify-between rounded-t-xl bg-[#10243A] px-3 py-2">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#FCA5A5]" />
                <span className="h-2 w-2 rounded-full bg-[#FDE68A]" />
                <span className="h-2 w-2 rounded-full bg-[#80D6D0]" />
              </div>
              <span className="font-mono text-[9px] text-white/60">
                SELECTED WORK
              </span>
            </div>
            <div className="rounded-b-xl bg-[#F4F9F9] p-4">
              <div className="grid grid-cols-[1.2fr_.8fr] gap-2">
                <div className="flex h-24 items-end rounded-xl bg-gradient-to-br from-[#006B73] to-[#16B8B0] p-3">
                  <span className="text-xs font-black text-white">
                    Digital products
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="h-11 rounded-xl bg-[#D7EEF2]" />
                  <div className="h-11 rounded-xl bg-[#E5F7F5]" />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-display text-sm font-bold text-[#10243A]">
                  Ideas in action
                </span>
                <span className="rounded-full bg-white px-2.5 py-1 font-mono text-[9px] font-bold text-[#008C95]">
                  01 / 03
                </span>
              </div>
            </div>
          </>
        )}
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
  illustration,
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
            illustration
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
          {illustration && (
            <PageHeroIllustration
              illustration={illustration}
              title={title}
              eyebrow={eyebrow}
              reduceMotion={reduceMotion}
            />
          )}
        </div>
      </section>
      {trail && (
        <div aria-hidden="true" className="h-10 bg-white" />
      )}
    </>
  );
}
