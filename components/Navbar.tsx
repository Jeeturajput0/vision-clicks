"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Headset,
  Menu,
  Send,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ServiceDetail } from "@/data/service-details";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/our-work" },
  { label: "Blogs", href: "/blog" },
  // { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

// Clean white floating pill navbar with ink active state
export default function Navbar({ services }: { services: ServiceDetail[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [projectSubmitted, setProjectSubmitted] = useState(false);
  const [projectSubmitting, setProjectSubmitting] = useState(false);
  const [projectSubmitError, setProjectSubmitError] = useState("");
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [openMobileCategory, setOpenMobileCategory] = useState<number | null>(
    null
  );
  const pathname = usePathname();
  const serviceCategories = useMemo(() => {
    return Array.from(new Set(services.map((service) => service.category))).map(
      (title) => ({
        title,
        items: services
          .filter((service) => service.category === title)
          .map((service) => service.title),
      })
    );
  }, [services]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!projectModalOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProjectModalOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [projectModalOpen]);

  const submitProjectEnquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const interest = String(formData.get("interest") ?? "");
    const message = String(formData.get("message") ?? "");

    setProjectSubmitting(true);
    setProjectSubmitError("");
    try {
      const response = await fetch("/api/queries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          contact: phone,
          interest,
          message,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setProjectSubmitError(data.error || "Unable to send your request. Please try again.");
        return;
      }
      setProjectSubmitted(true);
    } catch {
      setProjectSubmitError("Unable to send your request. Please check your connection and try again.");
    } finally {
      setProjectSubmitting(false);
    }
  };

  // Close mobile menu on route change.
  // Each mobile <Link> already calls setOpen(false) onClick,
  // so no pathname effect is needed (avoids set-state-in-effect).

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Announcement bar — hides on scroll */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-300",
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
        )}
      >
       
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.nav
          aria-label="Primary navigation"
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={cn(
            "glass mt-3 flex items-center justify-between gap-3 rounded-2xl border py-2.5 pr-2.5 pl-4 transition-all duration-300 sm:pl-5",
            scrolled
              ? "border-[#D7EEF2] shadow-[0_18px_44px_-20px_rgb(0_0_0/0.8)]"
              : "border-[#D7EEF2] shadow-[0_14px_36px_-22px_rgb(0_0_0/0.7)]"
          )}
        >
        <Link
  href="/"
  aria-label="Vision Clicks home"
  className="flex shrink-0 items-center"
>
  <Image
    src="/vision-clicks-logo.png"
    alt="Vision Clicks"
    width={180}
    height={52}
    className="h-auto w-[138px] object-contain sm:w-[152px]"
    priority
  />
