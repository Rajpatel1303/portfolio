import type { ProjectItem } from "@/data/projects";

export function ProjectMiniPreview({ project }: { project: ProjectItem }) {
  const previewSrc =
    project.media?.desktop ?? project.media?.screens?.[0] ?? project.media?.icon;

  return (
    <div
      className="relative flex h-[120px] w-[220px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border p-4 sm:h-[150px] sm:w-[270px]"
      style={{
        backgroundColor: project.theme.bg,
        color: project.theme.text,
        borderColor: project.theme.border,
      }}
    >
      {previewSrc && (
        <>
          <img
            src={previewSrc}
            alt={project.title}
            className="absolute inset-0 h-full w-full object-cover object-top opacity-55 transition-transform duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25"
          />
        </>
      )}

      <div className="relative z-10 flex items-center justify-between">
        <span
          className="mono text-[10px]"
          style={{ color: previewSrc ? "#ece7db" : project.theme.muted }}
        >
          {project.num} · {project.year}
        </span>
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: project.theme.accent }}
        />
      </div>

      <div className="relative z-10">
        <p
          className="font-display text-lg font-semibold tracking-tight sm:text-xl"
          style={{ color: previewSrc ? "#ffffff" : project.theme.text }}
        >
          {project.title}
        </p>
        <p
          className="mt-0.5 truncate text-xs"
          style={{ color: previewSrc ? "rgba(255,255,255,0.78)" : project.theme.muted }}
        >
          {project.shortTag}
        </p>
      </div>
    </div>
  );
}

