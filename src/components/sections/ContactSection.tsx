"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { siteProfile } from "@/data/profile";

const PROJECT_TYPES = [
  "Backend / API System",
  "ERP / Internal Portal",
  "Full-Stack SaaS",
  "Mobile App",
];

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Backend / API System");
  const [brief, setBrief] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    brief?: string;
  }>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [serverError, setServerError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const nextErrors: { name?: string; email?: string; brief?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (brief.trim().length < 10) {
      nextErrors.brief = "Please share at least 10 characters about your project.";
    }

    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.email || nextErrors.brief) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, brief }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not send right now.");
      }
      setStatus("sent");
      setName("");
      setEmail("");
      setBrief("");
      setErrors({});
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error
          ? err.message
          : `Could not send right now. Please email ${siteProfile.email} directly.`
      );
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-7xl border-t border-black/15 px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="grid gap-14 lg:grid-cols-12">
        {/* Left Column */}
        <div className="flex flex-col justify-between gap-10 lg:col-span-6">
          <div>
            <span className="mono text-[#121210]/65">(Contact)</span>
            <h2 className="font-display mt-3 text-[clamp(38px,6vw,76px)] font-bold leading-[0.94] tracking-[-0.04em]">
              Got an idea worth building<span className="text-[#ff4a1c]">?</span>
            </h2>
            <p className="font-serif-i mt-4 max-w-md text-2xl leading-snug text-[#121210]/80 sm:text-3xl">
              Tell me what you’re shipping and I’ll reply within 24 hours.
            </p>
          </div>

          <dl className="space-y-6 border-t border-black/15 pt-8">
            <div>
              <dt className="mono text-[11px] text-[#121210]/55">Email</dt>
              <dd className="mt-1.5">
                <a
                  href={`mailto:${siteProfile.email}`}
                  className="font-display text-xl font-semibold underline decoration-[#ff4a1c] decoration-2 underline-offset-4 transition-colors hover:text-[#ff4a1c]"
                >
                  {siteProfile.email}
                </a>
              </dd>
            </div>

            <div>
              <dt className="mono text-[11px] text-[#121210]/55">Elsewhere</dt>
              <dd className="mt-2.5 flex flex-wrap gap-2">
                {siteProfile.socials.map((soc) =>
                  soc.active ? (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/25 px-4 py-1.5 text-xs font-medium transition-colors hover:border-[#121210]"
                    >
                      {soc.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span
                      key={soc.label}
                      className="inline-flex items-center rounded-full border border-dashed border-black/20 px-4 py-1.5 text-xs text-[#121210]/45"
                    >
                      {soc.label}
                    </span>
                  )
                )}
              </dd>
            </div>

            <div>
              <dt className="mono text-[11px] text-[#121210]/55">Resume</dt>
              <dd className="mt-2.5 flex flex-wrap gap-3">
                <a
                  href="/resume?print=1"
                  className="inline-flex items-center gap-2 rounded-full bg-[#121210] px-4 py-2 text-xs font-medium text-[#ece7db] transition-colors hover:bg-[#ff4a1c]"
                >
                  Print / Save PDF
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/25 px-4 py-2 text-xs font-medium transition-colors hover:border-[#121210]"
                >
                  View online
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Column: Brief Builder Form */}
        <div className="lg:col-span-6">
          <form
            aria-label="Contact form"
            onSubmit={handleSubmit}
            noValidate
            className="space-y-8 rounded-[2rem] border border-black/15 bg-[#f4f0e6] p-6 sm:p-10"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="mono block text-[11px] text-[#121210]/65"
              >
                01 — Your name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                aria-invalid={Boolean(errors.name)}
                placeholder="Ada Lovelace"
                className="mt-2 w-full border-0 border-b border-black/30 bg-transparent pb-3 text-base outline-none transition-colors placeholder:text-[#121210]/35 focus:border-[#ff4a1c] aria-[invalid=true]:border-red-600"
              />
              {errors.name && (
                <p className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mono block text-[11px] text-[#121210]/65"
              >
                02 — Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                aria-invalid={Boolean(errors.email)}
                placeholder="you@company.com"
                className="mt-2 w-full border-0 border-b border-black/30 bg-transparent pb-3 text-base outline-none transition-colors placeholder:text-[#121210]/35 focus:border-[#ff4a1c] aria-[invalid=true]:border-red-600"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <span className="mono block text-[11px] text-[#121210]/65">
                03 — What are you building?
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROJECT_TYPES.map((item) => {
                  const pressed = topic === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => setTopic(item)}
                      className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                        pressed
                          ? "border-[#121210] bg-[#121210] text-[#ece7db]"
                          : "border-black/25 text-[#121210] hover:border-[#121210]"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-brief"
                className="mono block text-[11px] text-[#121210]/65"
              >
                04 — The brief
              </label>
              <textarea
                id="contact-brief"
                rows={4}
                value={brief}
                onChange={(e) => {
                  setBrief(e.target.value);
                  if (errors.brief) setErrors((prev) => ({ ...prev, brief: undefined }));
                }}
                aria-invalid={Boolean(errors.brief)}
                placeholder="Scope, timeline, links, or the problem you want solved..."
                className="mt-2 w-full resize-none border-0 border-b border-black/30 bg-transparent pb-3 text-base outline-none transition-colors placeholder:text-[#121210]/35 focus:border-[#ff4a1c] aria-[invalid=true]:border-red-600"
              />
              {errors.brief && (
                <p className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.brief}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-full bg-[#ff4a1c] px-6 py-3.5 text-sm font-semibold text-[#121210] transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send the brief"}
                <ArrowUpRight className="h-4 w-4" />
              </button>

              {status === "sent" && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800">
                  <Check className="h-4 w-4" />
                  Brief received — talk soon!
                </span>
              )}
              {status === "error" && (
                <span className="max-w-xs text-xs font-medium text-red-700">
                  {serverError}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
