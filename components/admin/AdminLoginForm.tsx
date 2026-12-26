"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Layers3 } from "lucide-react";

export default function AdminLoginForm() {
  const router = useRouter();
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/admin/login")
      .then((response) => response.json())
      .then((status) => setConfigured(Boolean(status.configured)))
      .catch(() => setConfigured(false));
  }, []);

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault();
    setLoginError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setLoginError(data.error || "Login failed");
        setSubmitting(false);
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setLoginError("Unable to sign in. Please try again.");
      setSubmitting(false);
    }
  }

  if (configured === null) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#F4F9F9]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#D7EEF2] border-t-[#008C95]" />
      </main>
    );
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#10243A] px-4">
      <div className="w-full max-w-md rounded-[28px] border border-white/10 bg-white p-7 shadow-2xl sm:p-9">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#008C95] text-white">
          <Layers3 className="h-6 w-6" />
        </span>
        <p className="mt-7 font-mono text-[10px] font-bold tracking-[0.18em] text-[#008C95] uppercase">
          Vision Clicks
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#10243A]">
          Admin dashboard
        </h1>
        <p className="mt-2 text-sm text-[#64748B]">
          Sign in to manage services, blogs and FAQs.
        </p>
        {!configured ? (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
            Set <code className="font-bold">ADMIN_EMAIL</code> and{" "}
            <code className="font-bold">ADMIN_PASSWORD</code> in your
            environment or <code>.env.local</code>, then restart the app.
          </div>
        ) : (
          <form onSubmit={handleLogin} className="mt-6">
            <label
              className="text-sm font-bold text-[#344054]"
              htmlFor="email"
            >
              Admin email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#D7EEF2] px-4 py-3 outline-none focus:border-[#008C95]"
              required
            />
            <label
              className="mt-4 block text-sm font-bold text-[#344054]"
              htmlFor="password"
            >
              Admin password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#D7EEF2] px-4 py-3 outline-none focus:border-[#008C95]"
              required
            />
            {loginError && (
              <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {loginError}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="mt-5 w-full rounded-xl bg-[#008C95] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#10243A] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Signing in..." : "Open dashboard"}
            </button>
          </form>
        )}
        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#64748B] hover:text-[#008C95]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to website
        </Link>
      </div>
    </main>
  );
}
