"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { siteProfile } from "@/data/profile";
import { projects } from "@/data/projects";

const NAV_ITEMS = [
  { num: "01", label: "Work", href: "/#work" },
  { num: "02", label: "Index", href: "/#index" },
  { num: "03", label: "Capabilities", href: "/#capabilities" },
  { num: "04", label: "Process", href: "/#process" },
  { num: "05", label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[120] flex items-center justify-between px-5 py-4 text-white mix-blend-difference sm:px-8 sm:py-5 print:hidden">
        <Link
          href="/#top"
          onClick={() => setOpen(false)}
          className="group flex flex-col leading-none"
          data-cursor="Top"
        >
          <span className="font-display text-xl font-semibold tracking-tight">
            {siteProfile.wordmark}.
          </span>
          <span className="mono mt-0.5 text-[10px] opacity-75">
            {siteProfile.role}
          </span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden items-center gap-2.5 md:flex">
            <span className="h-2 w-2 rounded-full bg-white" />
            <span className="mono text-[11px] opacity-90">
              {siteProfile.availability}
            </span>
          </div>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
            data-cursor={open ? "Close" : "Menu"}
            className="inline-flex items-center gap-3 rounded-full border border-white/40 px-4 py-1.5 transition-colors hover:border-white"
          >
            <span className="mono text-[11px]">{open ? "CLOSE" : "MENU"}</span>
            {open ? (
              <X className="h-3.5 w-3.5" />
            ) : (
              <span className="flex flex-col gap-1" aria-hidden="true">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
              </span>
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[110] flex flex-col justify-between overflow-y-auto bg-[#121210] px-5 pb-6 pt-24 text-[#ece7db] sm:px-8 sm:pb-8 sm:pt-28"
          >
            <div className="mx-auto grid w-full max-w-7xl flex-1 gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <nav aria-label="Primary" className="flex flex-col">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.num}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    data-cursor="Go"
                    className="group flex items-baseline gap-4 border-b border-white/10 py-3.5 transition-colors sm:py-4"
                  >
                    <span className="mono text-[#ff4a1c]">{item.num}</span>
                    <span className="font-display text-4xl font-semibold tracking-tight transition-all duration-300 group-hover:translate-x-3 group-hover:text-[#ff4a1c] sm:text-6xl">
                      {item.label}
                    </span>
                  </Link>
                ))}
              </nav>

              <div className="flex flex-col justify-center">
                <p className="mono mb-4 text-[#ece7db]/50">Case studies</p>
                <div className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-1">
                  {projects.map((project, idx) => (
                    <Link
                      key={project.slug}
                      href={`/work/${project.slug}`}
                      onClick={() => setOpen(false)}
                      data-cursor="Open"
                      className="group flex items-center justify-between border-b border-white/10 py-2.5 text-sm transition-colors hover:border-[#ff4a1c]/60"
                    >
                      <span className="flex items-center gap-3">
                        <span className="mono text-[#ece7db]/45">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-medium transition-colors group-hover:text-[#ff4a1c]">
                          {project.title}
                        </span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#ece7db]/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ff4a1c]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="mx-auto mt-8 flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#ece7db]/60">
              <span>
                © {siteProfile.year} {siteProfile.name} — {siteProfile.role}
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/resume"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-[#ece7db] transition-colors hover:border-[#ff4a1c] hover:text-[#ff4a1c]"
                >
                  View Resume
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href="/resume?print=1"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#ff4a1c] px-4 py-1.5 font-medium text-[#121210] transition-opacity hover:opacity-90"
                >
                  Print / Save PDF
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
