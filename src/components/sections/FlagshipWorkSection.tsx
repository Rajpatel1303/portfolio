"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { motion, useInView } from "motion/react";
import type { ProjectItem } from "@/data/projects";
import { DigitRoller } from "@/components/motion/DigitRoller";

const RULER_TICKS = Array.from({ length: 10 }, (_, i) => (i / 9) * 100);

export function FlagshipWorkSection({ project }: { project: ProjectItem }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const rulerRef = useRef<HTMLDivElement>(null);
  const rulerInView = useInView(rulerRef, { once: true, amount: 0.4 });
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const stats = project.flagshipStats;
  const { theme } = project;

  if (!stats) return null;

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el || !dragState.current.active) return;
    const dx = e.clientX - dragState.current.startX;
    el.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const stopDrag = () => {
    dragState.current.active = false;
  };

  return (
    <section
      id="work"
      className="relative overflow-hidden rounded-t-[2rem] sm:rounded-t-[3rem]"
      style={{ backgroundColor: theme.bg, color: "#EAFBF2" }}
    >
      {/* Subtle 64px Grid Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `linear-gradient(${theme.accent} 1px, transparent 1px), linear-gradient(90deg, ${theme.accent} 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative px-5 pb-10 pt-16 sm:px-8 sm:pt-24">
        {/* Top Eyebrow Bar */}
        <div
          className="mono flex flex-wrap items-center justify-between gap-3"
          style={{ color: theme.accent }}
        >
          <span>{stats.eyebrowLeft}</span>
          <span className="flex items-center gap-2">
            <Download className="h-[13px] w-[13px]" />
            {stats.eyebrowRight}
          </span>
        </div>

        {/* 12-Column Stat Hero + App Details */}
        <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
          {/* Left 8 Cols: Digit Roller Hero */}
          <div className="lg:col-span-8">
            <p
              className="font-serif-i text-[clamp(22px,3vw,40px)]"
              style={{ color: theme.muted }}
            >
              {stats.leadPrefix}
            </p>

            <div className="relative -ml-1 leading-[0.8]">
              <DigitRoller
                value={stats.metricValue}
                className="block max-w-full font-display text-[clamp(72px,18vw,250px)] font-bold leading-[0.8] tracking-[-0.06em] lg:text-[clamp(100px,15.5vw,270px)]"
              />
            </div>

            <p
              id="landap-title"
              className="mt-4 text-[clamp(26px,4vw,56px)] font-medium leading-none tracking-[-0.03em]"
            >
              downloads{" "}
              <span className="font-serif-i" style={{ color: theme.accent }}>
                on Google Play.
              </span>
            </p>

            <p
              className="mt-2 font-serif-i text-2xl"
              style={{ color: theme.muted }}
            >
              {stats.subline}
            </p>
          </div>

          {/* Right 4 Cols: App Card, Pills & CTAs */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              {project.media?.icon ? (
                <img
                  src={project.media.icon}
                  alt={`${project.title} app icon`}
                  width={72}
                  height={72}
                  className="h-[72px] w-[72px] shrink-0 rounded-[1.3rem] shadow-xl"
                />
              ) : (
                <div
                  className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-[1.3rem] font-display text-xl font-bold shadow-xl"
                  style={{ backgroundColor: theme.accent, color: "#000" }}
                >
                  {project.title.slice(0, 2).toUpperCase()}
                </div>
              )}
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">
                  {project.title} — {project.tagline}
                </h3>
                <p className="mono mt-1" style={{ color: theme.muted }}>
                  React Native Mobile Application
                </p>
              </div>
            </div>

            <p
              className="mt-6 text-[15px] leading-relaxed"
              style={{ color: theme.muted }}
            >
              {project.summary}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="mono rounded-full border border-current/30 px-3 py-1.5 !text-[10px]"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={`/work/${project.slug}`}
                data-cursor="Case study"
                className="group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: theme.accent, color: "#000" }}
              >
                View case study
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Visit"
                className="inline-flex items-center gap-2 rounded-full border border-current px-5 py-3 text-sm font-medium transition-colors hover:bg-white/10"
              >
                {project.liveLabel}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Milestone Ruler Timeline */}
        <div ref={rulerRef} className="mt-14">
          <div
            className="relative h-px w-full"
            style={{ backgroundColor: `${theme.accent}33` }}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={rulerInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              style={{ backgroundColor: theme.accent, transformOrigin: "left" }}
              className="absolute inset-0 h-px"
            />
            {RULER_TICKS.map((leftPct) => (
              <span
                key={leftPct}
                aria-hidden="true"
                className="absolute top-0 h-2 w-px -translate-y-1/2"
                style={{ left: `${leftPct}%`, backgroundColor: theme.accent }}
              />
            ))}
          </div>

          <div
            className="mono mt-3 flex flex-wrap justify-between gap-2"
            style={{ color: theme.muted }}
          >
            <span>Day 1 · Launch</span>
            <span>Day 10 · 2,000 downloads</span>
            <span style={{ color: theme.accent }}>
              Live · 5,000+ downloads (4.8 ★)
            </span>
          </div>
        </div>
      </div>

      {/* Staggered Phone Screenshots Carousel */}
      <div
        ref={scrollerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerLeave={stopDrag}
        data-cursor="Drag"
        tabIndex={0}
        role="region"
        aria-label="LandAP screenshots from Google Play"
        className="no-scrollbar relative flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-16 pt-6 active:cursor-grabbing sm:gap-8 sm:px-8"
      >
        {stats.screens.map((screen, idx) => (
          <div
            key={screen.title}
            className="w-[62vw] max-w-[320px] shrink-0 snap-center sm:w-[290px]"
            style={{ marginTop: idx % 2 === 0 ? 0 : 40 }}
          >
            <div className="phone select-none">
              {screen.image && (
                <img
                  src={screen.image}
                  alt={`LandAP screenshot ${idx + 1}`}
                  width={720}
                  height={1280}
                  draggable={false}
                />
              )}
            </div>
          </div>
        ))}
        <div className="w-4 shrink-0" aria-hidden="true" />
      </div>

      <p
        className="mono relative -mt-8 px-5 pb-8 sm:px-8"
        style={{ color: theme.muted }}
      >
        ← Swipe / drag
      </p>
    </section>
  );
}
