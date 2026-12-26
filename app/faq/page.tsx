import type { Metadata } from "next";
import { connection } from "next/server";
import PageHero from "@/components/PageHero";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import { getAllFaqs } from "@/lib/faq-store";

export const instant = false;

export const metadata: Metadata = {
  title: "FAQ | Vision Clicks",
  description:
    "Answers to common questions about working with Vision Clicks — pricing, timelines, ownership, technology, support and more.",
};

export default async function FAQPage() {
  await connection();
  const faqs = await getAllFaqs();

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked"
        highlight="Questions"
        description="Everything you need to know about working with Vision Clicks — from pricing and timelines to ownership and ongoing support."
        crumb="FAQ"
        illustration="faq"
      />
      <FAQ items={faqs} showHeading={false} />
      <CTA />
    </>
  );
}
