"use client";

import { ArrowUpRight, Download } from "lucide-react";
import { BRAND, VERIFIED_STATS } from "@/lib/portfolio-data";
import { FadeReveal, LineReveal, ScrollHighlightText, SectionEyebrow } from "../ui/Reveal";

const ENGINEERING_PRINCIPLES = [
  {
    index: "01",
    title: "Clean Architecture",
    detail: "Modular systems engineered for clarity, testability, and long-term maintenance.",
  },
  {
    index: "02",
    title: "Production Scale",
    detail: "Indexed queries, Redis caching, and resilient cloud pipelines built for real traffic.",
  },
  {
    index: "03",
    title: "Product Craft",
    detail: "Intentional typography, fluid motion, and interfaces clients enjoy using daily.",
  },
  {
    index: "04",
    title: "Direct Partnership",
    detail: "Clear communication and end-to-end ownership from discovery to post-launch support.",
  },
] as const;

export default function About() {
  return (
    <div className="bg-dd-black">
      <section
        id="about"
        data-nav-theme="light"
        className="relative rounded-t-[2rem] bg-dd-light py-24 text-dd-ink-dark sm:rounded-t-[3rem] sm:py-32 lg:py-40"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <FadeReveal>
            <SectionEyebrow index="02" label="About" theme="light" />
          </FadeReveal>

          {/* Pure Asymmetrical 2-Column Editorial Composition (No Redundant Portrait) */}
          <div className="mt-10 grid grid-cols-1 gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Oversized Statement + Studio Engineering Principles */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <h2 className="text-[clamp(2.55rem,5.2vw,4.75rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-dd-ink-dark">
                  <LineReveal>Engineering Ideas.</LineReveal>
                  <LineReveal delay={0.08}>Building Products.</LineReveal>
                  <LineReveal delay={0.16}>
                    Solving{" "}
                    <span className="font-serif font-normal italic tracking-[-0.015em] text-dd-emerald">
                      Problems.
                    </span>
                  </LineReveal>
                </h2>

                <FadeReveal delay={0.18} className="mt-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-dd-muted-light">
                    {BRAND.owner} · {BRAND.name} · {BRAND.location}
                  </p>
                </FadeReveal>
              </div>

              {/* Clean Architectural 2×2 Engineering Principles Grid */}
              <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14">
                {ENGINEERING_PRINCIPLES.map((principle, idx) => (
                  <FadeReveal
                    key={principle.index}
                    delay={0.06 * idx}
                    className="rounded-xl border border-black/[0.08] bg-dd-light-elevated p-5 transition-colors duration-300 hover:border-dd-emerald/40"
                  >
                    <span className="font-mono text-[11px] tracking-[0.2em] text-dd-emerald">
                      {principle.index}
                    </span>
                    <h3 className="mt-2.5 text-base font-semibold tracking-tight text-dd-ink-dark">
                      {principle.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-dd-muted-light">
                      {principle.detail}
                    </p>
                  </FadeReveal>
                ))}
              </div>
            </div>

            {/* Right Column: Scroll-Highlight Philosophy + Authentic Experience Narrative */}
            <div className="flex flex-col justify-between lg:col-span-6 lg:border-l lg:border-black/10 lg:pl-12">
              <div>
                {/* Signature Scroll-Scrubbed Highlight Thesis */}
                <div className="border-l-2 border-dd-emerald/45 pl-6">
                  <ScrollHighlightText
                    text="Turning complex business requirements into dependable web platforms, mobile apps, and intelligent backend systems engineered for real-world scale."
                    className="text-xl font-medium leading-[1.45] tracking-[-0.02em] text-dd-ink-dark sm:text-2xl lg:text-[1.75rem]"
                  />
                </div>

                {/* Preserved Authentic Background Narrative */}
                <FadeReveal delay={0.12} className="mt-10 space-y-5">
                  <p className="text-base leading-[1.8] text-dd-muted-light sm:text-[17px]">
                    I&apos;m <strong className="font-semibold text-dd-ink-dark">David Akanang</strong>{" "}
                    — a full-stack software engineer and digital product builder based in Abuja,
                    Nigeria. With over 5 years of hands-on experience across startups, agencies,
                    and enterprise teams, I design and ship complete software systems from initial
                    architecture through production deployment.
                  </p>
                  <p className="text-base leading-[1.8] text-dd-muted-light sm:text-[17px]">
                    My work combines modern frontend craftsmanship in React, Next.js, and
                    TypeScript with high-concurrency backend engineering in Python (Django,
                    FastAPI, Flask), PHP/Laravel, PostgreSQL, and Redis—alongside cross-platform
                    Flutter mobile apps and applied AI integrations. Every product is built for
                    clean maintainability, measurable performance, and lasting business value.
                  </p>
                </FadeReveal>
              </div>

              <FadeReveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-4 pt-6 border-t border-black/10">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-dd-black px-6 py-3.5 text-sm font-semibold text-dd-light transition-all duration-300 hover:bg-dd-emerald-dark"
                >
                  <span>Discuss a Project</span>
                  <ArrowUpRight className="h-4 w-4 text-dd-mint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={BRAND.resumePath}
                  download={BRAND.resumeFilename}
                  className="group inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3.5 text-sm font-semibold text-dd-ink-dark transition-all duration-300 hover:border-dd-emerald hover:bg-black/[0.03]"
                >
                  <Download className="h-4 w-4 text-dd-emerald" />
                  <span>Download Resume</span>
                </a>
              </FadeReveal>
            </div>
          </div>

          {/* Verified Existing Statistics Row (Hairline Architectural Grid) */}
          <div className="mt-20 border-t border-black/10 pt-12 lg:mt-24">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
              {VERIFIED_STATS.map((stat, idx) => (
                <FadeReveal
                  key={stat.label}
                  delay={0.08 * idx}
                  className="flex flex-col justify-between border-t border-black/10 pt-8 first:border-t-0 first:pt-0 sm:border-t-0 sm:pt-0 sm:border-l sm:pl-6 sm:first:border-l-0 sm:first:pl-0"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-5xl font-semibold tracking-[-0.04em] text-dd-ink-dark sm:text-6xl">
                      {stat.value}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-dd-emerald">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-base font-semibold text-dd-ink-dark">{stat.label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-dd-muted-light">
                      {stat.detail}
                    </p>
                  </div>
                </FadeReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
