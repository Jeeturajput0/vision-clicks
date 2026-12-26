import Hero from "@/components/Hero";
import Link from "next/link";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import WhyChoose from "@/components/WhyChoose";
import Testimonials from "@/components/Testimonials";
import Technologies from "@/components/Technologies";
import TrustedTeams from "@/components/TrustedTeams";
import CTA from "@/components/CTA";
import StackingBlogCards from "@/components/StackingBlogCards";
import RotatingBrandRing from "@/components/RotatingBrandRing";
const logos = [
  "TechCorp",
  "Innovate Labs",
  "DigitalWorks",
  "CloudNova",
];

// Home page — clean paper narrative, ink + teal/royal blue accents
export default function Home() {
  return (
    <>
      <Link
        href="/contact"
        aria-label="Get a quote"
        className="fixed top-1/2 right-0 z-40 hidden -translate-y-1/2 items-center justify-center rounded-l-2xl border border-white/10 bg-[#256CC5] px-3 py-5 text-[13px] font-bold tracking-[0.08em] text-white shadow-[0_16px_40px_-14px_rgba(37,99,235,.75)] transition-colors hover:bg-[#101828] md:flex"
      >
        <span
          className="whitespace-nowrap"
          style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
        >
          Get a Quote
        </span>
      </Link>
      <Hero />
      <Stats /> 
      <TrustedTeams logos={logos} />
      {/* <Work /> */}
      <About />
      <Services limit={8} showViewAll />
      <Process />
      <WhyChoose />
      <RotatingBrandRing/>
      {/* <Engagement /> */}
      <Technologies />
      <Testimonials />
      {/* <FAQ /> */}

      <CTA/>
      
    </>
  );
}
