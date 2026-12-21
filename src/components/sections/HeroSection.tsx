"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowDownRight } from "lucide-react";
import { siteProfile } from "@/data/profile";
import { projects } from "@/data/projects";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ProjectMiniPreview } from "@/components/work/ProjectVisual";

export function HeroSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const titleChars = siteProfile.wordmark.toUpperCase().split("");

  return (
    <section className="relative flex min-h-svh flex-col justify-between pt-24 sm:pt-28">
      {/* Top Eyebrow Bar */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <span className="mono text-[#121210]/70">
          {siteProfile.hero.eyebrow}
        </span>
        <a
          href="#work"
          className="mono inline-flex items-center gap-1.5 text-[#121210]/70 transition-colors hover:text-[#ff4a1c]"
        >
          SCROLL <ArrowDown className="h-3 w-3" />
        </a>
      </div>

      {/* Interactive Oversized Display Title + Editorial Portrait */}
      <div className="mx-auto w-full max-w-7xl px-5 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1
            id="hero-title"
            data-cursor="Hold on…"
            className="font-display select-none text-[clamp(68px,20vw,310px)] font-extrabold leading-[0.82] tracking-[-0.045em]"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {titleChars.map((char, idx) => {
              const dist =
                hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);
              const weight =
                dist === 0 ? 900 : dist === 1 ? 650 : dist === 2 ? 450 : 800;

              return (
                <span
                  key={`${char}-${idx}`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  className="inline-block transition-all duration-300 ease-out"
                  style={{
                    fontVariationSettings: `"wght" ${weight}`,
                    transform:
                      dist === 0 ? "translateY(-4px)" : "translateY(0)",
                  }}
                >
                  {char}
                </span>
              );
            })}
            <span className="inline-block text-[#ff4a1c]">.</span>
          </h1>

          <div className="group relative w-36 shrink-0 rotate-2 rounded-[1.75rem] border border-black/15 bg-[#f4f0e6] p-2 shadow-xl transition-transform duration-500 hover:rotate-0 sm:w-44 lg:w-52">
            <div className="overflow-hidden rounded-[1.25rem]">
              <img
                src={siteProfile.avatar}
                alt={siteProfile.fullName}
                className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="mt-2 flex items-center justify-between px-1 pb-0.5">
              <span className="mono text-[9.5px] text-[#121210]/70">
                {siteProfile.fullName}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#ff4a1c]" />
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-black/15 pt-8 sm:mt-8 sm:pt-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="mono mb-3 text-[#121210]/65">
                {siteProfile.hero.subEyebrow}
              </p>
              <SplitReveal
                as="h2"
                immediate
                delay={0.15}
                text={siteProfile.hero.headline}
                className="font-display text-[clamp(30px,5.2vw,72px)] font-semibold leading-[0.95] tracking-[-0.035em]"
              />
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <p className="max-w-md text-base leading-relaxed text-[#121210]/80 sm:text-lg">
                {siteProfile.hero.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  data-cursor="Explore"
                  className="inline-flex items-center gap-2 rounded-full bg-[#121210] px-5 py-3 text-sm font-medium text-[#ece7db] transition-colors hover:bg-[#ff4a1c]"
                >
                  Explore the work
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-black/25 px-5 py-3 text-sm font-medium transition-colors hover:border-[#121210]"
                >
                  Start a project
                </a>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/25 px-5 py-3 text-sm font-medium transition-colors hover:border-[#121210]"
                >
                  Resume
                  <ArrowDown className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-black/15 pt-5">
                {siteProfile.hero.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-display text-2xl font-bold tracking-tight">
                      {metric.value}
                    </p>
                    <p className="mono mt-1 text-[10px] text-[#121210]/65">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Infinite Product Marquee */}
      <div className="marquee-wrap mt-8 overflow-hidden border-y border-black/15 py-5">
        <div
          className="animate-marquee-left gap-4 pl-4"
          style={{ ["--marquee-duration" as string]: "40s" }}
        >
          {[...projects, ...projects].map((project, idx) => (
            <Link
              key={`${project.slug}-${idx}`}
              href={`/work/${project.slug}`}
              data-cursor="Open"
              className="transition-transform duration-300 hover:-translate-y-1"
            >
              <ProjectMiniPreview project={project} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
