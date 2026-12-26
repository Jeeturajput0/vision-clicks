"use client";

import { motion } from "framer-motion";

const REPEAT = 4;

export default function TrustedTeams({
  logos = ["TechCorp", "Innovate Labs", "DigitalWorks", "CloudNova", "NextGen"],
}: {
  logos?: string[];
}) {
  // Repeat the logos enough times so one copy is always wider than the
  // viewport. Two identical copies + translate(-50%) = seamless infinite loop.
  const group = Array.from({ length: REPEAT }, () => logos).flat();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.6 }}
    >
      <p className="text-center font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#94A3B8] lg:py-4">
        Trusted by modern teams worldwide
      </p>

      <div className="mt-0.5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        {/* Seamless track: two identical copies, translate 0 -> -50% */}
        <div className="animate-marquee-slow flex w-max [will-change:transform] hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center"
            >
              {group.map((logo, i) => (
                <span
                  key={`${copy}-${logo}-${i}`}
                  className="flex items-center gap-3 pr-8 whitespace-nowrap font-display text-lg font-bold text-[#344054] transition-colors duration-300 hover:text-[#008C95] sm:pr-12"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#008C95]" />
                  {logo}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
