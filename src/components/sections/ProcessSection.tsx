import { siteProfile } from "@/data/profile";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <span className="mono text-[#121210]/65">(Process)</span>
        <h2 className="font-display text-[clamp(36px,6vw,84px)] font-bold leading-[0.92] tracking-[-0.04em]">
          Idea in, product out<span className="text-[#ff4a1c]">.</span>
        </h2>
      </div>

      <ol className="grid border-t border-black/15 lg:grid-cols-4">
        <li className="hidden py-8 pr-6 lg:block">
          <p className="text-sm leading-relaxed text-[#121210]/65">
            Every engagement moves through three tight loops—no endless slide
            decks, just working software.
          </p>
        </li>
        {siteProfile.process.map((step, idx) => (
          <li
            key={step.num}
            className="border-t border-black/15 py-8 lg:border-l lg:border-t-0 lg:px-8"
          >
            <span
              className={`mono text-xs ${
                idx === 0 ? "text-[#ff4a1c]" : "text-[#121210]/55"
              }`}
            >
              {step.num}
            </span>
            <h3 className="font-serif-i mt-3 text-4xl sm:text-5xl">
              {step.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#121210]/75">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
