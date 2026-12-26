import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import CTA from "@/components/CTA";
import { Mail, Phone, MapPin, ArrowUpRight, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Vision Clicks",
  description:
    "Reach Vision Clicks for web development, mobile apps, custom software, UI/UX design and digital solutions. Sanjay Place, Agra, India.",
};

const cards = [
  {
    icon: Mail,
    title: "Email us",
    lines: ["info@thevisionclicks.com", "thevisionclicks@gmail.com"],
    href: "mailto:info@thevisionclicks.com",
    action: "Write an email",
  },
  {
    icon: Phone,
    title: "Call us",
    lines: ["+91 707946603", "Mon–Sat, 10am–7pm IST"],
    href: "tel:+91707946603",
    action: "Call now",
  },
  {
    icon: MapPin,
    title: "Visit us",
    lines: ["Shop No. 6, 2nd Floor, Sanjay Place,", "Agra, UP, India — 282002"],
    href: "https://maps.google.com/?q=Sanjay+Place+Agra",
    action: "Open in Maps",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Let's connect"
        title="Get in Touch"
        highlight="great together"
        description="Ready to start your next project? We'd love to hear from you. Get in touch and let's discuss how we can help your business grow"
        crumb="Contact"
        compact
        trail={false}
        illustration="contact"
      />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Quick-contact cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <a
              key={c.title}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={
                c.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              className="group rounded-3xl border border-[#D7EEF2] bg-white p-7 shadow-[0_14px_36px_-24px_rgb(0_0_0/0.8)] transition-all hover:-translate-y-2 hover:border-[#008C95]/30 hover:shadow-[0_28px_56px_-24px_rgb(198_241_53/0.15)]"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#008C95] text-white transition-all duration-300 group-hover:bg-[#10243A]">
                <c.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-display mt-5 text-lg font-bold text-[#10243A]">
                {c.title}
              </h2>
              {c.lines.map((l) => (
                <p key={l} className="mt-1 text-sm text-[#64748B]">
                  {l}
                </p>
              ))}
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#008C95]">
                {c.action}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          ))}
        </div>

        {/* Form + side panel */}
        <div className="mt-6 grid items-start gap-5 lg:grid-cols-[1.5fr_1fr]">
          <ContactForm />
          <div className="overflow-hidden rounded-3xl border border-[#D7EEF2] bg-white p-2 shadow-[0_24px_60px_-30px_rgba(16,36,58,.45)]">
            <iframe
              title="AI Scholars location on Google Maps"
              src="https://www.google.com/maps?q=27.2126355%2C77.9859785&z=15&output=embed"
              loading="lazy"
              allowFullScreen
              className="h-72 w-full rounded-2xl sm:h-96 lg:h-[36rem]"
            />
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
