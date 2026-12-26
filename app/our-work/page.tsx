import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Work from "@/components/Work";
import CTA from "@/components/CTA";
import StackingBlogCards from "@/components/StackingBlogCards";

export const metadata: Metadata = {
  title: "Our Work | Vision Clicks",
  description:
    "Explore selected digital products, web platforms, mobile apps and software experiences from Vision Clicks.",
};

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Ideas built into"
        highlight="real impact"
        description="Explore digital products and platforms designed to solve real business challenges."
        crumb="Our Work"
        compact
        trail={false}
        illustration="work"
      />
      <Work />
      <StackingBlogCards />
      <CTA />
    </>
  );
}