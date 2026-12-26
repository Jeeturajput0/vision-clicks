import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Values from "@/components/Values";
import CTA from "@/components/CTA";
import { Target, Eye } from "lucide-react";
import StackingBlogCards from "@/components/StackingBlogCards";

export const metadata: Metadata = {
  title: "About Us | Vision Clicks",
  description:
    "Since 2014, Vision Clicks has delivered custom enterprise applications, web and mobile solutions and digital excellence.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Building the Future"
        highlight=" of Technology"
        description="We are a team of passionate developers, designers, and innovators dedicated to creating software solutions that transform businesses and drive success."
        crumb="About"
        trail={false}
        illustration="about"
      />
      <Stats />
      <About />
      {/* Our Mission & Vision */}
      <section aria-label="Our mission and vision" className="relative py-4 sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-[#D7EEF2] bg-white p-5 shadow-[0_14px_36px_-24px_rgb(0_0_0/0.8)]">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#008C95] text-white">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display mt-4 text-xl font-bold text-[#10243A]">
                Our Mission
              </h2>
              <p className="mt-2 leading-relaxed text-[#64748B]">
                To empower businesses with innovative technology solutions that
                drive growth, efficiency, and success in the digital age.
              </p>
            </div>
            <div className="rounded-3xl border border-[#D7EEF2] bg-white p-5 shadow-[0_14px_36px_-24px_rgb(0_0_0/0.8)]">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#008C95] text-white">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display mt-4 text-xl font-bold text-[#10243A]">
                Our Vision
              </h2>
              <p className="mt-2 leading-relaxed text-[#64748B]">
                To be the leading technology partner for businesses worldwide,
                known for our innovation, reliability, and commitment to client
                success.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* <StackingBlogCards /> */}
      <Values />
      <CTA />
    </>
  );
}
