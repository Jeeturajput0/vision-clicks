import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WhatWeDo from "@/components/WhatWeDo";
import WhyChoose from "@/components/WhyChoose";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Solutions | Vision Clicks",
  description:
    "Scalable, future-ready digital solutions: custom software, web and mobile apps, and enterprise platforms.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Solutions"
        title="
Client Solutions, Digital Marketing,"
        highlight=" Mobile Apps & More"
        description="From custom software and website development to SEO, SMO, graphic design, and digital marketing—we deliver end-to-end solutions that drive growth and efficiency."
        crumb="Solutions"
      />
      <WhatWeDo />
      <WhyChoose />
      <CTA />
    </>
  );
}
