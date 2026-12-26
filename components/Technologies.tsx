"use client";

import SectionHeading from "./SectionHeading";
import { technologies } from "@/data/technologies";

const names = technologies.map((technology) => technology.name);

function MarqueeRow({
  items,
  direction = "left",
  duration = 45,
}: {
  items: string[];
  direction?: "left" | "right";
  duration?: number;
}) {
  // Repeat the list so one copy is always wider than the viewport.
  // Two identical copies + translate(-50%) = seamless infinite loop.
  const group = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        className={`flex w-max [will-change:transform] hover:[animation-play-state:paused] ${
          direction === "left" ? "animate-marquee" : "animate-marquee-reverse"
        }`}
        style={{ animationDuration: `${duration}s` }}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center"
          >
            {group.map((name, i) => {
              const accent = i % 3 === 1;

              return (
                <span
                  key={`${copy}-${name}-${i}`}
                  className="flex items-center whitespace-nowrap"
                >
                  <span
                    className={
                      accent
                        ? "font-accent px-4 text-3xl text-[#256CC5] sm:px-6 sm:text-4xl md:text-5xl lg:text-6xl"
                        : "font-display px-4 text-2xl font-bold uppercase tracking-tight text-[#101828] sm:px-6 sm:text-3xl md:text-4xl lg:text-5xl"
                    }
                  >
                    {name}
                  </span>

                  <span className="text-xs text-[#256CC5] sm:text-sm" aria-hidden>
                    ✦
                  </span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Technologies() {
  return (
    <section
      aria-label="Technologies we master"
      className="relative overflow-hidden bg-[#F4F9F9] py-16 sm:py-20"
    >
      {/* Fine grid backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(37,99,235,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Large faded orbital circles */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-[#D7EEF2]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full border border-[#D7EEF2]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Built on a modern,"
          highlight="proven stack"
          description="Production-grade frameworks and clouds — chosen for speed, security and scale."
        />
      </div>

      {/* Two marquee rows scrolling in opposite directions */}
      <div className="relative mt-12 space-y-6 sm:mt-14 sm:space-y-8">
        <MarqueeRow items={names} direction="right" duration={60} />
        <MarqueeRow items={[...names].reverse()} direction="left" duration={52} />
      </div>
    </section>
  );
}
