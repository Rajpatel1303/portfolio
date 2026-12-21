"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { siteProfile } from "@/data/profile";
import { projects } from "@/data/projects";

const STATUS_STAGES = [
  "Initializing design tokens",
  "Indexing case studies",
  "Preparing showcase",
  "Ready",
];

export function Preloader() {
  const pathname = usePathname();
  const isResumeRoute = pathname?.startsWith("/resume");
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (isResumeRoute) {
      document.documentElement.classList.add("pre-done");
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      if (reducedMotion) {
        setDone(true);
        document.documentElement.classList.add("pre-done");
        return;
      }

      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.max(1, Math.round(eased * 100));
      setProgress(next);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          document.documentElement.classList.add("pre-done");
          setTimeout(() => setDone(true), 550);
        }, 140);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isResumeRoute]);

  if (done || isResumeRoute) return null;

  const stageIndex = Math.min(
    STATUS_STAGES.length - 1,
    Math.floor((progress / 100) * STATUS_STAGES.length)
  );
  const activeProject =
    projects[Math.min(projects.length - 1, Math.floor((progress / 100) * projects.length))];

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex flex-col justify-between overflow-hidden bg-[#121210] p-6 text-[#ece7db] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-10 print:hidden ${
        exiting ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      {/* Subtle architectural grid & warm accent glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(#ece7db 1px, transparent 1px), linear-gradient(90deg, #ece7db 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-[#ff4a1c]/12 blur-3xl" />

      {/* Top Metadata Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
        <span className="mono text-[#ece7db]/75">
          {siteProfile.name.toUpperCase()} — {siteProfile.role.toUpperCase()}
        </span>
        <span className="mono inline-flex items-center gap-2 text-[#ece7db]/65">
          <span className="pulse-ring h-2 w-2 rounded-full bg-[#ff4a1c]" />
          Opening the registry
        </span>
      </div>

      {/* Center Editorial Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-8 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="mono text-[#ff4a1c]">
            Index · {String(projects.length).padStart(2, "0")} Live Products
          </span>
          <span className="mono text-[#ece7db]/50">
            {activeProject.num} / {activeProject.title}
          </span>
        </div>

        <div className="grid gap-6 border-y border-white/10 py-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-display text-[clamp(56px,12vw,148px)] font-extrabold leading-[0.86] tracking-[-0.045em]">
              {siteProfile.wordmark}
              <span className="text-[#ff4a1c]">.</span>
            </p>
          </div>
          <div className="lg:col-span-4">
            <p className="font-serif-i text-2xl leading-snug text-[#ece7db]/80 sm:text-3xl">
              {siteProfile.hero.headline}
            </p>
          </div>
        </div>

        {/* Mini project pill strip */}
        <div className="flex flex-wrap gap-2">
          {projects.map((p, idx) => {
            const lit = (idx / projects.length) * 100 <= progress;
            return (
              <span
                key={p.slug}
                className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors duration-200 ${
                  lit
                    ? "border-[#ff4a1c]/60 bg-[#ff4a1c]/15 text-[#ece7db]"
                    : "border-white/10 text-[#ece7db]/35"
                }`}
              >
                {p.num} {p.title}
              </span>
            );
          })}
        </div>
      </div>

      {/* Bottom Progress & Counter */}
      <div className="relative z-10 space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="mono block text-[10px] text-[#ece7db]/45">
              Status
            </span>
            <span className="mono text-xs text-[#ece7db]/80">
              {STATUS_STAGES[stageIndex]}
            </span>
          </div>

          <div className="flex items-baseline gap-1 font-display tabular-nums tracking-tight">
            <span className="text-5xl font-bold sm:text-7xl">
              {String(progress).padStart(2, "0")}
            </span>
            <span className="text-xl text-[#ff4a1c] sm:text-2xl">%</span>
          </div>
        </div>

        <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-[#ff4a1c] transition-transform duration-75 ease-out"
            style={{
              transform: `scaleX(${progress / 100})`,
              transformOrigin: "left",
            }}
          />
        </div>
      </div>
    </div>
  );
}
