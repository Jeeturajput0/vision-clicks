"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Globe2,
  Layers3,
  MapPin,
  Target,
  Eye,
  Zap,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const journey = [
  { year: "2014", title: "The beginning", text: "Started in Agra with a small team and one clear goal: make great software accessible." },
  { year: "2018", title: "Built for scale", text: "Expanded into enterprise platforms, cloud systems and end-to-end product delivery." },
  { year: "2022", title: "Global reach", text: "Started partnering with founders, businesses and teams across multiple regions." },
  { year: "Today", title: "Still moving forward", text: "A multidisciplinary team shipping modern products with care, clarity and ambition." },
];

export default function AboutExperience() {
  const heroRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const context = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 42,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.15,
      });

      gsap.to(".about-orb", {
        yPercent: 18,
        rotation: 20,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.utils.toArray<HTMLElement>(".about-scroll-reveal").forEach((element) => {
        gsap.from(element, {
          y: 70,
          opacity: 0,
          scale: 0.96,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 82%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".about-parallax").forEach((element) => {
        gsap.to(element, {
          y: -55,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
    }, heroRef);

    return () => context.revert();
  }, []);

  const handleVisualMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!visualRef.current) return;
    const rect = visualRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(visualRef.current, {
      rotateY: x * 8,
      rotateX: y * -8,
      transformPerspective: 1200,
      duration: 0.55,
      ease: "power2.out",
    });
  };

  const resetVisual = () => {
    if (!visualRef.current) return;
    gsap.to(visualRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.7,
      ease: "power3.out",
    });
  };

  return (
    <main className="overflow-hidden bg-[#07111f]">
      <section
        ref={heroRef}
        className="relative min-h-[780px] overflow-hidden border-b border-white/10 pt-32 pb-20 text-white lg:min-h-[820px]"
      >
        <div className="pointer-events-none absolute inset-0 about-hero-grid" />
        <div className="pointer-events-none absolute inset-0 about-hero-glow" />

        <div className="about-orb pointer-events-none absolute top-[18%] right-[7%] h-36 w-36 rounded-full border border-[#89C5CE]/20" />
        <div className="pointer-events-none absolute bottom-[12%] left-[6%] h-24 w-24 rounded-full bg-[#256CC5]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[.88fr_1.12fr] lg:px-12">
          <div className="relative z-10">
            <p className="about-reveal text-[11px] font-black tracking-[0.22em] text-[#89C5CE] uppercase">
              About Vision Clicks
            </p>
            <h1 className="about-reveal mt-5 font-display text-[clamp(3.8rem,7vw,7.2rem)] leading-[0.86] font-black tracking-[-0.075em]">
              BUILT WITH
              <span className="block text-[#89C5CE]">PURPOSE.</span>
            </h1>
            <p className="about-reveal mt-7 max-w-xl text-base leading-relaxed text-[#c1cbe0] sm:text-lg">
              Since 2014, we have helped businesses turn complex ideas into focused,
              reliable and beautifully engineered digital products.
            </p>
            <div className="about-reveal mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#256CC5] px-6 py-4 text-sm font-bold shadow-[0_18px_50px_-16px_rgba(37,99,235,.75)] transition hover:-translate-y-1 hover:bg-white hover:text-[#101828]"
              >
                Build with us
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15 transition group-hover:bg-[#101828] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-3 py-3 text-sm font-bold text-white/70 transition hover:text-white"
              >
                Explore capabilities <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div
            className="relative mx-auto h-[520px] w-full max-w-[680px] perspective-[1200px] sm:h-[580px]"
            onMouseMove={handleVisualMove}
            onMouseLeave={resetVisual}
          >
            <div
              ref={visualRef}
              className="absolute inset-0 preserve-3d will-change-transform"
            >
              <div className="about-parallax absolute inset-[5%] rotate-[4deg] rounded-[32px] border border-white/10 bg-[#0d1d34] shadow-[0_45px_100px_-35px_rgba(0,0,0,.9)]">
                <div className="absolute inset-0 overflow-hidden rounded-[32px]">
                  <Image
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1100&q=80"
                    alt="Vision Clicks team collaborating"
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 90vw, 680px"
                    className="object-cover opacity-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#07111f] via-[#07111f]/20 to-[#256CC5]/25" />
                </div>

                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between rounded-2xl border border-white/15 bg-[#07111f]/75 p-5 backdrop-blur-xl">
                  <div>
                    <p className="text-[10px] font-black tracking-[0.16em] text-[#89C5CE] uppercase">Our studio</p>
                    <p className="mt-1 font-display text-xl font-black">Agra · India</p>
                  </div>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#256CC5]">
                    <MapPin className="h-5 w-5" />
                  </span>
                </div>
              </div>

              <div className="absolute -left-2 top-[10%] z-10 w-[210px] rotate-[-4deg] rounded-2xl border border-white/10 bg-[#0a192c]/95 p-4 shadow-2xl backdrop-blur-xl sm:left-[3%]">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.14em] text-white/45 uppercase">Experience</span>
                  <BadgeCheck className="h-4 w-4 text-[#89C5CE]" />
                </div>
                <p className="mt-3 text-4xl font-black tracking-[-0.06em]">12<span className="text-xl text-[#89C5CE]">+</span></p>
                <p className="mt-1 text-xs text-white/50">years of shipping</p>
              </div>

              <div className="absolute right-0 bottom-[9%] z-10 w-[230px] rotate-[3deg] rounded-2xl border border-white/10 bg-white p-5 text-[#101828] shadow-2xl sm:right-[2%]">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black tracking-[0.14em] text-[#64748b] uppercase">Delivery</span>
                  <Zap className="h-4 w-4 text-[#256CC5]" />
                </div>
                <p className="mt-3 font-display text-2xl font-black">Agile. Clear. Human.</p>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#D7EEF2]">
                  <div className="h-full w-[92%] rounded-full bg-[#256CC5]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F9F9] py-24 text-[#101828] sm:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <div className="about-scroll-reveal">
            <p className="text-[11px] font-black tracking-[0.18em] text-[#256CC5] uppercase">Our story</p>
            <h2 className="mt-4 font-display text-4xl font-black tracking-[-0.055em] sm:text-6xl">
              Small start.<br />Big standard.
            </h2>
          </div>
          <div className="about-scroll-reveal grid gap-5 text-sm leading-relaxed text-[#64748b] sm:text-base">
            <p>
              Vision Clicks began as a focused team of developers who believed
              businesses deserve technology that is powerful, understandable and
              genuinely useful.
            </p>
            <p>
              Today, we bring strategy, design and engineering together to create
              web platforms, mobile products and enterprise systems that move
              organizations forward.
            </p>
          </div>
        </div>
      </section>

      <section className="relative bg-[#07111f] py-24 text-white sm:py-32">
        <div className="pointer-events-none absolute inset-0 about-hero-grid opacity-50" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="about-scroll-reveal max-w-2xl">
            <p className="text-[11px] font-black tracking-[0.18em] text-[#89C5CE] uppercase">Our journey</p>
            <h2 className="mt-4 font-display text-4xl font-black tracking-[-0.055em] sm:text-6xl">
              Progress is the product.
            </h2>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {journey.map((item, index) => (
              <article
                key={item.year}
                className="about-scroll-reveal group relative min-h-[280px] bg-[#0a1728] p-7 transition-colors duration-500 hover:bg-[#10223a]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl font-black text-[#89C5CE]">{item.year}</span>
                  <span className="font-mono text-[10px] text-white/30">0{index + 1}</span>
                </div>
                <h3 className="mt-24 font-display text-xl font-black">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">{item.text}</p>
                <div className="absolute right-7 bottom-7 h-px w-12 bg-[#89C5CE]/40 transition-all group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F9F9] py-24 text-[#101828] sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-5 md:grid-cols-2">
            <article className="about-scroll-reveal relative min-h-[340px] overflow-hidden rounded-[28px] border border-[#D7EEF2] bg-white p-8 shadow-[0_28px_70px_-42px_rgba(16,24,40,.5)] sm:p-10">
              <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-[#256CC5]/8" />
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#EEF8F9] text-[#256CC5]">
                <Target className="h-5 w-5" />
              </span>
              <h2 className="mt-20 font-display text-3xl font-black">Our mission</h2>
              <p className="mt-4 max-w-md leading-relaxed text-[#64748b]">
                Empower businesses with innovative technology that creates growth,
                efficiency and lasting value.
              </p>
            </article>
            <article className="about-scroll-reveal relative min-h-[340px] overflow-hidden rounded-[28px] bg-[#101828] p-8 text-white shadow-[0_28px_70px_-42px_rgba(16,24,40,.8)] sm:p-10">
              <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full border border-[#89C5CE]/15" />
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/10 text-[#89C5CE]">
                <Eye className="h-5 w-5" />
              </span>
              <h2 className="mt-20 font-display text-3xl font-black">Our vision</h2>
              <p className="mt-4 max-w-md leading-relaxed text-white/55">
                Become the trusted technology partner known for invention,
                reliability and meaningful client success.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#07111f] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="about-scroll-reveal relative mx-auto max-w-[1440px] overflow-hidden rounded-[32px] bg-[#256CC5] px-6 py-16 text-white sm:px-12 sm:py-20">
          <Layers3 className="absolute right-[8%] top-1/2 h-52 w-52 -translate-y-1/2 text-white/[0.07]" strokeWidth={0.7} />
          <div className="relative z-10 max-w-3xl">
            <p className="text-[11px] font-black tracking-[0.18em] text-white/65 uppercase">The next chapter</p>
            <h2 className="mt-4 font-display text-4xl font-black tracking-[-0.055em] sm:text-7xl">
              Let&apos;s create what matters.
            </h2>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-black text-[#101828] transition hover:-translate-y-1 hover:bg-[#101828] hover:text-white"
            >
              Start a conversation
              <Globe2 className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        .about-hero-grid {
          background-image:
            linear-gradient(rgba(147, 180, 255, 0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(147, 180, 255, 0.07) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: linear-gradient(to bottom, black 0%, black 72%, transparent 100%);
        }
        .about-hero-glow {
          background:
            radial-gradient(circle at 72% 45%, rgba(37, 99, 235, 0.28), transparent 24%),
            radial-gradient(circle at 18% 18%, rgba(93, 143, 239, 0.10), transparent 22%);
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .perspective\\[1200px\\] {
          perspective: 1200px;
        }
      `}</style>
    </main>
  );
}
