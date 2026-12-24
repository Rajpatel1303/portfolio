"use client";

import { useState } from "react";
import Link from "next/link";
import { capabilities, toolkitGroups, toolkitItems } from "@/data/capabilities";
import { projects } from "@/data/projects";

export function CapabilitiesSection() {
  const [activeNum, setActiveNum] = useState(capabilities[0].num);
  const activeCap =
    capabilities.find((c) => c.num === activeNum) ?? capabilities[0];

  return (
    <section
      id="capabilities"
      className="rounded-[2rem] bg-[#121210] px-5 py-20 text-[#ece7db] sm:mx-3 sm:rounded-[3rem] sm:px-8 sm:py-32"
    >
      {/* Header Row */}
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <h2
          id="cap-title"
          className="font-display text-[clamp(40px,7vw,104px)] font-medium leading-[0.9] tracking-[-0.045em]"
        >
          What I build<span className="text-[#ff4a1c]">.</span>
        </h2>
        <p className="mono max-w-xs opacity-60">
          Pick a capability — the products that prove it light up.
        </p>
      </div>

      {/* 50/50 Split: Capability Tabs & Visual Product Proof Matrix */}
      <div className="grid gap-12 lg:grid-cols-12">
        <ul
          role="tablist"
          aria-label="Capabilities"
          className="lg:col-span-6"
        >
          {capabilities.map((cap) => {
            const isActive = cap.num === activeCap.num;

            return (
              <li
                key={cap.num}
                className="border-t border-white/15 last:border-b"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  data-cursor="Select"
                  onClick={() => setActiveNum(cap.num)}
                  onMouseEnter={() => setActiveNum(cap.num)}
                  className="group w-full py-5 text-left focus:outline-none"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="mono opacity-40">{cap.num}</span>
                    <span
                      className={`font-display text-[clamp(26px,3.6vw,52px)] font-medium leading-none tracking-[-0.035em] transition-all duration-500 ${
                        isActive ? "translate-x-2 text-[#ff4a1c]" : "opacity-60"
                      }`}
                    >
                      {cap.title}
                    </span>
                  </span>

                  <span
                    className={`grid transition-all duration-500 ${
                      isActive
                        ? "grid-rows-[1fr] pt-3 opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <span className="overflow-hidden pl-9 text-sm leading-relaxed text-white/60 sm:pl-12">
                      {cap.description}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div
          role="tabpanel"
          aria-label={`Products demonstrating ${activeCap.title}`}
          className="lg:col-span-6"
        >
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {projects.map((project) => {
              const matched = activeCap.projectSlugs.includes(project.slug);
              const isAppIcon = Boolean(project.media?.icon && !project.media?.desktop);
              const thumbSrc = isAppIcon
                ? project.media?.icon
                : project.media?.desktop ?? project.media?.screens?.[0];

              return (
                <li
                  key={project.slug}
                  className={`transition-all duration-500 ${
                    matched ? "scale-100 opacity-100" : "scale-95 opacity-20"
                  }`}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    tabIndex={matched ? 0 : -1}
                    data-cursor="Open"
                    className="group block overflow-hidden rounded-2xl border border-white/10"
                    style={{ backgroundColor: project.theme.bg }}
                  >
                    <div className="relative aspect-[4/3]">
                      {thumbSrc && (
                        <img
                          src={thumbSrc}
                          alt=""
                          className={`absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                            isAppIcon
                              ? "object-contain p-6"
                              : "object-cover object-top"
                          }`}
                        />
                      )}
                    </div>
                    <p
                      className="px-3 py-2.5 text-sm font-medium"
                      style={{ color: project.theme.text }}
                    >
                      {project.title}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Bottom Oversized Serif Toolkit Marquee */}
      <div
        className="marquee-wrap mt-20 overflow-hidden border-y border-white/15 py-5"
        aria-label="Toolkit"
      >
        <div
          className="animate-marquee-left items-center"
          style={{ ["--marquee-duration" as string]: "35s" }}
        >
          {[...toolkitItems, ...toolkitItems].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="font-serif-i mx-6 inline-flex items-center whitespace-nowrap text-4xl text-white/80 sm:text-6xl"
            >
              <span>{item}</span>
              <span className="ml-12 text-[#ff4a1c]">/</span>
            </span>
          ))}
        </div>
      </div>

      {/* Grouped Engineering Stack Matrix */}
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {toolkitGroups.map((group) => (
          <div
            key={group.layer}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
          >
            <p className="mono text-[11px] text-[#ff4a1c]">{group.layer}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
