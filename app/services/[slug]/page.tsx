import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import { getAllServiceDetails, getServiceDetail } from "@/lib/service-store";
import { connection } from "next/server";
import { renderRichText } from "@/lib/rich-text";

export const instant = false;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const services = await getAllServiceDetails();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceDetail(slug);

  if (!service) {
    return { title: "Service | Vision Clicks" };
  }

  return {
    title: `${service.title} | Vision Clicks`,
    description: service.description
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  await connection();
  const { slug } = await params;
  const service = await getServiceDetail(slug);
  const serviceDetails = await getAllServiceDetails();

  if (!service) notFound();

  const related = serviceDetails
    .filter((item) => item.category === service.category && item.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={service.category}
        title={service.title}
        highlight=""
        description={service.description}
        crumb={service.title}
        illustration="service"
      />

      <section className="bg-white py-10 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <div className="rounded-[28px] border border-[#D7EEF2] bg-[#F4F9F9] p-6 sm:p-8">
            <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#008C95] uppercase">
              What we deliver
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#10243A] sm:text-4xl">
              Built for your business needs
            </h2>
            <div
              className="rich-content mt-4 max-w-2xl leading-relaxed text-[#64748B]"
              dangerouslySetInnerHTML={{
                __html: `${renderRichText(service.description)}<p>We combine strategy, design and engineering to deliver a clear, dependable outcome for your team.</p>`,
              }}
            />

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {service.deliverables.map((deliverable) => (
                <div
                  key={deliverable}
                  className="flex items-start gap-3 rounded-2xl border border-white bg-white p-4 text-sm font-bold text-[#344054] shadow-[0_12px_30px_-24px_rgba(16,24,40,.35)]"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#008C95] text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  {deliverable}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] bg-[#10243A] p-6 text-white sm:p-8">
            <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#80D6D0] uppercase">
              Our approach
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">
              From idea to launch
            </h2>
            <div className="mt-7 space-y-4">
              {service.highlights.map((highlight, index) => (
                <div
                  key={highlight}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 font-mono text-xs font-bold text-[#80D6D0]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-bold">{highlight}</p>
                    <p className="mt-1 text-xs text-white/55">
                      Planned, executed and verified with your team.
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#008C95] px-5 py-3.5 text-sm font-bold transition hover:bg-white hover:text-[#10243A]"
            >
              Discuss this service
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-[#F4F9F9] py-10 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#008C95] uppercase">
              Related services
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#10243A]">
              Explore more in {service.category}
            </h2>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group rounded-2xl border border-[#D7EEF2] bg-white p-5 transition hover:-translate-y-1 hover:border-[#80D6D0] hover:shadow-soft"
                >
                  <h3 className="font-bold text-[#10243A]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {item.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#008C95]">
                    View service
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA />
    </>
  );
}
