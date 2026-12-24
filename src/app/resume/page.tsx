import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteProfile } from "@/data/profile";
import { projects } from "@/data/projects";
import { reviewsRowA } from "@/data/reviews";
import { ResumePrintButton } from "@/components/resume/ResumePrintButton";

export const metadata = {
  title: `Resume — ${siteProfile.fullName} — ${siteProfile.name}, ${siteProfile.role}`,
  description: siteProfile.resume.summary,
};

export default function ResumePage() {
  return (
    <main
      id="main"
      className="min-h-screen px-4 pb-24 pt-28 sm:px-8 sm:pt-32 print:p-0"
    >
      {/* Top Action Bar */}
      <div className="mx-auto mb-6 flex max-w-[860px] flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="mono inline-flex items-center gap-2 opacity-70 transition-opacity hover:opacity-100"
        >
          <ArrowLeft className="h-[13px] w-[13px]" />
          Back to portfolio
        </Link>
        <ResumePrintButton />
      </div>

      {/* White Paper Resume Card */}
      <article className="mx-auto w-full max-w-[860px] rounded-2xl border border-black/15 bg-white p-7 text-[#121210] shadow-xl sm:p-12 print:max-w-full print:rounded-none print:border-0 print:p-0 print:shadow-none">
        {/* 1. Header & Contact Links */}
        <header className="flex flex-col justify-between gap-4 border-b-2 border-[#121210] pb-6 sm:flex-row sm:items-end print:flex-row print:items-end print:pb-4">
          <div className="min-w-0">
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl print:text-4xl">
              {siteProfile.fullName}
            </h1>
            <p className="mt-1.5 text-base font-medium text-[#ff4a1c] sm:text-lg print:text-sm">
              {siteProfile.resume.subtitle}
            </p>
            <p className="mt-1 text-xs text-black/65">
              {siteProfile.resume.educationLine}
            </p>
          </div>

          <div className="shrink-0 space-y-1 text-left text-xs text-black/75 sm:text-right print:text-right">
            {siteProfile.resume.links.map((item) => {
              const isExternal = item.href.startsWith("http");
              return (
                <p key={item.label}>
                  <span className="text-black/50">{item.label}: </span>
                  <a
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer" : undefined}
                    className="font-medium underline underline-offset-2 transition-colors hover:text-[#ff4a1c]"
                  >
                    {item.display}
                  </a>
                </p>
              );
            })}
          </div>
        </header>

        {/* 2. Summary */}
        <section className="mt-6 print:mt-4">
          <h2 className="mono break-after-avoid text-[10.5px] font-semibold tracking-widest text-[#ff4a1c]">
            Summary
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-black/80 print:mt-1 print:text-[12.5px] print:leading-snug">
            Full-Stack Engineer &amp; Creative Developer with{" "}
            <strong className="font-semibold text-[#121210]">
              {String(projects.length)} live production products
            </strong>{" "}
            spanning legal-tech infrastructure, AI recruitment platforms,
            hyperlocal agri-commerce, and React Native mobile apps—including{" "}
            <strong className="font-semibold text-[#121210]">LandAP</strong>{" "}
            (5,000+ Google Play downloads, 4.8★),{" "}
            <strong className="font-semibold text-[#121210]">OwnMyLand</strong>,{" "}
            <strong className="font-semibold text-[#121210]">
              Versatile Arm
            </strong>
            ,{" "}
            <strong className="font-semibold text-[#121210]">SwipeHired</strong>
            , and{" "}
            <strong className="font-semibold text-[#121210]">LocalIQ</strong>.
          </p>
        </section>

        {/* 3. Metrics Highlight Strip */}
        <section className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-black/10 bg-[#ece7db]/35 p-4 sm:grid-cols-4 print:mt-3.5 print:bg-[#f7f5f0] print:p-3">
          {siteProfile.resume.metrics.map((metric) => (
            <div key={metric.label}>
              <p
                className={`text-xl font-bold tracking-tight print:text-lg ${
                  metric.accent ? "text-[#ff4a1c]" : "text-[#121210]"
                }`}
              >
                {metric.value}
              </p>
              <p className="mono text-[9.5px] text-black/60">{metric.label}</p>
            </div>
          ))}
        </section>

        {/* 4. Experience */}
        <section className="mt-6 border-t border-black/10 pt-5 print:mt-4 print:pt-3.5">
          <h2 className="mono break-after-avoid text-[10.5px] font-semibold tracking-widest text-[#ff4a1c]">
            Experience
          </h2>
          <div className="mt-3 space-y-5 print:mt-2 print:space-y-3">
            {siteProfile.resume.experience.map((exp) => (
              <div key={exp.role} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[15px] font-semibold print:text-[13.5px]">
                    {exp.role} — {exp.company}
                  </h3>
                  <span className="mono text-[10px] text-black/55">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] italic text-black/65 print:mt-0.5 print:text-[11.5px]">
                  {exp.subtitle}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-black/80 print:mt-1 print:space-y-0.5 print:text-[12px] print:leading-snug">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Shipped Products & PHP / Laravel Systems */}
        <section className="mt-6 border-t border-black/10 pt-5 print:mt-4 print:pt-3.5">
          <h2 className="mono break-after-avoid text-[10.5px] font-semibold tracking-widest text-[#ff4a1c]">
            Shipped Products &amp; PHP / Laravel Systems ({projects.length + siteProfile.resume.phpProjects.length})
          </h2>
          <div className="mt-3 grid gap-3.5 sm:grid-cols-2 print:mt-2 print:gap-2.5">
            {siteProfile.resume.phpProjects.map((p) => (
              <div
                key={p.title}
                className="break-inside-avoid rounded-xl border border-[#ff4a1c]/30 bg-[#ece7db]/20 p-3.5 print:p-2.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[13.5px] font-semibold print:text-[12.5px]">
                    <Link
                      href={`/work/${p.slug}`}
                      className="underline decoration-black/20 underline-offset-2 hover:decoration-[#ff4a1c]"
                    >
                      {p.title}
                    </Link>
                  </h3>
                  <span className="mono shrink-0 text-[9.5px] text-black/50">
                    {p.tag}
                  </span>
                </div>
                <p className="mt-1 text-[12px] leading-relaxed text-black/75 print:mt-0.5 print:text-[11px] print:leading-snug">
                  {p.summary}
                </p>
                <p className="mt-1.5 text-[11px] text-black/60 print:mt-1 print:text-[10px]">
                  <strong className="font-medium text-black/75">
                    Key features:{" "}
                  </strong>
                  {p.highlights}
                </p>
                <p className="mono mt-1 text-[9.5px] text-[#ff4a1c] print:mt-0.5">
                  {p.stack}
                </p>
              </div>
            ))}
            {projects.map((p) => (
              <div
                key={p.slug}
                className="break-inside-avoid rounded-xl border border-black/10 p-3.5 print:p-2.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[13.5px] font-semibold print:text-[12.5px]">
                    <Link
                      href={`/work/${p.slug}`}
                      className="underline decoration-black/20 underline-offset-2 hover:decoration-[#ff4a1c]"
                    >
                      {p.title}
                    </Link>
                  </h3>
                  <span className="mono text-[9.5px] text-black/50">
                    {p.shortTag}
                  </span>
                </div>
                <p className="mt-1 text-[12px] leading-relaxed text-black/75 print:mt-0.5 print:text-[11px] print:leading-snug">
                  {p.summary}
                </p>
                <p className="mt-1.5 text-[11px] text-black/60 print:mt-1 print:text-[10px]">
                  <strong className="font-medium text-black/75">
                    Key features:{" "}
                  </strong>
                  {p.highlights.slice(0, 3).join(" · ")}
                </p>
                <p className="mono mt-1 text-[9.5px] text-[#ff4a1c] print:mt-0.5">
                  {p.caseStudy.stack.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Technical Skills & Capabilities */}
        <section className="mt-6 break-inside-avoid border-t border-black/10 pt-5 print:mt-4 print:pt-3.5">
          <h2 className="mono break-after-avoid text-[10.5px] font-semibold tracking-widest text-[#ff4a1c]">
            Technical Skills &amp; Capabilities
          </h2>
          <div className="mt-2.5 grid gap-3 sm:grid-cols-2 print:mt-1.5 print:gap-2">
            {siteProfile.resume.skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-[12.5px] font-semibold print:text-[11.5px]">
                  {group.title}
                </h3>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-black/75 print:text-[11px] print:leading-snug">
                  {group.items}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Education & Client Feedback 2-Column Row */}
        <div className="mt-6 grid gap-6 border-t border-black/10 pt-5 sm:grid-cols-2 print:mt-4 print:gap-4 print:pt-3.5">
          <section className="break-inside-avoid">
            <h2 className="mono break-after-avoid text-[10.5px] font-semibold tracking-widest text-[#ff4a1c]">
              Education
            </h2>
            <p className="mt-2 text-[14px] font-semibold print:mt-1 print:text-[12.5px]">
              {siteProfile.resume.education.degree}
            </p>
            <p className="text-[13px] text-black/80 print:text-[12px]">
              {siteProfile.resume.education.school} ·{" "}
              {siteProfile.resume.education.period}
            </p>
            <p className="mono mt-1 text-[10px] text-black/55">
              {siteProfile.resume.education.details}
            </p>
          </section>

          <section className="break-inside-avoid">
            <h2 className="mono break-after-avoid text-[10.5px] font-semibold tracking-widest text-[#ff4a1c]">
              Client Feedback (5.0 ★)
            </h2>
            <ul className="mt-2 space-y-2 print:mt-1 print:space-y-1">
              {reviewsRowA.slice(0, 3).map((rev) => (
                <li
                  key={rev.author}
                  className="text-[12px] leading-snug text-black/75 print:text-[11px]"
                >
                  “{rev.quote}” —{" "}
                  <span className="font-medium text-[#121210]">
                    {rev.author} ({rev.country})
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </main>
  );
}
