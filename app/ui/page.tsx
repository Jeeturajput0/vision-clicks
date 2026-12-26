import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Premium UI | Vision Clicks",
  description: "Premium Wingspan-inspired interface showcase for Vision Clicks.",
};

export default function UIPage() {
  return (
    <main className="min-h-screen bg-[#07111f] px-5 pt-32 pb-20 text-white sm:px-8">
      <section className="mx-auto max-w-5xl rounded-[32px] border border-white/10 bg-[#0d1d34] p-8 shadow-[0_40px_100px_-50px_rgba(0,0,0,.9)] sm:p-14">
        <p className="text-[11px] font-black tracking-[0.18em] text-[#89C5CE] uppercase">
          Vision Clicks UI
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl font-black leading-[0.92] tracking-[-0.06em] sm:text-7xl">
          Premium digital experiences, built with purpose.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
          A cinematic interface showcase for strategy, design and engineering.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#256CC5] px-6 py-4 text-sm font-black transition hover:-translate-y-1 hover:bg-white hover:text-[#101828]"
        >
          Start a project
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>
    </main>
  );
}
