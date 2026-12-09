"use client";

import { ArrowUpRight } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/lib/portfolio-data";
import { FadeReveal, LineReveal, SectionEyebrow } from "../ui/Reveal";

function ServiceDeliverables({
  items,
  tone,
}: {
  items: readonly string[];
  tone: "light" | "emerald" | "dark";
}) {
  const dotClass = tone === "light" ? "bg-dd-emerald" : "bg-dd-mint";
  const textClass =
    tone === "light"
      ? "text-dd-ink-dark/80"
      : tone === "emerald"
        ? "text-dd-light/90"
        : "text-dd-light/85";

  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className={`flex items-start gap-3 text-sm leading-relaxed ${textClass}`}>
          <span
            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ServiceTechList({
  technologies,
  tone,
}: {
  technologies: readonly string[];
  tone: "light" | "emerald" | "dark";
}) {
  const pillClass =
    tone === "light"
      ? "border-black/12 bg-dd-light text-dd-ink-dark/80"
      : tone === "emerald"
        ? "border-dd-mint/30 bg-dd-black/25 text-dd-mint-soft"
        : "border-white/12 bg-white/[0.04] text-dd-mint-soft";

  return (
    <div className="flex flex-wrap gap-2">
      {technologies.map((tech) => (
        <span
          key={tech}
          className={`rounded-full border px-3 py-1 font-mono text-[11px] tracking-[0.04em] ${pillClass}`}
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

function ServiceLink({
  label,
  tone,
}: {
  label: string;
  tone: "light" | "emerald" | "dark";
}) {
  const linkClass =
    tone === "light"
      ? "text-dd-ink-dark hover:text-dd-emerald"
      : "text-dd-mint hover:text-dd-mint-soft";

  return (
    <a
      href="#contact"
      className={`group/cta inline-flex items-center gap-2 text-sm font-semibold transition-colors ${linkClass}`}
    >
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
    </a>
  );
}

export default function Services() {
  const [webApp, mobileApp, backendApi, cloudDevOps, consulting] = SERVICES as readonly [
    ServiceItem,
    ServiceItem,
    ServiceItem,
    ServiceItem,
    ServiceItem,
  ];

  return (
    <section
      id="services"
      data-nav-theme="dark"
      className="relative overflow-hidden bg-dd-surface py-24 text-dd-light sm:py-32 lg:py-40"
    >
      {/* Subtle Ambient Emerald Lighting */}
      <div
        className="pointer-events-none absolute -top-28 left-[-8%] h-[420px] w-[520px] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(8, 127, 91, 0.55) 0%, rgba(6, 61, 48, 0.25) 55%, transparent 78%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <FadeReveal>
              <SectionEyebrow index="03" label="Services" theme="dark" />
            </FadeReveal>
            <h2 className="mt-6 text-[clamp(2.25rem,5vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-dd-light">
              <LineReveal>Focused engineering</LineReveal>
              <LineReveal delay={0.1}>
                for{" "}
                <span className="font-serif font-normal italic tracking-[-0.015em] text-dd-mint">
                  ambitious products.
                </span>
              </LineReveal>
            </h2>
          </div>

          <FadeReveal delay={0.14} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-base leading-[1.7] text-dd-muted lg:ml-auto">
              From initial technical architecture to production web, mobile, backend, and cloud
              delivery—every engagement is structured around measurable product outcomes.
            </p>
          </FadeReveal>
        </div>

        {/* Varied Asymmetrical Editorial Bands (Dark / Deep Emerald / Crisp Light Contrast) */}
        <div className="mt-14 space-y-6 lg:mt-20">
          {/* Band 1: Full-Width Lead Feature — 01 Web Application Development (Deep Black Anchor) */}
          <FadeReveal>
            <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-dd-black p-7 transition-colors duration-300 hover:border-dd-mint/45 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-[0.22em] text-dd-mint">
                        Service / {webApp.number}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dd-muted">
                        Flagship Discipline
                      </span>
                    </div>
                    <h3 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-dd-light sm:text-4xl">
                      {webApp.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-base leading-[1.75] text-dd-muted">
                      {webApp.description}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <ServiceLink label="Discuss a web build" tone="dark" />
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-7 border-t border-white/10 pt-7 lg:col-span-6 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
                  <div>
                    <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-dd-muted">
                      Key Deliverables
                    </p>
                    <ServiceDeliverables items={webApp.deliverables} tone="dark" />
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <ServiceTechList technologies={webApp.technologies} tone="dark" />
                  </div>
                </div>
              </div>
            </article>
          </FadeReveal>

          {/* Band 2: Asymmetrical 7 / 5 Split — 02 Mobile (Deep Emerald) + 03 Backend (High-Contrast Off-White) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 02 Mobile Application Development — Deep Emerald Anchor */}
            <FadeReveal delay={0.06} className="lg:col-span-7">
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-dd-mint/20 bg-dd-emerald-dark p-7 text-dd-light transition-colors duration-300 hover:border-dd-mint/50 sm:p-10">
                <div
                  className="dd-dot-matrix-subtle pointer-events-none absolute inset-0 opacity-55"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full blur-[95px]"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(84,230,176,0.3) 0%, transparent 72%)",
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-dd-mint">
                      Service / {mobileApp.number}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dd-mint-soft/75">
                      iOS &amp; Android
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-dd-light sm:text-3xl">
                    {mobileApp.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-[15px] leading-[1.75] text-dd-light/80">
                    {mobileApp.description}
                  </p>

                  <div className="mt-7">
                    <ServiceDeliverables items={mobileApp.deliverables} tone="emerald" />
                  </div>
                </div>

                <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
                  <ServiceTechList technologies={mobileApp.technologies} tone="emerald" />
                  <ServiceLink label="Build a mobile app" tone="emerald" />
                </div>
              </article>
            </FadeReveal>

            {/* 03 Backend Engineering & API Development — Crisp Editorial Off-White Plate */}
            <FadeReveal delay={0.12} className="lg:col-span-5">
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-black/10 bg-dd-light p-7 text-dd-ink-dark transition-colors duration-300 hover:border-dd-emerald/60 sm:p-10">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-dd-emerald">
                    Service / {backendApi.number}
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-dd-ink-dark sm:text-3xl">
                    {backendApi.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.75] text-dd-muted-light">
                    {backendApi.description}
                  </p>
                  <div className="mt-7">
                    <ServiceDeliverables items={backendApi.deliverables} tone="light" />
                  </div>
                </div>

                <div className="mt-8 space-y-5 border-t border-black/10 pt-6">
                  <ServiceTechList technologies={backendApi.technologies} tone="light" />
                  <ServiceLink label="Architect your backend" tone="light" />
                </div>
              </article>
            </FadeReveal>
          </div>

          {/* Band 3: Reversed Asymmetrical 5 / 7 Split — 04 Cloud/DevOps + 05 Technical Consulting */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 04 Cloud Infrastructure & DevOps — Deep Black Anchor */}
            <FadeReveal delay={0.06} className="lg:col-span-5">
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-dd-black p-7 text-dd-light transition-colors duration-300 hover:border-dd-mint/45 sm:p-10">
                <div
                  className="pointer-events-none absolute -top-20 -left-20 h-56 w-56 rounded-full opacity-40 blur-[95px]"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(8,127,91,0.55) 0%, transparent 72%)",
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-dd-mint">
                    Service / {cloudDevOps.number}
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-dd-light sm:text-3xl">
                    {cloudDevOps.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.75] text-dd-muted">
                    {cloudDevOps.description}
                  </p>
                  <div className="mt-7">
                    <ServiceDeliverables items={cloudDevOps.deliverables} tone="dark" />
                  </div>
                </div>

                <div className="relative z-10 mt-8 space-y-5 border-t border-white/10 pt-6">
                  <ServiceTechList technologies={cloudDevOps.technologies} tone="dark" />
                  <ServiceLink label="Scale your infrastructure" tone="dark" />
                </div>
              </article>
            </FadeReveal>

            {/* 05 Technical Consulting — Split Architectural Block */}
            <FadeReveal delay={0.12} className="lg:col-span-7">
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-dd-surface-elevated p-7 text-dd-light transition-colors duration-300 hover:border-dd-mint/45 sm:p-10">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                  <div className="md:col-span-6">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-dd-mint">
                      Service / {consulting.number}
                    </span>
                    <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-dd-light sm:text-3xl">
                      {consulting.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-[1.75] text-dd-muted">
                      {consulting.description}
                    </p>
                  </div>

                  <div className="md:col-span-6 md:border-l md:border-white/10 md:pl-7">
                    <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-dd-muted">
                      Advisory Scope
                    </p>
                    <ServiceDeliverables items={consulting.deliverables} tone="dark" />
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <ServiceTechList technologies={consulting.technologies} tone="dark" />
                  <ServiceLink label="Book a consultation" tone="dark" />
                </div>
              </article>
            </FadeReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
