"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, MessageCircle } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/data/faq-details";

// FAQ accordion — answers objections before the call
export default function FAQ({
  items,
  showHeading = true,
}: {
  items: FaqItem[];
  showHeading?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-label="Frequently asked questions" className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <SectionHeading
            eyebrow="FAQ"
            title="Questions?"
            highlight="Answered."
            description="Everything clients usually ask before starting. Something else on your mind?"
          />
        )}
        {items.length === 0 ? (
          <div className="rounded-[1.75rem] border border-dashed border-[#C7DBFF] bg-[#F5F8FF] px-6 py-14 text-center text-sm text-[#64748B]">
            No FAQs published yet. Please check back soon.
          </div>
        ) : (
          <div className="overflow-hidden rounded-[1.75rem] border border-[#DCE8FF] bg-white shadow-[0_14px_36px_-24px_rgb(0_0_0/0.8)]">
            {items.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={`${i}-${f.question}`} className={cn(i > 0 && "border-t border-[#DCE8FF]")}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-[#F5F8FF] sm:px-8"
                  >
                    <span className="font-display text-[15px] font-bold text-[#101828] sm:text-base">
                      {f.question}
                    </span>
                    <span
                      className={cn(
                        "grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300",
                        isOpen ? "rotate-45 bg-[#2563EB] text-white" : "bg-[#DCE8FF]/60 text-[#64748B]"
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm leading-relaxed text-[#64748B] sm:px-8 sm:text-[15px]">
                          {f.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
        <p className="mt-6 text-center text-sm text-[#64748B]">
          Still curious?{" "}
          <Link href="/contact" className="inline-flex items-center gap-1 font-bold text-[#2563EB] hover:text-[#101828]">
            <MessageCircle className="h-4 w-4" /> Ask us anything
          </Link>
        </p>
      </div>
    </section>
  );
}
