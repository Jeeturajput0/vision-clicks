"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const CONTACT = [
  {
    icon: Mail,
    label: "info@thevisionclicks.com",
    href: "mailto:info@thevisionclicks.com",
  },
  {
    icon: Phone,
    label: "+91 707946603",
    href: "tel:+91707946603",
  },
];

// Closing CTA — dark panel with big statement, two buttons and contact details
export default function CTA({
  headingTop = "Ready to Turn Your",
  headingHighlight = "Vision Into Reality?",
  headingPrefix = "",
  description = "Let's build something extraordinary together. Partner with The Vision Clicks to transform your ideas into powerful digital solutions.",
  primaryLabel = "Get Free Consultation",
  secondaryLabel = "View Our Portfolio",
  secondaryHref = "/services",
}: {
  headingTop?: string;
  headingHighlight?: string;
  headingPrefix?: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section aria-label="Call to action" className="relative py-10 sm:py-5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="noise relative overflow-hidden rounded-[2rem] border border-[#DCE8FF] bg-white shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:rounded-[2.5rem]"
        >
          {/* Ambient glows */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-40 right-0 h-[32rem] w-[32rem] rounded-full bg-[#DCE8FF]/70 blur-[130px]" />
            <div className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-[#F5F8FF] blur-[110px]" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/50 to-transparent" />
          </div>

          <div className="relative grid items-center gap-12 p-7 sm:p-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:p-10">
            {/* Left */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#64748B]"
              >
                <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                Your next chapter starts here
              </motion.p>

              <h2 className="font-display mt-3 max-w-2xl text-2xl font-bold leading-[1.03] tracking-[-0.02em] text-[#101828] sm:text-5xl lg:text-[3.6rem]">
                {headingTop}
                {(headingPrefix || headingHighlight) && (
                  <>
                    <br />
                    {headingPrefix}{" "}
                    <span className="text-gradient">{headingHighlight}</span>
                  </>
                )}
              </h2>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-l">
                {description}
              </p>

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="group/btn inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-7 py-4 text-sm font-black text-white shadow-[0_18px_50px_-12px_rgba(198,241,53,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#101828]"
                >
                  {primaryLabel}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </Link>
                <Link
                  href={secondaryHref}
                  className="group/btn inline-flex items-center justify-center gap-2 rounded-full border border-[#DCE8FF] bg-[#F5F8FF] px-7 py-4 text-sm font-bold text-[#101828] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-black/[0.05]"
                >
                  {secondaryLabel}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right — contact panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
              className="relative mx-auto min-h-[280px] w-full max-w-md lg:justify-self-end"
            >
              {/* Concentric circles */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
                {[420, 320, 220].map((size) => (
                  <span
                    key={size}
                    className="absolute rounded-full border border-black/[0.07]"
                    style={{ height: size, width: size }}
                  />
                ))}
                <span className="absolute left-[18%] top-[14%] h-1.5 w-1.5 rounded-full bg-[#2563EB]/70" />
                <span className="absolute right-[20%] top-[38%] h-1.5 w-1.5 rounded-full bg-[#2563EB]/50" />
              </div>

              <div className="relative ml-auto w-full max-w-[280px] border-l border-[#DCE8FF] pl-7">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#64748B]">
                  Start a conversation
                </p>

                <div className="mt-6 space-y-4">
                  {CONTACT.map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      className="group inline-flex items-center gap-2 text-sm font-bold text-[#101828] transition hover:text-[#2563EB] sm:text-[15px]"
                    >
                      {c.label}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ))}
                </div>

                <p className="mt-6 flex max-w-[240px] items-start gap-2 text-[13px] leading-relaxed text-[#64748B]">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                  Shop No. 6, 2nd Floor, Sanjay Place, Agra, Uttar Pradesh, India – 282002
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
