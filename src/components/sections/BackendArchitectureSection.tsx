"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Database, Server, Terminal } from "lucide-react";
import { architectureBlueprints } from "@/data/architecture";

type CodeTab = "flow" | "schema" | "api";

export function BackendArchitectureSection() {
  const [activeId, setActiveId] = useState(architectureBlueprints[0].id);
  const [activeTab, setActiveTab] = useState<CodeTab>("flow");

  const active =
    architectureBlueprints.find((item) => item.id === activeId) ??
    architectureBlueprints[0];

  return (
    <section
      id="architecture"
      className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Header */}
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-black/15 pb-8">
        <div>
          <span className="mono text-[#121210]/65">
            (Backend & Systems Architecture)
          </span>
          <h2 className="font-display mt-3 text-[clamp(36px,5.5vw,76px)] font-bold leading-[0.94] tracking-[-0.04em]">
            Under the hood<span className="text-[#ff4a1c]">.</span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#121210]/70 sm:text-base">
          Real production engineering behind the interfaces — normalized SQL
          schemas, Redis worker queues, indexed search, and REST/edge APIs.
        </p>
      </div>

      {/* Selector + Interactive Technical Inspector */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Blueprint Selector */}
        <div className="space-y-3 lg:col-span-5">
          {architectureBlueprints.map((bp) => {
            const isSelected = bp.id === active.id;
            return (
              <button
                key={bp.id}
                type="button"
                onClick={() => setActiveId(bp.id)}
                data-cursor="Inspect"
                className={`w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-[#121210] bg-[#121210] text-[#ece7db] shadow-xl"
                    : "border-black/15 bg-[#f4f0e6]/70 text-[#121210] hover:border-black/35 hover:bg-[#f4f0e6]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`mono text-[11px] ${
                      isSelected ? "text-[#ff4a1c]" : "text-[#121210]/55"
                    }`}
                  >
                    {bp.num} · {bp.project}
                  </span>
                  <span
                    className={`font-mono text-[10px] ${
                      isSelected ? "text-white/60" : "text-[#121210]/50"
                    }`}
                  >
                    {bp.highlights[0].value}
                  </span>
                </div>
                <h3 className="font-display mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                  {bp.title}
                </h3>
                <p
                  className={`mt-2 text-xs leading-relaxed sm:text-sm ${
                    isSelected ? "text-white/75" : "text-[#121210]/70"
                  }`}
                >
                  {bp.summary}
                </p>
                <p
                  className={`mt-3 font-mono text-[11px] ${
                    isSelected ? "text-white/55" : "text-[#121210]/55"
                  }`}
                >
                  {bp.stack}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right: Dark Engineering Console */}
        <div className="flex flex-col justify-between rounded-3xl border border-black/15 bg-[#121210] p-6 text-[#ece7db] shadow-2xl sm:p-8 lg:col-span-7">
          <div>
            {/* Top Bar + Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "flow", label: "System Flow", icon: Server },
                    { id: "schema", label: "SQL Schema", icon: Database },
                    { id: "api", label: "API Contract", icon: Terminal },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const isTab = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                        isTab
                          ? "bg-[#ff4a1c] text-white"
                          : "border border-white/15 text-white/70 hover:border-white/35 hover:text-white"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <Link
                href={`/work/${active.slug}`}
                className="mono inline-flex items-center gap-1 text-[11px] text-white/70 transition-colors hover:text-[#ff4a1c]"
              >
                {active.project} Case Study
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Metrics Strip */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              {active.highlights.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
                >
                  <p className="font-mono text-xs font-medium text-[#ece7db] sm:text-sm">
                    {m.value}
                  </p>
                  <p className="mono mt-0.5 text-[10px] text-white/50">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Tab Content */}
            <div className="mt-6">
              {activeTab === "flow" && (
                <ol className="space-y-3">
                  {active.flow.map((item) => (
                    <li
                      key={item.step}
                      className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <span className="mono mt-0.5 shrink-0 text-[11px] text-[#ff4a1c]">
                        {item.step}
                      </span>
                      <div>
                        <p className="font-mono text-xs font-medium text-[#ece7db]">
                          {item.layer}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-white/70 sm:text-sm">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}

              {activeTab === "schema" && (
                <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-xs leading-relaxed text-[#ece7db]/90 sm:p-5">
                  <code>{active.schemaSql}</code>
                </pre>
              )}

              {activeTab === "api" && (
                <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-xs leading-relaxed text-[#ece7db]/90 sm:p-5">
                  <code>{active.apiJson}</code>
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
