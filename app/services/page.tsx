import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServicesExplorer from "@/components/ServicesExplorer";
import Technologies from "@/components/Technologies";
import CTA from "@/components/CTA";
import { getAllServiceDetails } from "@/lib/service-store";
import { connection } from "next/server";

export const instant = false;

export const metadata: Metadata = {
  title: "Services | Vision Clicks",
  description:
    "Web development, mobile apps, custom software, UI/UX, e-commerce, cloud, AI automation, digital marketing and more — nine services, one senior team.",
};

export default async function ServicesPage() {
  await connection();
  const serviceDetails = await getAllServiceDetails();

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Capabilities across"
        highlight="the full journey"
        description="Design, engineering, cloud and growth — one senior team covering your full product journey."
        crumb="Services"
        compact
        trail={false}
        illustration="services"
      />
      <ServicesExplorer services={serviceDetails} />
      <Technologies />
      <CTA />
    </>
  );
}
