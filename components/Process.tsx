"use client";

import { motion } from "framer-motion";
import { Compass, PenTool, Code2, Rocket } from "lucide-react";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    icon: Compass,
    no: "01",
    title: "Discover",
    time: "Week 1",
    text: "Workshops, goals and scope. You get a fixed quote, timeline and prototype plan — no surprises later.",
  },
  {
    icon: PenTool,
    no: "02",
    title: "Design",
    time: "Week 2–3",
    text: "UX flows, UI and clickable prototypes. You review and approve every screen before we build.",
  },
  {
    icon: Code2,
    no: "03",
    title: "Build",
    time: "Week 4+",
    text: "Weekly sprints with live demos, QA on every release and code you own from day one.",
  },
  {
    icon: Rocket,
    no: "04",
    title: "Scale",
    time: "Ongoing",
    text: "Launch, monitor and grow. Analytics, optimisation and support that compound your results.",
  },
];

// How we work — sticky-feel timeline with connecting line
export default function Process() {
  return (
    <section aria-label="Our process" className="relative py-16 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Process"
          title="From idea to launch in"
          highlight="four steps"
          description="A battle-tested process refined over 250+ launches. Transparent at every stage."
        />
        <div className="relative mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* connecting line */}
          <div aria-hidden="true" className="absolute top-16 right-8 left-8 hidden h-px bg-gradient-to-r from-transparent via-[#2563EB]/40 to-transparent lg:block" />
          {steps.map((s, i) => (
            <motion.div
              key={s.no}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-3xl border border-[#DCE8FF] bg-white p-7 shadow-[0_14px_36px_-24px_rgb(0_0_0/0.8)] transition-all hover:-translate-y-2 hover:border-[#2563EB]/30 hover:shadow-[0_28px_56px_-24px_rgb(198_241_53/0.15)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl font-bold text-[#101828]/20 transition-colors group-hover:text-[#2563EB]">
                  {s.no}
                </span>
                <span className="rounded-full bg-[#2563EB] px-3 py-1 font-mono text-[11px] font-bold text-white">
                  {s.time}
                </span>
              </div>
              <div className="relative mt-4 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-lg">
                <s.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-display mt-5 text-lg font-bold text-[#101828]">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
