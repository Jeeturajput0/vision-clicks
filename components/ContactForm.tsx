"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { services } from "@/data/services";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(services[0].title);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/queries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          mobile,
          email,
          interest: service,
          message,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Unable to send your enquiry. Please try again.");
        return;
      }
      setSent(true);
    } catch {
      setError("Unable to send your enquiry. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "w-full rounded-xl border border-[#D7EEF2] bg-[#D7EEF2]/50 px-4 py-3 text-sm font-medium text-[#10243A] placeholder:font-normal placeholder:text-[#94A3B8] transition outline-none focus:border-[#008C95] focus:ring-2 focus:ring-[#008C95]/20";

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-[#D7EEF2] bg-white p-7 shadow-[0_24px_60px_-28px_rgb(0_0_0/0.8)] sm:p-9">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex min-h-[26rem] flex-col items-center justify-center text-center"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-volt-400">
              <CheckCircle2 className="h-8 w-8 text-white" />
            </span>
            <h3 className="font-display mt-5 text-2xl font-bold text-[#10243A]">
              Enquiry received
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#64748B]">
              Thanks for reaching out. Our team has received your project
              details and will contact you soon.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-6 rounded-xl border border-[#D7EEF2] px-5 py-2.5 text-sm font-bold text-[#64748B] transition hover:bg-[#D7EEF2]/50"
            >
              Send another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            onSubmit={handleSubmit}
          >
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#008C95] uppercase">
              Free quote in 24 hours
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#10243A] sm:text-3xl">
              Tell us about your <span className="font-accent font-normal text-gradient">project</span>
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="cf-name" className="mb-1.5 block text-[13px] font-bold text-[#64748B]">
                  Your name *
                </label>
                <input
                  id="cf-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rahul Sharma"
                  className={inputCls}
                  autoComplete="name"
                />
              </div>
              <div>
                <label htmlFor="cf-mobile" className="mb-1.5 block text-[13px] font-bold text-[#64748B]">
                  Mobile *
                </label>
                <input
                  id="cf-mobile"
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+91 98765 43210"
                  className={inputCls}
                  autoComplete="tel"
                />
              </div>
              <div>
                <label htmlFor="cf-email" className="mb-1.5 block text-[13px] font-bold text-[#64748B]">
                  Email *
                </label>
                <input
                  id="cf-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rahul@company.com"
                  className={inputCls}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="cf-service" className="mb-1.5 block text-[13px] font-bold text-[#64748B]">
                Service needed *
              </label>
              <select
                id="cf-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className={inputCls}
              >
                {services.map((s) => (
                  <option key={s.title} value={s.title}>
                    {s.title} — {s.tagline}
                  </option>
                ))}
                <option value="Other">Other / Not sure yet</option>
              </select>
            </div>

            <div className="mt-4">
              <label htmlFor="cf-msg" className="mb-1.5 block text-[13px] font-bold text-[#64748B]">
                Project details *
              </label>
              <textarea
                id="cf-msg"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What do you want to build? Timeline, budget range, links to references…"
                className={`${inputCls} resize-none`}
              />
            </div>

            {error && (
              <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#008C95] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#10243A] disabled:cursor-wait disabled:opacity-60"
            >
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              {submitting ? "Sending..." : "Send enquiry — get free quote"}
              <ArrowUpRight className="h-4 w-4 text-white" />
            </button>
            <p className="mt-3 text-center text-xs text-[#94A3B8]">
              No spam, no sharing your details. NDA available on request.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
