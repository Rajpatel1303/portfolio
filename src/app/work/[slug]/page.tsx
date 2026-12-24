import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { FooterSection } from "@/components/sections/FooterSection";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
  };
}

function CaseStudyFallback() {
  return (
    <main className="min-h-screen bg-[#121210] px-5 pb-20 pt-36 text-[#ece7db] sm:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="h-4 w-32 rounded bg-white/10" />
        <div className="h-14 w-2/3 rounded bg-white/10" />
        <div className="h-8 w-1/2 rounded bg-white/10" />
      </div>
    </main>
  );
}

async function CaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = projects[idx];
  const nextProject = projects[(idx + 1) % projects.length];
  const { theme } = project;

  return (
    <main>
      <section
        style={{ backgroundColor: theme.bg, color: theme.text }}
        className="pb-20 pt-28 sm:pb-28 sm:pt-36"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Link
            href="/#work"
            className="mono inline-flex items-center gap-2 transition-opacity hover:opacity-75"
            style={{ color: theme.muted }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to all work
          </Link>

          <div className="mt-8 space-y-5">
            <p className="mono" style={{ color: theme.accent }}>
              Case Study {project.num} · {project.category} · {project.year}
            </p>
            <h1 className="font-display text-[clamp(44px,8vw,96px)] font-bold leading-[0.9] tracking-[-0.045em]">
              {project.title}
            </h1>
            <p
              className="font-serif-i max-w-2xl text-2xl sm:text-4xl"
              style={{ color: theme.muted }}
            >
              {project.tagline}
            </p>
          </div>

          {/* Metrics Row */}
          <div
            className="mt-12 grid gap-6 border-y py-8 sm:grid-cols-3"
            style={{ borderColor: theme.border }}
          >
            {project.caseStudy.metrics.map((metric) => (
              <div key={metric.label}>
                <p
                  className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
                  style={{ color: theme.accent }}
                >
                  {metric.value}
                </p>
                <p className="mono mt-1 text-[11px]" style={{ color: theme.muted }}>
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Preview */}
          <div className="mt-12">
            <ProjectVisual project={project} />
          </div>

          {/* Problem / Approach / Outcome */}
          <div className="mt-16 grid gap-10 lg:grid-cols-3">
            {[
              { title: "01 — The problem", body: project.caseStudy.problem },
              { title: "02 — The approach", body: project.caseStudy.approach },
              { title: "03 — The outcome", body: project.caseStudy.outcome },
            ].map((block) => (
              <div
                key={block.title}
                className="border-t pt-6"
                style={{ borderColor: theme.border }}
              >
                <h2 className="mono text-xs" style={{ color: theme.accent }}>
                  {block.title}
                </h2>
                <p
                  className="mt-4 text-sm leading-relaxed sm:text-base"
                  style={{ color: theme.text }}
                >
                  {block.body}
                </p>
              </div>
            ))}
          </div>

          {project.caseStudy.architecture && (
            <div
              className="mt-14 rounded-3xl border p-6 sm:p-8"
              style={{
                borderColor: theme.border,
                backgroundColor: theme.surface,
              }}
            >
              <p className="mono text-xs" style={{ color: theme.accent }}>
                Systems &amp; Backend Architecture
              </p>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {[
                  {
                    label: "API & Application Layer",
                    body: project.caseStudy.architecture.apiLayer,
                  },
                  {
                    label: "Database & Indexing",
                    body: project.caseStudy.architecture.dataLayer,
                  },
                  {
                    label: "Queues, Storage & Testing",
                    body: project.caseStudy.architecture.infraLayer,
                  },
                ].map((layer) => (
                  <div key={layer.label}>
                    <h3
                      className="font-mono text-xs font-medium"
                      style={{ color: theme.text }}
                    >
                      {layer.label}
                    </h3>
                    <p
                      className="mt-2 text-sm leading-relaxed"
                      style={{ color: theme.muted }}
                    >
                      {layer.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack & Live Link */}
          <div
            className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t pt-8"
            style={{ borderColor: theme.border }}
          >
            <div className="flex flex-wrap gap-2">
              {project.caseStudy.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border px-3.5 py-1.5 font-mono text-[11px]"
                  style={{
                    borderColor: theme.border,
                    backgroundColor: theme.surface,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: theme.accent,
                  color: theme.accentText,
                }}
              >
                Visit {project.liveLabel}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Full-Bleed Next Case Study Banner */}
      <Link
        href={`/work/${nextProject.slug}`}
        data-cursor="Next"
        style={{
          backgroundColor: nextProject.theme.bg,
          color: nextProject.theme.text,
        }}
        className="group relative block overflow-hidden px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-6">
          <div>
            <p className="mono mb-3 opacity-60">
              Next case study — {nextProject.num}
            </p>
            <p className="font-display text-[clamp(44px,10vw,148px)] font-medium leading-[0.9] tracking-[-0.05em] transition-transform duration-700 group-hover:translate-x-4">
              {nextProject.title}
            </p>
          </div>
          <ArrowUpRight
            aria-hidden="true"
            className="mb-3 h-12 w-12 shrink-0 transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2 sm:h-20 sm:w-20"
            style={{ color: nextProject.theme.accent }}
          />
        </div>
      </Link>

      <FooterSection />
    </main>
  );
}

export default function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<CaseStudyFallback />}>
      <CaseStudyContent params={params} />
    </Suspense>
  );
}
