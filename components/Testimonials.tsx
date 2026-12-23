import { Building2, Quote, Star } from "lucide-react";
import SectionHeading from "./SectionHeading";

type Review = {
  id: number;
  company: string;
  quote: string;
  rating: number;
  reviewer: string;
  initials: string;
};

const reviews: Review[] = [
  {
    id: 1,
    company: "LeasePe",
    quote:
      "From day one, the team understood our vision. They built a platform that our customers actually enjoy using — support is quick, and the codebase is clean. We'd work with them again without hesitation.",
    rating: 5.0,
    reviewer: "Manu Garg",
    initials: "MG",
  },
  {
    id: 2,
    company: "Waggo",
    quote:
      "Our internal tools were a mess. The Vision Clicks team redesigned and rebuilt them in phases without disrupting operations. Reporting that used to take days now runs in minutes.",
    rating: 5.0,
    reviewer: "Arun Gupta",
    initials: "AG",
  },
  {
    id: 3,
    company: "PaperTime",
    quote:
      "We needed a reliable partner for our web and mobile apps. They delivered on time, stayed within budget, and the quality of both design and development exceeded our expectations.",
    rating: 5.0,
    reviewer: "Rahis Khan",
    initials: "RK",
  },
  {
    id: 4,
    company: "My Our Advisor",
    quote:
      "Their approach to requirement gathering and UX made a real difference. The solution they built has reduced support tickets and improved our conversion rates noticeably.",
    rating: 5.0,
    reviewer: "Manish Jadon",
    initials: "MJ",
  },
  {
    id: 5,
    company: "Destiny Tours",
    quote:
      "We wanted one system for bookings, payments, and customer communication. They integrated everything and trained our staff. The result is less manual work and fewer errors.",
    rating: 5.0,
    reviewer: "Chanchal Srivastava",
    initials: "CS",
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-1" aria-label={`${rating} star rating`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < Math.round(rating)
              ? "h-3.5 w-3.5 fill-[#2563EB] text-[#5B8DEF]"
              : "h-3.5 w-3.5 fill-neutral-200 text-neutral-200"
          }
          aria-hidden="true"
        />
      ))}
      <span className="ml-1 text-xs font-extrabold text-[#101828]">
        {rating.toFixed(1)}
      </span>
    </span>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex w-[300px] shrink-0 flex-col rounded-3xl border border-[#DCE8FF] bg-white p-6 shadow-[0_18px_40px_-30px_rgb(0_0_0/0.3)] transition-colors duration-300 hover:border-[#2563EB] sm:w-[360px]">
      <div className="flex items-center justify-between gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#2563EB]">
          <Quote className="h-4 w-4 text-white" aria-hidden="true" />
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8FF] bg-[#F5F8FF] px-3 py-1 text-[11px] font-bold text-[#344054]">
          <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
          {review.company}
        </span>
      </div>

      <div className="mt-4">
        <Stars rating={review.rating} />
      </div>

      <p className="mt-3 line-clamp-3 flex-1 text-[15px] leading-relaxed text-[#64748B]">
        “{review.quote}”
      </p>

      <div className="mt-5 flex items-center gap-2.5 border-t border-[#DCE8FF] pt-4">
        <span
          aria-hidden="true"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#101828] text-[12px] font-black text-[#93B4FF]"
        >
          {review.initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-extrabold text-[#101828]">
            {review.reviewer}
          </p>
          <p className="truncate text-xs font-medium text-[#64748B]">
            {review.company}
          </p>
        </div>
      </div>
    </article>
  );
}

function MarqueeRow({
  items,
  direction = "left",
  duration = 55,
}: {
  items: Review[];
  direction?: "left" | "right";
  duration?: number;
}) {
  // Repeat enough cards that one copy is wider than the viewport.
  // Two identical copies + translate(-50%) = seamless infinite loop.
  const group = [...items, ...items];

  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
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
            className="flex shrink-0 gap-5 pr-5"
          >
            {group.map((review, i) => (
              <ReviewCard key={`${copy}-${review.id}-${i}`} review={review} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      aria-label="Client reviews"
      className="relative overflow-hidden py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Reviews"
          title="Stories our clients"
          highlight="love to tell"
          description="Real experiences from businesses we've designed and built for."
        />
      </div>

      <div className="relative mt-12 space-y-5 sm:mt-14">
        <MarqueeRow items={reviews} direction="right" duration={60} />
        <MarqueeRow items={[...reviews].reverse()} direction="left" duration={52} />
      </div>
    </section>
  );
}
