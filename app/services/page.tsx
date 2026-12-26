import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Services from "@/components/Services";
import Technologies from "@/components/Technologies";
import CTA from "@/components/CTA";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
  const categories = Array.from(
    new Set(serviceDetails.map((service) => service.category))
  );

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Capabilities across"
        highlight="the full journey"
        description="Design, engineering, cloud and growth — one senior team covering your full product journey."
        crumb="Services"
      />
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#2563EB] uppercase">
            All services
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-[#101828] sm:text-4xl">
            Choose a service to explore
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {categories.map((category, categoryIndex) => (
              <div
                key={category}
                className="rounded-2xl border border-[#DCE8FF] bg-[#F5F8FF] p-5"
              >
                <div className="flex items-start gap-2">
                  <span className="font-mono text-[10px] font-bold text-[#2563EB]">
                    {String(categoryIndex + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-sm font-extrabold text-[#101828]">
                    {category}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2 border-l border-[#C7DBFF] pl-4">
                  {serviceDetails
                    .filter((service) => service.category === category)
                    .map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="group flex items-center justify-between gap-2 text-xs leading-snug text-[#64748B] transition hover:text-[#2563EB]"
                        >
                          {service.title}
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Services showAll />
      <Technologies />
      <CTA />
    </>
  );
}