export function ProjectVisual({ project }: { project: ProjectItem }) {
  const { theme } = project;

  if (project.layout === "flagship" && project.flagshipStats) {
    return (
      <div
        className="overflow-hidden rounded-2xl border p-6 shadow-2xl sm:p-8"
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
      >
        <div
          className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b pb-4"
          style={{ borderColor: theme.border }}
        >
          <span className="mono text-[11px]" style={{ color: theme.accent }}>
            {project.flagshipStats.eyebrowRight}
          </span>
          <span className="mono text-[10px]" style={{ color: theme.muted }}>
            {project.flagshipStats.subline}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {project.flagshipStats.screens.slice(0, 4).map((screen) => (
            <div
              key={screen.title}
              className="overflow-hidden rounded-2xl border"
              style={{ borderColor: theme.border, backgroundColor: theme.bg }}
            >
              {screen.image ? (
                <img
                  src={screen.image}
                  alt={screen.title}
                  className="block h-auto w-full"
                />
              ) : (
                <div className="p-4">
                  <p className="font-display text-sm font-semibold">{screen.title}</p>
                  <p className="mt-1 text-xs" style={{ color: theme.muted }}>
                    {screen.subtitle}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.layout === "split-browser") {
    return (
      <div className="relative">
        <div
          className="overflow-hidden rounded-2xl border shadow-2xl"
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        >
          <div
            className="flex items-center justify-between border-b px-4 py-3"
            style={{ borderColor: theme.border }}
          >
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="mono text-[10px]" style={{ color: theme.muted }}>
              {project.liveUrl
                ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
                : `${project.slug}.app`}
            </span>
            <span className="w-8" />
          </div>

          {project.media?.desktop ? (
            <div className="relative">
              <img
                src={project.media.desktop}
                alt={`${project.title} desktop preview`}
                className="w-full object-cover object-top"
              />
              {project.media.mobile && (
                <div
                  className="absolute bottom-3 right-3 hidden w-28 overflow-hidden rounded-2xl border-2 shadow-2xl sm:block"
                  style={{ borderColor: theme.surface, backgroundColor: theme.surface }}
                >
                  <img
                    src={project.media.mobile}
                    alt={`${project.title} mobile preview`}
                    className="w-full object-cover"
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="p-6 text-sm" style={{ color: theme.muted }}>
              {project.summary}
            </div>
          )}
        </div>

        {project.pills && (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.pills.map((pill) => (
              <span
                key={pill}
                className="rounded-full border px-3 py-1 text-xs font-medium shadow-sm"
                style={{
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                }}
              >
                ● {pill}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (project.layout === "perspective-grid") {
    return (
      <div className="relative py-2">
        <div
          className="overflow-hidden rounded-2xl border shadow-2xl"
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        >
          <div
            className="flex items-center justify-between border-b px-4 py-3"
            style={{ borderColor: theme.border }}
          >
            <div className="flex items-center gap-2">
              {project.media?.icon && (
                <img
                  src={project.media.icon}
                  alt={`${project.title} logo`}
                  className="h-5 w-5 rounded object-contain"
                />
              )}
              <span className="mono text-[10px]" style={{ color: theme.muted }}>
                {project.liveUrl
                  ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
                  : project.shortTag}
              </span>
            </div>
            <span
              className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium"
              style={{ backgroundColor: theme.accent, color: theme.accentText }}
            >
              {project.liveUrl ? "Live Platform" : project.liveLabel}
            </span>
          </div>

          {project.media?.desktop && (
            <img
              src={project.media.desktop}
              alt={`${project.title} desktop preview`}
              className="w-full object-cover object-top"
            />
          )}
        </div>

        {project.pills && (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.pills.map((pill) => (
              <span
                key={pill}
                className="rounded-full border px-3 py-1 text-xs font-medium"
                style={{
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                }}
              >
                {pill}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (project.layout === "dossier") {
    return (
      <div className="relative">
        <div
          className="overflow-hidden rounded-2xl border shadow-2xl"
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        >
          <div
            className="flex items-center justify-between border-b px-4 py-3"
            style={{ borderColor: theme.border }}
          >
            <div className="flex items-center gap-2">
              {project.media?.icon && (
                <img
                  src={project.media.icon}
                  alt={`${project.title} logo`}
                  className="h-5 w-5 rounded object-contain"
                />
              )}
              <span className="mono text-[10px]" style={{ color: theme.muted }}>
                versatilearm.com · WebGL 3D
              </span>
            </div>
            <span
              className="-rotate-3 rounded border px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest"
              style={{ borderColor: theme.accent, color: theme.accent }}
            >
              LIVE 3D MODEL
            </span>
          </div>

          {project.media?.desktop ? (
            <img
              src={project.media.desktop}
              alt={`${project.title} desktop preview`}
              className="w-full object-cover object-top"
            />
          ) : (
            <div className="p-6 text-sm" style={{ color: theme.muted }}>
              {project.summary}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (project.layout === "tilted-marquee") {
    return (
      <div className="relative py-4">
        <div
          className="relative rotate-1 overflow-hidden rounded-2xl border shadow-2xl transition-transform duration-500 hover:rotate-0"
          style={{
            backgroundColor: theme.surface,
            borderColor: theme.border,
            boxShadow: `10px 10px 0px ${theme.accent}`,
          }}
        >
          <div
            className="flex items-center justify-between border-b px-4 py-3"
            style={{ borderColor: theme.border }}
          >
            <span
              className="rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase"
              style={{
                backgroundColor: theme.accent,
                color: theme.accentText,
              }}
            >
              {project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </span>
            <span className="mono text-[10px]" style={{ color: theme.muted }}>
              {project.year}
            </span>
          </div>

          {project.media?.desktop ? (
            <img
              src={project.media.desktop}
              alt={`${project.title} desktop preview`}
              className="block h-auto w-full"
            />
          ) : (
            <div className="p-6 text-sm" style={{ color: theme.muted }}>
              {project.summary}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (project.layout === "category-pills") {
    return (
      <div
        className="overflow-hidden rounded-2xl border p-6 shadow-xl"
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
      >
        <div
          className="mb-4 flex items-center justify-between border-b pb-3"
          style={{ borderColor: theme.border }}
        >
          <span className="mono text-[10px]" style={{ color: theme.accent }}>
            {project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          </span>
          <span className="mono text-[10px]" style={{ color: theme.muted }}>
            {project.year}
          </span>
        </div>

        {project.media?.desktop ? (
          <img
            src={project.media.desktop}
            alt={`${project.title} desktop preview`}
            className="block h-auto w-full rounded-xl"
          />
        ) : (
          <div
            className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-dashed p-6 text-center"
            style={{ borderColor: theme.border, backgroundColor: theme.bg }}
          >
            <p className="font-display text-xl font-semibold">{project.title}</p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed" style={{ color: theme.muted }}>
              {project.summary}
            </p>
          </div>
        )}
      </div>
    );
  }

  if (project.layout === "mobile-fan") {
    return (
      <div className="relative flex items-center justify-center gap-3 py-6 sm:gap-5">
        {[
          {
            tilt: "-rotate-6 translate-y-3",
            mood: "Playful",
            msg: "Wait—did you actually just say that?",
          },
          {
            tilt: "rotate-0 z-10 scale-105",
            mood: "Confident",
            msg: "Thursday at 7 works. Coffee spot on 4th?",
          },
          {
            tilt: "rotate-6 translate-y-3",
            mood: "Classy",
            msg: "Sounds lovely—looking forward to it.",
          },
        ].map((phone) => (
          <div
            key={phone.mood}
            className={`flex h-64 w-36 flex-col justify-between rounded-[1.75rem] border p-3.5 shadow-2xl transition-transform duration-300 hover:-translate-y-2 sm:h-72 sm:w-44 ${phone.tilt}`}
            style={{
              backgroundColor: theme.surface,
              borderColor: theme.border,
            }}
          >
            <div className="flex items-center justify-between">
              <span
                className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                style={{
                  backgroundColor: theme.accent,
                  color: theme.accentText,
                }}
              >
                {phone.mood}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
            </div>

            <div
              className="rounded-2xl border p-3 text-xs leading-relaxed"
              style={{ borderColor: theme.border, backgroundColor: theme.bg }}
            >
              “{phone.msg}”
            </div>

            <div
              className="flex items-center justify-between text-[10px]"
              style={{ color: theme.muted }}
            >
              <span>0.9s</span>
              <span>Copy ↗</span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="mx-auto max-w-4xl overflow-hidden rounded-2xl border p-6 shadow-2xl sm:p-8"
      style={{ backgroundColor: theme.surface, borderColor: theme.border }}
    >
      <div
        className="mb-5 flex items-center justify-between border-b pb-4"
        style={{ borderColor: theme.border }}
      >
        <span className="font-serif-i text-xl">{project.title}</span>
        <span className="mono text-[10px]" style={{ color: theme.muted }}>
          {project.caseStudy.metrics[0]?.value} {project.caseStudy.metrics[0]?.label}
        </span>
      </div>
      <div className="grid gap-4 text-left sm:grid-cols-3">
        {project.highlights.slice(0, 3).map((item, idx) => (
          <div
            key={item}
            className="rounded-xl border p-4"
            style={{ borderColor: theme.border, backgroundColor: theme.bg }}
          >
            <p className="mono text-[10px]" style={{ color: theme.accent }}>
              0{idx + 1} · Feature
            </p>
            <p className="mt-2 text-sm font-medium">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
