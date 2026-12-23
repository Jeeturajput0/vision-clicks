"use client";

import { motion } from "framer-motion";

type Props = {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "center" | "left";
  dark?: boolean;
};

// Section heading — mono eyebrow with lime dot + serif italic highlight
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl text-left"
      }
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-[#DCE8FF] bg-[#DCE8FF]/50 px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#475467] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-balance text-[#101828] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}{" "}
        {highlight && (
          <span className="font-accent text-gradient">{highlight}</span>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
