"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

export function IndexSection() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  return (
    <section
      id="index"
      className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <h2 className="font-display text-[clamp(40px,7vw,96px)] font-bold leading-[0.9] tracking-[-0.045em]">
          The index<span className="text-[#ff4a1c]">.</span>
        </h2>
        <p className="mono text-[#121210]/65">
          {projects.length} products. Hover to preview, click for the case study.
        </p>
      </div>

      <div
        className="divide-y divide-black/15 border-y border-black/15"
        onMouseLeave={() => setHoveredSlug(null)}
      >
        {projects.map((project) => {
          const isHovered = hoveredSlug === project.slug;
          const isDimmed = hoveredSlug !== null && !isHovered;

          return (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              data-cursor="Open"
              onMouseEnter={() => setHoveredSlug(project.slug)}
              className={`grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-5 transition-all duration-300 sm:grid-cols-[4rem_1.3fr_1fr_auto] sm:py-6 ${
                isHovered ? "px-3 sm:px-4" : "px-0"
              } ${isDimmed ? "opacity-35" : "opacity-100"}`}
            >
              <span className="mono text-[#121210]/55">{project.num}</span>

              <span
                className={`font-display text-xl font-semibold tracking-tight transition-colors sm:text-3xl ${
                  isHovered ? "text-[#ff4a1c]" : "text-[#121210]"
                }`}
              >
                {project.title}
              </span>

              <span className="hidden text-sm text-[#121210]/70 sm:block">
                {project.category}
              </span>

              <span className="inline-flex items-center gap-3">
                <span className="mono hidden text-[#121210]/50 md:inline">
                  {project.year}
                </span>
                <ArrowUpRight
                  className={`h-5 w-5 transition-transform duration-300 ${
                    isHovered
                      ? "-translate-y-0.5 translate-x-0.5 text-[#ff4a1c]"
                      : "text-[#121210]/60"
                  }`}
                />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
