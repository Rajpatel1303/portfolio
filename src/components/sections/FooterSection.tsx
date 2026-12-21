import { ArrowUp } from "lucide-react";
import { siteProfile } from "@/data/profile";

export function FooterSection() {
  return (
    <footer className="overflow-hidden px-5 pb-6 pt-24 sm:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <p
          aria-hidden="true"
          className="font-display select-none whitespace-nowrap text-[clamp(64px,24vw,380px)] font-bold leading-[0.78] tracking-[-0.06em]"
        >
          {siteProfile.wordmark}
          <span className="text-[#ff4a1c]">.</span>
        </p>

        <div className="mono mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/20 pt-5">
          <span>
            © {siteProfile.year} {siteProfile.name} — {siteProfile.role}
          </span>
          <span>Built with Next.js · Motion · GSAP · Lenis</span>
          <a
            href="#top"
            data-cursor="Top"
            className="inline-flex items-center gap-1 underline underline-offset-4 transition-colors hover:text-[#ff4a1c]"
          >
            Back to top
            <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
