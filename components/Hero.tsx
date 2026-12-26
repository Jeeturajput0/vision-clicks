
"use client";
import { motion } from "framer-motion";
import Image from "next/image";


import {
  ArrowUpRight,
  Code2,
  Smartphone,
  Palette,
  Bot,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    title: "Web Development",
    desc: "Modern websites & web apps",
    icon: Code2,
    className: "top-0 left-4",
    delay: 0,
  },
  {
    title: "UI/UX Design",
    desc: "Beautiful digital experiences",
    icon: Palette,
    className: "top-28 right-0",
    delay: 0.5,
  },
  {
    title: "Mobile Apps",
    desc: "iOS & Android applications",
    icon: Smartphone,
    className: "top-56 left-0",
    delay: 1,
  },
  {
    title: "AI Solutions",
    desc: "Smart automation & AI",
    icon: Bot,
    className: "bottom-0 right-4",
    delay: 1.5,
  },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F7FBFC]">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-soft opacity-40" />

      <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#B5E8E5]/40 blur-[110px]" />

      <div className="relative mx-auto grid min-h-[650px] max-w-[1440px] items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-16 lg:pb-10 lg:pt-28">

        {/* LEFT CONTENT */}
        <div className="relative z-10">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#008C95]/20 bg-white px-4 py-2 shadow-sm"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#008C95]" />
            <span className="text-xs font-bold tracking-wider text-[#006B73]">
              YOUR TECHNOLOGY PARTNER
            </span>
            <Sparkles size={14} className="text-[#008C95]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-display max-w-2xl text-4xl leading-[1.05] font-black tracking-[-0.055em] text-[#10243A] sm:text-6xl lg:text-[60px]"
          >
            We Build Digital
            <span className="block text-gradient">
              Experiences
            </span>
            That Move
            <span className="font-accent font-normal italic text-[#008C95]">
              {" "}Businesses.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-4 max-w-xl text-base leading-5 text-[#64748B] sm:text-lg"
          >
            We combine strategy, creative design and powerful
            technology to build websites, applications and
            digital solutions that help businesses grow.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-5 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#008C95] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#008C95]/20 transition hover:-translate-y-1 hover:bg-[#006B73]"
            >
              Start a Project
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-[#DCE9ED] bg-white px-7 py-4 text-sm font-bold text-[#10243A] transition hover:border-[#008C95] hover:text-[#008C95]"
            >
              Explore Services
              <ArrowUpRight size={17} />
            </a>
          </motion.div>

          {/* Trust points */}
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            {["Creative Strategy", "Modern Technology", "Growth Focused"].map(
              (item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#008C95]" />
                  <span className="text-xs font-semibold text-[#64748B]">
                    {item}
                  </span>
                </div>
              )
            )}
          </div>
        </div>

        {/* RIGHT FLOATING SERVICE CARDS */}
        <div className="relative mx-auto h-[490px] w-full max-w-[540px]">

          {/* Center glow */}
          <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#80D6D0]/30 blur-[80px]" />

          {/* Center circle */}
          <div className="absolute left-1/2 top-1/2 flex h-48 w-48 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#008C95]/15 bg-white/80 shadow-[0_20px_80px_rgba(0,140,149,0.12)] backdrop-blur-xl">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#006B73] to-[#16B8B0] text-white shadow-lg">
              <Sparkles size={30} />
            </div>
            <Image
              src="/vision-clicks-logo.png"
              alt="Vision Clicks"
              width={180}
              height={52}
              priority
              className="mt-3 h-auto w-[132px] object-contain"
            />
            <p className="text-[10px] font-semibold tracking-widest text-[#008C95]">
              DIGITAL INNOVATION
            </p>
          </div>

          {/* Floating cards */}
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: service.delay,
                }}
                className={`absolute ${service.className} z-10 w-[220px] rounded-2xl border border-white/80 bg-white/90 p-4 shadow-[0_15px_45px_rgba(16,36,58,0.10)] backdrop-blur-xl transition hover:shadow-xl sm:w-[235px]`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E5F7F5] text-[#008C95]">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#10243A]">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-[10px] text-[#64748B]">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Bottom small badge */}
          <div className="absolute bottom-[-12px] left-1/2 -translate-x-1/2 rounded-full border border-[#DCE9ED] bg-white px-5 py-2 shadow-md">
            <p className="text-xs font-bold text-[#008C95]">
              Ideas into Innovation ✦
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
