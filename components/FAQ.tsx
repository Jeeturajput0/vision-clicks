
"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

import {
  Plus,
  ArrowUpRight,
  MessageCircle,
  Headphones,
  ShieldCheck,
  Zap,
  Sparkles,
  Code2,
  HelpCircle,
} from "lucide-react";

import type { FaqItem } from "@/data/faq-details";

export default function FAQ({
  items,
  showHeading = true,
}: {
  items: FaqItem[];
  showHeading?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(0);

  const benefits = [
    {
      icon: Zap,
      title: "Quick Responses",
      desc: "Clear answers",
    },
    {
      icon: ShieldCheck,
      title: "Transparent Process",
      desc: "No hidden surprises",
    },
    {
      icon: Headphones,
      title: "Dedicated Support",
      desc: "Here to help",
    },
  ];

  return (
    <section
      aria-label="Frequently asked questions"
      className="relative isolate overflow-x-clip bg-[#F7FBFC] py-16 sm:py-20 lg:py-4"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-soft opacity-30" />

      <div className="absolute -top-32 left-0 h-80 w-80 rounded-full bg-[#B5E8E5]/30 blur-[100px]" />

      <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-[#D9F3F2]/40 blur-[100px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">

        {/* Section Heading */}
        {showHeading && (
          <div className="mb-12 text-center">          
            <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-[#10243A] sm:text-4xl lg:text-5xl">
              Everything You Need
              <span className="block text-[#008C95]">
                To Know.
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-5 text-[#64748B] sm:text-base">
              Find answers about our services, development process,
              pricing and everything you need to start your next
              digital project with confidence.
            </p>
          </div>
        )}

        {/* Main Layout */}
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">

          {/* LEFT STICKY SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative self-start lg:sticky lg:top-24"
          >
            {/* Support Visual */}
            <div className="relative overflow-hidden rounded-[2rem] border border-[#D7EEF2] bg-gradient-to-br from-[#DDF6F3] via-white to-[#EAF5FC] p-7 sm:p-9">

              {/* Decorative shapes */}
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[25px] border-[#008C95]/10" />

              <div className="absolute bottom-0 left-0 h-36 w-36 rounded-full bg-[#80D6D0]/30 blur-3xl" />

              <div className="relative z-10">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#006B73] to-[#16B8B0] text-white shadow-lg shadow-[#008C95]/20">
                  <MessageCircle size={27} />
                </div>

                <h3 className="mt-7 max-w-sm font-display text-3xl font-black leading-tight text-[#10243A] sm:text-4xl">
                  Got a Question?
                  <span className="block text-[#008C95]">
                    We're Here to Help.
                  </span>
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-[#64748B]">
                  From your first idea to the final launch,
                  our team is here to guide you through every
                  step of your digital journey.
                </p>

                {/* Illustration */}
                <div className="relative mt-9 flex h-48 items-center justify-center">

                  <div className="absolute h-44 w-44 rounded-full bg-[#80D6D0]/30" />

                  <div className="absolute h-36 w-36 rounded-full border border-dashed border-[#008C95]/30" />

                  
{/* FAQ MAN IMAGE */}
<div className="relative mt-9 flex h-56 items-center justify-center overflow-hidden">

  {/* Soft Background Circle */}
  <div className="absolute h-52 w-52 rounded-full bg-[#80D6D0]/20 blur-2xl" />

  <div className="absolute h-48 w-48 rounded-full border border-dashed border-[#008C95]/20" />

  {/* Your FAQ Illustration */}
  <motion.img
    src="/faq/faqman.png"
    alt="Help and support illustration"
    animate={{ y: [0, -8, 0] }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="relative z-10 h-52 w-full object-contain"
  />

</div>


                  <div className="absolute right-[12%] top-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white bg-white text-[#008C95] shadow-lg">
                    <Code2 size={21} />
                  </div>

                  <div className="absolute bottom-4 left-[12%] flex h-11 w-11 items-center justify-center rounded-xl border border-white bg-white text-[#008C95] shadow-lg">
                    <Sparkles size={21} />
                  </div>

                  <div className="absolute bottom-3 right-[12%] h-3 w-3 rounded-full bg-[#16B8B0]" />

                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
              {benefits.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#DCE9ED] bg-white p-3 text-center shadow-sm"
                  >
                    <Icon
                      size={22}
                      className="mx-auto text-[#008C95]"
                    />

                    <h4 className="mt-2 text-[11px] font-bold text-[#10243A] sm:text-xs">
                      {item.title}
                    </h4>

                    <p className="mt-1 hidden text-[10px] text-[#64748B] sm:block">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

          </motion.div>

          {/* RIGHT SCROLLING FAQ SIDE */}
          <div className="space-y-3">

            {items.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#BCDFE4] bg-white px-6 py-14 text-center text-sm text-[#64748B]">
                No FAQs published yet. Please check back soon.
              </div>
            ) : (
              items.map((f, i) => {
                const isOpen = open === i;

                return (
                  <motion.div
                    key={`${i}-${f.question}`}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: i * 0.07,
                    }}
                    className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? "border-[#008C95]/30 bg-white shadow-[0_15px_40px_rgba(0,140,149,0.10)]"
                        : "border-[#DCE9ED] bg-white/80 hover:border-[#008C95]/30 hover:shadow-md"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition sm:px-6 ${
                        isOpen
                          ? "bg-gradient-to-r from-[#006B73] to-[#008C95] text-white"
                          : "text-[#10243A]"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-4">

                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                            isOpen
                              ? "bg-white/15 text-white"
                              : "bg-[#E5F7F5] text-[#008C95]"
                          }`}
                        >
                          {i === 0 ? (
                            <Code2 size={20} />
                          ) : (
                            <HelpCircle size={20} />
                          )}
                        </span>

                        <span className="font-display text-sm font-bold leading-6 sm:text-base">
                          {f.question}
                        </span>
                      </span>

                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 bg-white/15 text-white"
                            : "bg-[#E5F7F5] text-[#008C95]"
                        }`}
                      >
                        <Plus size={18} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{
                            height: 0,
                            opacity: 0,
                          }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          transition={{
                            duration: 0.3,
                            ease: "easeInOut",
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-6 pt-4 sm:px-6">
                            <p className="text-sm leading-7 text-[#64748B] sm:text-[15px]">
                              {f.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            )}

            {/* Contact CTA */}
            <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-[#B5E8E5] bg-gradient-to-r from-[#DDF6F3] to-[#EFF9FC] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#008C95] shadow-sm">
                  <Headphones size={25} />
                </div>

                <div>
                  <h3 className="font-display text-base font-black text-[#10243A]">
                    Still have questions?
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-[#64748B]">
                    Let's discuss your next big idea.
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#008C95] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#008C95]/15 transition hover:-translate-y-1 hover:bg-[#006B73]"
              >
                Contact Us

                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