</Link>
          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => {
              const active = isActive(l.href);

              if (l.label === "Services") {
                return (
                  <li key={l.label} className="group relative">
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      aria-haspopup="true"
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-4 py-2 text-[13.5px] font-semibold transition",
                        active
                          ? "bg-[#008C95] text-white shadow-sm"
                          : "text-[#64748B] hover:bg-[#D7EEF2]/50 hover:text-[#10243A]"
                      )}
                    >
                      {l.label}
                      <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                    </Link>

                    <div className="invisible pointer-events-none absolute left-1/2 top-full z-50 w-[min(920px,calc(100vw-32px))] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:visible group-focus-within:pointer-events-auto group-focus-within:opacity-100">
                      <div className="grid max-h-[min(72vh,640px)] grid-cols-2 gap-2 overflow-y-auto rounded-2xl border border-[#D7EEF2] bg-white/95 p-3 shadow-[0_24px_70px_-24px_rgba(16,24,40,.35)] backdrop-blur-xl xl:grid-cols-4 xl:gap-3 xl:p-4">
                        {serviceCategories.map((category, index) => (
                          <div
                            key={category.title}
                            className="rounded-xl p-3 transition-colors hover:bg-[#F4F9F9]"
                          >
                            <Link
                              href="/services#services"
                              className="flex items-start gap-2 text-[12px] font-extrabold leading-snug text-[#10243A] hover:text-[#008C95]"
                            >
                              <span className="font-mono text-[10px] font-bold text-[#008C95]">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              {category.title}
                            </Link>
                            <ul className="mt-2.5 space-y-1.5 border-l border-[#D7EEF2] pl-3">
                              {category.items.map((item) => (
                                <li key={item}>
                                  <Link
                                    href={`/services/${services.find((service) => service.title === item)?.slug ?? "custom-software-development"}`}
                                    className="block text-[11px] leading-snug text-[#64748B] transition-colors hover:text-[#008C95]"
                                  >
                                    {item}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              }

              return (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-full px-4 py-2 text-[13.5px] font-semibold transition",
                      active
                        ? "bg-[#008C95] text-white shadow-sm"
                        : "text-[#64748B] hover:bg-[#D7EEF2]/50 hover:text-[#10243A]"
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
           
            <button
              type="button"
              onClick={() => {
                setProjectSubmitted(false);
                setProjectSubmitError("");
                setProjectModalOpen(true);
              }}
              className="group inline-flex items-center gap-1.5 rounded-xl bg-[#008C95] px-5 py-2.5 text-[13.5px] font-bold text-white shadow-[0_12px_28px_-12px_rgb(198_241_53/0.4)] transition hover:bg-[#10243A]"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-xl border border-[#D7EEF2] bg-[#D7EEF2]/50 text-[#10243A] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </motion.nav>

        {/* Mobile navigation */}
        <AnimatePresence>
          {open && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="glass mt-2 overflow-hidden rounded-2xl border border-[#D7EEF2] shadow-2xl lg:hidden"
            >
              <ul className="max-h-[calc(100dvh-7rem)] overflow-y-auto p-3">
                {links.map((l, i) => {
                  const active = isActive(l.href);

                  if (l.label === "Services") {
                    return (
                      <motion.li
                        key={l.label}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * i }}
                      >
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((current) => !current)}
                          aria-expanded={mobileServicesOpen}
                          className={cn(
                            "flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-[15px] font-semibold transition",
                            active
                              ? "bg-[#008C95] text-white"
                              : "text-[#64748B] hover:bg-[#D7EEF2]/60"
                          )}
                        >
                          Services
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-transform",
                              mobileServicesOpen && "rotate-180"
                            )}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <Link
                                href="/services#services"
                                onClick={() => setOpen(false)}
                                className="mx-3 mt-2 block rounded-lg bg-[#EEF8F9] px-3 py-2 text-xs font-bold text-[#008C95]"
                              >
                                View all services
                              </Link>
                              <ul className="mt-2 space-y-1">
                                {serviceCategories.map((category, index) => (
                                  <li
                                    key={category.title}
                                    className="rounded-lg bg-white/70"
                                  >
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setOpenMobileCategory((current) =>
                                          current === index ? null : index
                                        )
                                      }
                                      aria-expanded={openMobileCategory === index}
                                      className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left text-xs font-bold text-[#10243A]"
                                    >
                                      <span className="flex items-start gap-2">
                                        <span className="font-mono text-[10px] text-[#008C95]">
                                          {String(index + 1).padStart(2, "0")}
                                        </span>
                                        {category.title}
                                      </span>
                                      <ChevronDown
                                        className={cn(
                                          "h-3.5 w-3.5 shrink-0 text-[#64748B] transition-transform",
                                          openMobileCategory === index &&
                                            "rotate-180"
                                        )}
                                      />
                                    </button>
                                    <AnimatePresence initial={false}>
                                      {openMobileCategory === index && (
                                        <motion.ul
                                          initial={{ height: 0, opacity: 0 }}
                                          animate={{ height: "auto", opacity: 1 }}
                                          exit={{ height: 0, opacity: 0 }}
                                          className="overflow-hidden border-t border-[#D7EEF2] px-3 py-1"
                                        >
                                          {category.items.map((item) => (
                                            <li key={item}>
                                              <Link
                                                href={`/services/${services.find((service) => service.title === item)?.slug ?? "custom-software-development"}`}
                                                onClick={() => setOpen(false)}
                                                className="block py-2 pl-4 text-[11px] leading-snug text-[#64748B] hover:text-[#008C95]"
                                              >
                                                {item}
                                              </Link>
                                            </li>
                                          ))}
                                        </motion.ul>
                                      )}
                                    </AnimatePresence>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.li>
                    );
                  }

                  return (
                    <motion.li
                      key={l.label}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i }}
                    >
                      <Link
                        href={l.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold transition",
                          active
                            ? "bg-[#008C95] text-white"
                            : "text-[#64748B] hover:bg-[#D7EEF2]/60"
                        )}
                      >
                        {l.label}
                        <ArrowUpRight className="h-4 w-4 opacity-40" />
                      </Link>
                    </motion.li>
                  );
                })}
                <li className="p-1 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setProjectSubmitted(false);
                      setProjectSubmitError("");
                      setProjectModalOpen(true);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#008C95] px-4 py-3 text-sm font-bold text-white"
                  >
                    Start a project <ArrowUpRight className="h-4 w-4" />
                  </button>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {projectModalOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#10243A]/70 p-3 backdrop-blur-sm sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setProjectModalOpen(false);
              }
            }}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="relative my-auto w-full max-w-lg overflow-hidden rounded-[24px] border border-[#D7EEF2] border-t-4 border-t-[#006B73] bg-white p-5 shadow-[0_30px_100px_-30px_rgba(0,0,0,.55)] sm:p-7"
            >
              <div className="flex items-start gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#BCDFE4] bg-[#EEF8F9] text-[#006B73]">
                  <Headset className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2
                    id="project-modal-title"
                    className="font-display text-xl font-bold text-[#10243A] sm:text-2xl"
                  >
                    Let&apos;s discuss your project
                  </h2>
                  <p className="mt-1 text-sm text-[#64748B]">
                    Request a callback from the Vision Clicks team.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setProjectModalOpen(false)}
                  aria-label="Close project enquiry"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#64748B] transition hover:bg-[#EEF8F9] hover:text-[#10243A]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {projectSubmitted ? (
                <div className="flex min-h-72 flex-col items-center justify-center text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-[#EEF8F9] text-[#006B73]">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#10243A]">
                    Request received
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#64748B]">
                    Thanks for reaching out. Our team will contact you about your project.
                  </p>
                  <button
                    type="button"
                    onClick={() => setProjectModalOpen(false)}
                    className="mt-6 rounded-xl bg-[#008C95] px-5 py-3 text-sm font-bold text-white hover:bg-[#10243A]"
                  >
                    Done
                  </button>
                </div>
              ) : (
              <form className="mt-6 space-y-4" onSubmit={submitProjectEnquiry}>
                <div>
                  <label
                    htmlFor="project-modal-name"
                    className="mb-1.5 block text-sm font-bold text-[#344054]"
                  >
                    Name <span className="text-[#006B73]">*</span>
                  </label>
                  <input
                    id="project-modal-name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Full name"
                    className="w-full rounded-xl border border-[#BCDFE4] px-3.5 py-3 text-sm text-[#10243A] outline-none transition placeholder:text-[#98A2B3] focus:border-[#006B73] focus:ring-2 focus:ring-[#006B73]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="project-modal-phone"
                    className="mb-1.5 block text-sm font-bold text-[#344054]"
                  >
                    Mobile number <span className="text-[#006B73]">*</span>
                  </label>
                  <div className="flex overflow-hidden rounded-xl border border-[#BCDFE4] focus-within:border-[#006B73] focus-within:ring-2 focus-within:ring-[#006B73]/15">
                    <span className="flex items-center border-r border-[#BCDFE4] bg-[#F7FBFC] px-3 text-sm font-semibold text-[#64748B]">
                      +91
                    </span>
                    <input
                      id="project-modal-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel-national"
                      pattern="[0-9+() -]{8,18}"
                      placeholder="Mobile number"
                      className="min-w-0 flex-1 px-3.5 py-3 text-sm text-[#10243A] outline-none placeholder:text-[#98A2B3]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="project-modal-interest"
                    className="mb-1.5 block text-sm font-bold text-[#344054]"
                  >
                    Interest <span className="font-normal text-[#64748B]">(optional)</span>
                  </label>
                  <select
                    id="project-modal-interest"
                    name="interest"
                    defaultValue=""
                    className="w-full rounded-xl border border-[#BCDFE4] bg-white px-3.5 py-3 text-sm text-[#64748B] outline-none transition focus:border-[#006B73] focus:ring-2 focus:ring-[#006B73]/15"
                  >
                    <option value="">Choose a service</option>
                    {serviceCategories.map((category) => (
                      <option key={category.title} value={category.title}>
                        {category.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="project-modal-message"
                    className="mb-1.5 block text-sm font-bold text-[#344054]"
                  >
                    Message <span className="font-normal text-[#64748B]">(optional)</span>
                  </label>
                  <textarea
                    id="project-modal-message"
                    name="message"
                    rows={3}
                    placeholder="How can we help?"
                    className="w-full resize-y rounded-xl border border-[#BCDFE4] px-3.5 py-3 text-sm text-[#10243A] outline-none transition placeholder:text-[#98A2B3] focus:border-[#006B73] focus:ring-2 focus:ring-[#006B73]/15"
                  />
                </div>

                {projectSubmitError && (
                  <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                    {projectSubmitError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={projectSubmitting}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#006B73] to-[#008C95] px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_28px_-14px_rgba(37,108,197,.7)] transition hover:brightness-105 disabled:cursor-wait disabled:opacity-60"
                >
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  {projectSubmitting ? "Sending request..." : "Request a callback"}
                </button>
                <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#64748B]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#006B73]" />
                  Your details are only used to respond to your enquiry.
                </p>
              </form>
              )}
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
