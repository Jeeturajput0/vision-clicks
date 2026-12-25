"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  Code2,
  MapPin,
  MoveUpRight,
  Sparkles,
} from "lucide-react";

const principles = [
  {
    icon: Sparkles,
    title: "Thoughtful by design",
    detail: "Clear decisions before the first line of code.",
  },
  {
    icon: Code2,
    title: "Built to last",
    detail: "Modern engineering that can grow with you.",
  },
  {
    icon: BadgeCheck,
    title: "People first",
    detail: "A close, senior team from kickoff to launch.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#F5F8FF] py-20 sm:py-28 lg:py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-soft opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-8rem] h-[28rem] w-[28rem] rounded-full bg-[#DCE8FF]/70 blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-2">
        <div className="flex items-center gap-3 font-mono text-[10px] font-bold tracking-[0.2em] text-[#64748B] uppercase">
          <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
          A little about us
          <span className="ml-1 h-px w-12 bg-[#2563EB]/45" />
          <span>Est. 2014</span>
        </div>

        <div className="mt-4 grid items-end gap-8 lg:grid-cols-[1.2fr_.8fr] lg:gap-2">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display max-w-2xl text-3xl leading-[1] font-black tracking-[-0.05em] text-[#101828] sm:text-4xl lg:text-6xl"
          >
            <span className="block">Good ideas</span>
            <span className="block">deserve</span>
            <span className="block font-accent font-normal text-[#2563EB] italic">
              great engineering.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.12 }}
           className="max-w-md pb-1 text-base leading-relaxed text-[#475467] sm:text-base lg:justify-self-end"
          >
            We started in Agra with a simple belief: technology should make
            ambitious work possible. Today, we bring strategy, design and
            engineering together to build products businesses can rely on.
          </motion.p>
        </div>

        <div className="mt-9 grid gap-8 lg:mt-16 lg:grid-cols-[.9fr_1.1fr] lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55 }}
              className="grid grid-cols-2 border-y border-[#101828]/12 py-5"
            >
              <div className="pr-4">
                <p className="font-display text-4xl font-black tracking-[-0.06em] text-[#101828] sm:text-4xl">
                  2014
                </p>
                <p className="mt-1 text-xs font-semibold text-[#64748B] sm:text-sm">
                  Where our story began
                </p>
              </div>
              <div className="border-l border-[#101828]/12 pl-5">
                <p className="flex items-center gap-2 font-display text-xl font-black tracking-[-0.04em] text-[#101828] sm:text-2xl">
                  Agra <MapPin className="h-4 w-4 text-[#2563EB]" />
                </p>
                <p className="mt-1 text-xs font-semibold text-[#64748B] sm:text-sm">
                  Working worldwide
                </p>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="mt-6 max-w-xl text-sm leading-relaxed text-[#64748B] sm:text-base"
            >
              From a small team of developers to a technology partner for
              growing businesses, the work has always been about solving the
              right problem—and doing the details properly.
            </motion.p>

            <div className="mt-8 space-y-3">
              {principles.map((principle, index) => {
                const Icon = principle.icon;
                return (
                  <motion.div
                    key={principle.title}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="group flex items-center gap-4 rounded-2xl border border-[#DCE8FF] bg-white/80 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#93B4FF] hover:shadow-[0_16px_34px_-24px_rgba(16,24,40,.35)] sm:p-5"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#E8EFFF] text-[#2563EB] transition group-hover:bg-[#2563EB] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-extrabold text-[#101828] sm:text-[15px]">
                        {principle.title}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#64748B] sm:text-sm">
                        {principle.detail}
                      </span>
                    </span>
                    <MoveUpRight className="h-4 w-4 shrink-0 text-[#98A2B3] transition group-hover:text-[#2563EB]" />
                  </motion.div>
                );
              })}
            </div>

            <Link
              href="/about"
              className="group mt-8 inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-[#101828] px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
            >
              Read our story
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white/12 transition group-hover:bg-white/20">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 32, rotate: 1.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-h-[420px] sm:min-h-[560px]"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-3 rotate-2 rounded-[2rem] border border-[#2563EB]/75"
            />
            <div className="group absolute inset-0 overflow-hidden rounded-[1.7rem] border border-white shadow-[0_34px_80px_-34px_rgba(16,24,40,.55)]">
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1100&q=80"
                alt="A team working together around a table"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                loading="lazy"
                unoptimized
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101828]/85 via-[#101828]/5 to-[#101828]/10" />

              <div className="absolute top-5 left-5 flex items-center gap-2 rounded-full border border-white/20 bg-[#101828]/35 px-3 py-2 font-mono text-[9px] font-bold tracking-[0.14em] text-white/85 uppercase backdrop-blur-md sm:top-7 sm:left-7">
                <span className="h-1.5 w-1.5 rounded-full bg-[#93B4FF]" />
                The people behind the product
              </div>

              <div className="absolute right-5 bottom-5 left-5 flex flex-col gap-4 rounded-2xl border border-white/20 bg-white/12 p-5 backdrop-blur-xl sm:right-7 sm:bottom-7 sm:left-7 sm:flex-row sm:items-end sm:justify-between sm:p-6">
                <div>
                  <p className="font-mono text-[9px] font-bold tracking-[0.17em] text-white/60 uppercase">
                    From Agra, for everywhere
                  </p>
                  <p className="mt-2 font-display text-2xl font-black tracking-[-0.04em] text-white sm:text-3xl">
                    A close-knit team.
                    <span className="block font-accent font-normal text-[#C7D9FF] italic">
                      A wider point of view.
                    </span>
                  </p>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center self-end rounded-full bg-[#2563EB] text-white shadow-lg sm:self-auto">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
