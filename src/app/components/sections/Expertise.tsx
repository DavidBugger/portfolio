"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TECHNICAL_EXPERTISE } from "@/lib/portfolio-data";
import { STUDIO_EASE } from "@/lib/motion";
import { FadeReveal, LineReveal, SectionEyebrow } from "../ui/Reveal";

export default function Expertise() {
  const [activeId, setActiveId] = useState<string>(TECHNICAL_EXPERTISE[0].id);
  const activeCategory =
    TECHNICAL_EXPERTISE.find((item) => item.id === activeId) ?? TECHNICAL_EXPERTISE[0];

  return (
    <section
      id="expertise"
      data-nav-theme="dark"
      className="relative overflow-x-clip rounded-t-[2.25rem] border-t border-dd-mint/30 bg-dd-black py-24 text-dd-light shadow-[0_-36px_110px_-18px_rgba(6,61,48,0.8)] sm:rounded-t-[3.25rem] sm:py-32 lg:py-40"
    >
      {/* Top Emerald Overshadow Atmospheric Gradient Sweeping Into Deep Obsidian */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-[2.25rem] sm:rounded-t-[3.25rem]" aria-hidden="true">
        <div
          className="absolute inset-x-0 top-0 h-[520px]"
          style={{
            background:
              "radial-gradient(ellipse 90% 65% at 50% 0%, rgba(8, 127, 91, 0.34) 0%, rgba(6, 61, 48, 0.28) 42%, rgba(8, 11, 10, 0) 80%)",
          }}
        />
        <div
          className="dd-dot-matrix absolute inset-x-0 top-0 h-[440px] opacity-55"
          style={{
            maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 100%)",
          }}
        />
        {/* Crisp Luminous Mint Top Horizon Hairline */}
        <div className="mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-dd-mint/65 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <FadeReveal>
              <SectionEyebrow index="01" label="Technical Expertise" theme="dark" />
            </FadeReveal>
            <h2 className="mt-6 text-[clamp(2.25rem,5vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-dd-light">
              <LineReveal>Five disciplines.</LineReveal>
              <LineReveal delay={0.1}>
                One <span className="text-dd-mint">engineering partner.</span>
              </LineReveal>
            </h2>
          </div>

          <FadeReveal delay={0.15} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-base leading-[1.7] text-dd-muted lg:ml-auto">
              Full-lifecycle engineering depth across interfaces, APIs, mobile apps, cloud
              infrastructure, and intelligent automation—structured like a focused product studio.
            </p>
          </FadeReveal>
        </div>

        {/* Signature Interactive Mint-Highlight Discipline Ledger + Sticky Spec Card */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left: Full-Width Stacked Discipline Rows (Reference 00:03–00:05 Move) */}
          <div className="divide-y divide-white/[0.09] border-y border-white/[0.09] lg:col-span-7">
            {TECHNICAL_EXPERTISE.map((category) => {
              const isActive = category.id === activeCategory.id;
              return (
                <div
                  key={category.id}
                  onMouseEnter={() => setActiveId(category.id)}
                  className="relative"
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-expertise-band"
                      transition={{ duration: 0.42, ease: STUDIO_EASE }}
                      className="pointer-events-none absolute inset-0 bg-dd-mint"
                    />
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveId(category.id)}
                    onFocus={() => setActiveId(category.id)}
                    aria-expanded={isActive}
                    className={`relative z-10 flex w-full flex-col gap-3 px-4 py-6 text-left transition-colors duration-300 sm:px-7 sm:py-8 ${
                      isActive ? "text-dd-black" : "text-dd-light/85 hover:text-dd-light"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`font-mono text-xs tracking-[0.2em] transition-colors ${
                            isActive ? "text-dd-black/70 font-medium" : "text-dd-mint"
                          }`}
                        >
                          {category.index}
                        </span>
                        <span className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl lg:text-[2.15rem]">
                          {category.title}
                        </span>
                      </div>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isActive
                            ? "border-dd-black/20 bg-dd-black text-dd-mint rotate-0"
                            : "border-white/15 text-dd-muted -rotate-45"
                        }`}
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    {/* Inline Compact Stack Preview on Mobile / Tablet */}
                    <div className="pl-8 sm:pl-11 lg:hidden">
                      <p
                        className={`text-sm leading-relaxed ${
                          isActive ? "text-dd-black/80" : "text-dd-muted"
                        }`}
                      >
                        {category.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {category.technologies.map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-full px-3 py-1 font-mono text-[11px] ${
                              isActive
                                ? "bg-dd-black/10 text-dd-black font-medium"
                                : "border border-white/10 text-dd-muted"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right: Elevated Architectural Spec Card (Desktop Sticky Preview) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
            <div className="relative overflow-hidden rounded-2xl border border-dd-mint/25 bg-dd-surface p-8 xl:p-10">
              <div
                className="dd-dot-matrix-subtle pointer-events-none absolute inset-0 opacity-60"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full blur-[90px]"
                style={{
                  background: "radial-gradient(circle, rgba(84,230,176,0.24) 0%, transparent 72%)",
                }}
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.32, ease: STUDIO_EASE }}
                  className="relative z-10 flex min-h-[380px] flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-5">
                      <span className="font-mono text-xs uppercase tracking-[0.22em] text-dd-mint">
                        Discipline {activeCategory.index}
                      </span>
                      <span className="font-mono text-[11px] text-dd-muted">
                        {activeCategory.highlightMetric}
                      </span>
                    </div>

                    <h3 className="mt-7 text-3xl font-semibold tracking-[-0.03em] text-dd-light">
                      {activeCategory.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-[1.75] text-dd-muted">
                      {activeCategory.summary}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-dd-muted">
                      Core Technologies &amp; Capabilities
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeCategory.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-dd-mint/25 bg-dd-emerald-dark/45 px-3.5 py-1.5 font-mono text-xs text-dd-mint-soft"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
