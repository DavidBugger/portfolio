"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import {
  BRAND,
  HERO_WORK_PREVIEW,
  getDisplayHost,
  isValidExternalUrl,
} from "@/lib/portfolio-data";
import { STUDIO_EASE } from "@/lib/motion";
import { FadeReveal, LineReveal } from "../ui/Reveal";
import { DevDaveMark } from "../ui/DevDaveLogo";

export default function Hero() {
  const [portraitColorActive, setPortraitColorActive] = useState(false);

  return (
    <section
      id="hero"
      data-nav-theme="light"
      className="relative overflow-hidden bg-dd-light pt-24 pb-20 text-dd-ink-dark sm:pt-28 sm:pb-24 lg:pt-28 lg:pb-28"
    >
      {/* Subtle Architectural Emerald Glow + Watermark Behind Right Portrait */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Soft Mint / Emerald Studio Rim Glow */}
        <div
          className="absolute top-[2%] right-[-8%] h-[620px] w-[700px] rounded-full blur-[120px] opacity-80 sm:right-0 sm:h-[700px] sm:w-[760px]"
          style={{
            background:
              "radial-gradient(ellipse at 55% 45%, rgba(84, 230, 176, 0.44) 0%, rgba(8, 127, 91, 0.16) 44%, transparent 74%)",
          }}
        />
        {/* Crisp Circular Editorial Orbit Accent */}
        <div className="absolute top-12 right-[2%] hidden h-[540px] w-[540px] rounded-full border border-dd-emerald/15 lg:block xl:right-[6%] xl:h-[600px] xl:w-[600px]" />
        {/* Giant Subtle Geometric "D" Brand Watermark */}
        <div className="absolute top-20 right-[6%] hidden text-dd-emerald opacity-[0.065] lg:block xl:right-[10%]">
          <DevDaveMark monochrome className="h-[420px] w-[420px] xl:h-[470px] xl:w-[470px]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Main Asymmetrical Split Hero (Left Editorial Statement + Oversized Interactive Portrait) */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-4">
          {/* Left Column: High-Impact Typography & Conversion CTAs */}
          <div className="relative z-20 pb-2 lg:col-span-6 lg:pb-16 xl:col-span-6">
            {/* Location Eyebrow Pill */}
            <FadeReveal immediate delay={0.04} y={10} className="mb-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-dd-emerald/20 bg-white/85 px-3.5 py-1.5 backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5 text-dd-emerald" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-dd-ink-dark/80">
                  {BRAND.location}
                </span>
              </div>
            </FadeReveal>

            {/* Oversized Editorial Headline */}
            <h1 className="max-w-[13ch] text-[clamp(2.75rem,5.5vw,5.1rem)] font-bold leading-[1.01] tracking-[-0.045em] text-dd-ink-dark">
              <LineReveal immediate delay={0.1}>
                I build digital
              </LineReveal>
              <LineReveal immediate delay={0.18}>
                products that
              </LineReveal>
              <LineReveal immediate delay={0.26}>
                move businesses <span className="text-dd-emerald">forward.</span>
              </LineReveal>
            </h1>

            {/* Supporting Positioning Description */}
            <FadeReveal immediate delay={0.36} y={14} className="mt-6 max-w-[520px]">
              <p className="text-base leading-[1.7] text-dd-muted-light sm:text-[18px]">
                Software engineer, digital product builder and technical partner based in{" "}
                <span className="font-medium text-dd-ink-dark">{BRAND.location}</span> — creating
                scalable web applications, intelligent systems and mobile experiences that solve
                real business problems.
              </p>
            </FadeReveal>

            {/* Editorial Action Row */}
            <FadeReveal
              immediate
              delay={0.44}
              y={14}
              className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 border-b-2 border-dd-emerald pb-1.5 text-[15px] font-semibold text-dd-emerald transition-colors hover:border-dd-emerald-dark hover:text-dd-emerald-dark"
              >
                <span>Explore selected work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-dd-black pl-6 pr-2 py-2 text-sm font-semibold text-dd-light transition-all duration-300 hover:bg-dd-emerald-dark"
              >
                <span>Let&apos;s Build Something</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-dd-mint text-dd-black transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.25} />
                </span>
              </a>

              <a
                href={BRAND.resumePath}
                download={BRAND.resumeFilename}
                className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-dd-muted-light transition-colors hover:text-dd-emerald"
              >
                <Download className="h-3.5 w-3.5 text-dd-emerald" />
                <span>Resume PDF</span>
              </a>
            </FadeReveal>
          </div>

          {/* Right Column: Enlarged Editorial Monochrome-to-Color Cutout Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.14, ease: STUDIO_EASE }}
            className="relative mx-auto flex w-full max-w-[440px] items-end justify-center sm:max-w-[500px] lg:col-span-6 lg:max-w-none lg:justify-end"
          >
            <button
              type="button"
              onClick={() => setPortraitColorActive((prev) => !prev)}
              aria-pressed={portraitColorActive}
              aria-label="Toggle color view of David Akanang's portrait"
              className="group/portrait relative flex w-full max-w-[460px] cursor-pointer items-end justify-center rounded-2xl focus-visible:outline-2 focus-visible:outline-dd-emerald sm:max-w-[510px] lg:max-w-[560px] xl:max-w-[600px]"
            >
              {/* Dynamic Emerald Halo That Brightens Smoothly on Hover */}
              <div
                className={`pointer-events-none absolute inset-x-4 bottom-8 top-6 rounded-full blur-[65px] transition-all duration-700 ${
                  portraitColorActive
                    ? "scale-105 opacity-95"
                    : "opacity-55 group-hover/portrait:scale-105 group-hover/portrait:opacity-95"
                }`}
                style={{
                  background:
                    "radial-gradient(circle at 55% 45%, rgba(84, 230, 176, 0.45) 0%, rgba(8, 127, 91, 0.18) 54%, transparent 78%)",
                }}
                aria-hidden="true"
              />

              <div
                className="relative aspect-[930/1050] w-full select-none"
                style={{
                  maskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
                  WebkitMaskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
                }}
              >
                <Image
                  src={BRAND.heroCutoutImage}
                  alt="David Akanang — Software Engineer and Digital Product Builder"
                  fill
                  priority
                  sizes="(max-width: 640px) 440px, (max-width: 1024px) 510px, 600px"
                  className={`object-contain object-bottom drop-shadow-[0_22px_45px_rgba(6,61,48,0.16)] transition-all duration-700 ease-out will-change-[filter,transform] ${
                    portraitColorActive
                      ? "grayscale-0 contrast-100 saturate-105 scale-[1.015]"
                      : "grayscale contrast-[1.08] group-hover/portrait:grayscale-0 group-hover/portrait:contrast-100 group-hover/portrait:saturate-105 group-hover/portrait:scale-[1.015]"
                  }`}
                />
              </div>
            </button>
          </motion.div>
        </div>

        {/* Top-Notch Above-The-Fold Selected Work Studio Showcase Cards */}
        <FadeReveal immediate delay={0.48} y={20} className="relative z-20 mt-6 lg:-mt-8">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-dd-muted-light">
              <span className="h-[1.5px] w-7 bg-dd-emerald" aria-hidden="true" />
              <span>Selected Work</span>
              <span className="hidden text-dd-ink-dark/30 sm:inline">·</span>
              <span className="hidden text-dd-ink-dark/60 sm:inline">04 Flagship Previews</span>
            </div>

            <a
              href="#expertise"
              className="group hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-dd-muted-light transition-colors hover:text-dd-emerald sm:inline-flex"
            >
              <span>Scroll for expertise</span>
              <ArrowDown className="h-3.5 w-3.5 text-dd-emerald transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
            {HERO_WORK_PREVIEW.map((project, idx) => {
              const targetHref = isValidExternalUrl(project.liveUrl)
                ? project.liveUrl
                : "#projects";
              const isExternal = targetHref.startsWith("http");
              const displayHost = getDisplayHost(project.liveUrl);
              const isEmeraldTone = idx === 1 || idx === 2;

              return (
                <a
                  key={project.slug}
                  href={targetHref}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className={`group relative overflow-hidden rounded-2xl border transition-all duration-500 hover:-translate-y-1 ${
                    isEmeraldTone
                      ? "border-dd-mint/20 bg-[#062920] text-dd-light hover:border-dd-mint/55 hover:shadow-[0_24px_60px_-24px_rgba(6,61,48,0.65)]"
                      : "border-black/15 bg-dd-black text-dd-light hover:border-dd-mint/50 hover:shadow-[0_24px_60px_-24px_rgba(8,11,10,0.6)]"
                  }`}
                >
                  {/* Subtle Ambient Corner Glow on Hover */}
                  <div
                    className="pointer-events-none absolute -top-20 -left-16 h-48 w-48 rounded-full opacity-0 blur-[70px] transition-opacity duration-500 group-hover:opacity-65"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(84,230,176,0.45) 0%, transparent 72%)",
                    }}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 grid grid-cols-1 items-stretch sm:min-h-[214px] sm:grid-cols-12">
                    {/* Left Editorial Info Column */}
                    <div className="order-2 flex flex-col justify-between p-5 sm:order-1 sm:col-span-5 sm:p-6">
                      <div>
                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
                          <span className="text-dd-mint">0{idx + 1}</span>
                          <span className="text-white/25">/</span>
                          <span className="truncate text-dd-light/65">{project.category}</span>
                        </div>

                        <h2 className="mt-3 text-lg font-bold tracking-[-0.025em] text-dd-light transition-colors group-hover:text-dd-mint sm:text-xl">
                          {project.shortTitle ?? project.title}
                        </h2>
                        <p className="mt-1.5 text-xs leading-relaxed text-dd-light/70 sm:text-[13px]">
                          {project.heroTagline ?? project.category}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                        <span className="truncate font-mono text-[10px] text-dd-muted">
                          {displayHost ?? "Live Case Study"}
                        </span>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-dd-mint/30 bg-dd-mint/10 text-dd-mint transition-all duration-300 group-hover:border-dd-mint group-hover:bg-dd-mint group-hover:text-dd-black">
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>

                    {/* Right Elevated Real Product UI Frame */}
                    <div className="relative order-1 overflow-hidden px-4 pt-4 sm:order-2 sm:col-span-7 sm:px-0 sm:pt-5 sm:pl-3">
                      <div className="relative h-full w-full overflow-hidden rounded-t-xl border border-b-0 border-white/15 bg-dd-surface shadow-[0_14px_40px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-out sm:rounded-tl-xl sm:rounded-tr-none sm:border-r-0 group-hover:-translate-y-1 sm:group-hover:-translate-x-1">
                        {/* Minimal Studio Browser Top Chrome */}
                        <div className="flex items-center gap-1.5 border-b border-white/10 bg-dd-black/90 px-3 py-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                          <span className="h-1.5 w-1.5 rounded-full bg-dd-mint/70" />
                          {displayHost && (
                            <span className="ml-2 truncate font-mono text-[9px] tracking-wider text-dd-muted">
                              {displayHost}
                            </span>
                          )}
                        </div>
                        <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-auto sm:h-[calc(100%-26px)] sm:min-h-[154px]">
                          <Image
                            src={project.image}
                            alt={`${project.title} live interface preview`}
                            fill
                            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 55vw, 32vw"
                            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </FadeReveal>
      </div>
    </section>
  );
}
