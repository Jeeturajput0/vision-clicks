"use client";

import { motion } from "framer-motion";
import { Flame, Lightbulb, BadgeCheck, Users, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

const values = [
  {
    icon: Flame,
    title: "Passion",
    text: "We're passionate about technology and its potential to transform businesses and improve lives.",
    stat: "Outcome first",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    text: "We constantly explore new technologies and methodologies to deliver cutting-edge solutions.",
    stat: "Modern stack",
  },
  {
    icon: BadgeCheck,
    title: "Quality",
    text: "We maintain the highest standards in everything we do, from code quality to customer service.",
    stat: "Zero compromise",
  },
  {
    icon: Users,
    title: "Collaboration",
    text: "We believe in the power of teamwork and work closely with our clients as partners.",
    stat: "Full transparency",
  },
];

// Values — same clean paper theme as WhyChoose (ink icons + volt accents)
export default function Values() {
  return (
    <section aria-label="Our core values" className="relative scroll-mt-28 py-8 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-4 lg:px-8">
        <SectionHeading
          // eyebrow="Our values"
          title="Our"
          highlight="Values"
          description="The principles that guide everything we do and shape our company culture."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="group rounded-3xl border border-[#DCE8FF] bg-white p-6 shadow-[0_14px_36px_-24px_rgb(0_0_0/0.8)] transition-shadow hover:border-[#2563EB]/30 hover:shadow-[0_26px_50px_-22px_rgb(198_241_53/0.12)]"
            >
              <div className="flex items-center justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#2563EB] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <c.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#94A3B8] transition group-hover:text-[#2563EB]" />
              </div>
              <p className="font-display mt-4 font-mono text-[13px] font-bold tracking-wide text-[#2563EB] uppercase">{c.stat}</p>
              <h3 className="font-display mt-1 text-[17px] font-bold text-[#101828]">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{c.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
