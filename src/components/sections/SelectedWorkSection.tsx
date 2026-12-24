import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectVisual } from "@/components/work/ProjectVisual";

export function SelectedWorkSection({ projects }: { projects: ProjectItem[] }) {
  return (
    <div className="bg-[#ece7db]">
      {/* Section Intro Band */}
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-12 sm:px-8 sm:py-16">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">
          More products
        </h2>
        <span className="mono inline-flex items-center gap-2 text-[#121210]/70">
          EACH ONE DESIGNED TO ITS OWN WORLD
          <ArrowDown className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* 7 Bespoke Product Worlds */}
      <div>
        {projects.map((project) => {
          const { theme } = project;
          const isCentered = project.layout === "editorial-centered";

          return (
            <article
              key={project.slug}
              style={{ backgroundColor: theme.bg, color: theme.text }}
              className="relative overflow-hidden py-20 sm:py-28"
            >
              <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
                {isCentered ? (
                  <div className="space-y-10 text-center">
                    <div className="mx-auto max-w-3xl space-y-4">
                      <p className="mono" style={{ color: theme.muted }}>
                        {project.num} — {project.category}
                      </p>
                      <h3 className="font-display text-[clamp(38px,6vw,72px)] font-bold leading-[0.95] tracking-[-0.035em]">
                        {project.title}
                      </h3>
                      <p
                        className="font-serif-i text-2xl sm:text-3xl"
                        style={{ color: theme.muted }}
                      >
                        {project.tagline}
                      </p>
                      <p
                        className="mx-auto max-w-xl text-sm leading-relaxed sm:text-base"
                        style={{ color: theme.muted }}
                      >
                        {project.summary}
                      </p>
                      <div className="flex flex-wrap justify-center gap-3 pt-2">
                        <Link
                          href={`/work/${project.slug}`}
                          data-cursor="Open"
                          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
                          style={{
                            backgroundColor: theme.accent,
                            color: theme.accentText,
                          }}
                        >
                          View case study
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>

                    <ProjectVisual project={project} />
                  </div>
                ) : (
                  <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
                    <div className="space-y-6 lg:col-span-6">
                      <p className="mono" style={{ color: theme.accent }}>
                        ● File {project.num} · {project.category}
                      </p>

                      <div>
                        <h3 className="font-display text-[clamp(38px,5.6vw,68px)] font-bold leading-[0.95] tracking-[-0.035em]">
                          {project.title}
                        </h3>
                        <p
                          className="font-serif-i mt-2 text-2xl sm:text-3xl"
                          style={{ color: theme.muted }}
                        >
                          {project.tagline}
                        </p>
                      </div>

                      <p
                        className="max-w-lg text-sm leading-relaxed sm:text-base"
                        style={{ color: theme.muted }}
                      >
                        {project.summary}
                      </p>

                      {project.moodPills && (
                        <div className="flex flex-wrap gap-2">
                          {project.moodPills.map((pill) => (
                            <span
                              key={pill.label}
                              className="rounded-full px-3.5 py-1 text-xs font-semibold text-[#13062B]"
                              style={{ backgroundColor: pill.color }}
                            >
                              {pill.label}
                            </span>
                          ))}
                        </div>
                      )}

                      {project.layout === "category-pills" && project.pills && (
                        <div className="flex flex-wrap gap-2">
                          {project.pills.map((pill) => (
                            <span
                              key={pill}
                              className="rounded-br-2xl rounded-tl-2xl border px-3.5 py-1.5 text-xs font-medium"
                              style={{
                                borderColor: theme.border,
                                backgroundColor: theme.surface,
                              }}
                            >
                              {pill}
                            </span>
                          ))}
                        </div>
                      )}

                      {project.dossierRows ? (
                        <div
                          className="divide-y border-y"
                          style={{ borderColor: theme.border }}
                        >
                          {project.dossierRows.map((row) => (
                            <div
                              key={row.num}
                              className="grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 py-2.5 text-xs sm:text-sm"
                              style={{ borderColor: theme.border }}
                            >
                              <span
                                className="mono"
                                style={{ color: theme.accent }}
                              >
                                {row.num}
                              </span>
                              <span className="font-medium">{row.title}</span>
                              <span style={{ color: theme.muted }}>
                                {row.detail}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <ul className="grid gap-2.5 sm:grid-cols-2">
                          {project.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs sm:text-sm"
                            >
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: theme.accent }}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex flex-wrap gap-3 pt-2">
                        <Link
                          href={`/work/${project.slug}`}
                          data-cursor="Open"
                          className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                          style={{
                            backgroundColor: theme.accent,
                            color: theme.accentText,
                          }}
                        >
                          View case study
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-colors hover:bg-white/5"
                            style={{ borderColor: theme.border }}
                          >
                            {project.liveLabel}
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <ProjectVisual project={project} />
                    </div>
                  </div>
                )}
              </div>

              {/* Optional Full-Width Ticker Strip */}
              {project.tickerItems && (
                <div
                  className="marquee-wrap mt-16 overflow-hidden border-y py-3.5"
                  style={{ borderColor: theme.border }}
                >
                  <div
                    className="animate-marquee-left gap-8"
                    style={{ ["--marquee-duration" as string]: "30s" }}
                  >
                    {[...project.tickerItems, ...project.tickerItems, ...project.tickerItems].map(
                      (item, i) => (
                        <span
                          key={`${item}-${i}`}
                          className="mono inline-flex items-center gap-6 whitespace-nowrap text-xs"
                        >
                          <span>{item}</span>
                          <span style={{ color: theme.accent }}>✦</span>
                        </span>
                      )
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
