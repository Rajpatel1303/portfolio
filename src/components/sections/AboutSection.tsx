import { siteProfile } from "@/data/profile";
import { SplitReveal } from "@/components/motion/SplitReveal";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-2">
          <span className="mono text-[#121210]/65">{siteProfile.about.label}</span>
        </div>

        <div className="space-y-12 lg:col-span-10">
          <SplitReveal
            as="h2"
            text={siteProfile.about.lead}
            className="font-display text-[clamp(28px,4.1vw,56px)] font-semibold leading-[1.06] tracking-[-0.03em]"
          />

          <div className="grid gap-8 border-t border-black/15 pt-8 md:grid-cols-2">
            <p className="font-serif-i text-2xl leading-snug text-[#121210]/90 sm:text-[1.7rem]">
              {siteProfile.about.italicParagraph}
            </p>
            <p className="text-base leading-relaxed text-[#121210]/75 sm:text-lg">
              {siteProfile.about.bodyParagraph}
            </p>
          </div>

          <div className="grid border-t border-black/15 md:grid-cols-3">
            {siteProfile.about.pillars.map((pillar, idx) => (
              <div
                key={pillar.code}
                className={`py-8 ${
                  idx > 0
                    ? "border-t border-black/15 md:border-l md:border-t-0 md:pl-8"
                    : ""
                } ${idx < 2 ? "md:pr-8" : ""}`}
              >
                <span
                  className={`mono text-xs font-medium ${
                    idx === 0 ? "text-[#ff4a1c]" : "text-[#121210]/55"
                  }`}
                >
                  {pillar.code}
                </span>
                <h3 className="font-display mt-3 text-xl font-semibold tracking-tight">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#121210]/75">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
