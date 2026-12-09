"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { WORK_PROCESS } from "@/lib/portfolio-data";
import { STUDIO_EASE, STUDIO_VIEWPORT } from "@/lib/motion";
import { FadeReveal, LineReveal, SectionEyebrow } from "../ui/Reveal";

export default function WorkProcess() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.78", "end 0.55"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div className="bg-dd-light">
      <section
        id="process"
        data-nav-theme="dark"
        className="relative rounded-t-[2rem] bg-dd-surface py-24 text-dd-light sm:rounded-t-[3rem] sm:py-32 lg:py-40"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          {/* Header Row */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <FadeReveal>
                <SectionEyebrow index="05" label="Work Process" theme="dark" />
              </FadeReveal>
              <h2 className="mt-6 text-[clamp(2.25rem,5vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-dd-light">
                <LineReveal>Architect. Engineer.</LineReveal>
                <LineReveal delay={0.1}>
                  Ship with{" "}
                  <span className="font-serif font-normal italic tracking-[-0.015em] text-dd-mint">
                    precision.
                  </span>
                </LineReveal>
              </h2>
            </div>

            <FadeReveal delay={0.14} className="lg:col-span-5 lg:pb-2">
              <p className="max-w-md text-base leading-[1.7] text-dd-muted lg:ml-auto">
                A transparent, six-stage delivery rhythm that removes guesswork—keeping
                architecture, design craft, engineering quality, and launch reliability aligned at
                every step.
              </p>
            </FadeReveal>
          </div>

          {/* Scroll-Linked Editorial Timeline */}
          <div ref={timelineRef} className="relative mt-16 lg:mt-24">
            {/* Desktop Horizontal Scroll Progress Track */}
            <div className="mb-12 hidden lg:block" aria-hidden="true">
              <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  style={{
                    scaleX: prefersReduced ? 1 : smoothProgress,
                    transformOrigin: "left",
                  }}
                  className="h-full w-full bg-gradient-to-r from-dd-emerald via-dd-mint to-dd-mint-soft"
                />
              </div>
              <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-dd-muted">
                {WORK_PROCESS.map((stage) => (
                  <span key={stage.step}>
                    {stage.step} · {stage.title}
                  </span>
                ))}
              </div>
            </div>

            {/* Mobile/Tablet Vertical Spine + Responsive Editorial Sequence */}
            <div className="relative">
              {/* Vertical Progress Line (Mobile / Tablet) */}
              <div
                className="absolute top-2 bottom-2 left-[11px] w-[2px] bg-white/12 lg:hidden"
                aria-hidden="true"
              >
                <motion.div
                  style={{
                    scaleY: prefersReduced ? 1 : smoothProgress,
                    transformOrigin: "top",
                  }}
                  className="h-full w-full bg-dd-mint"
                />
              </div>

              <ol className="grid grid-cols-1 gap-6 pl-9 sm:gap-7 lg:grid-cols-3 lg:gap-6 lg:pl-0">
                {WORK_PROCESS.map((stage, idx) => (
                  <motion.li
                    key={stage.step}
                    initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={STUDIO_VIEWPORT}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.06,
                      ease: STUDIO_EASE,
                    }}
                    className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-dd-black/80 p-7 transition-all duration-300 hover:border-dd-mint/45 hover:bg-dd-black sm:p-8"
                  >
                    {/* Mobile Timeline Node Dot */}
                    <span
                      className="absolute top-8 -left-[32px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-dd-mint bg-dd-surface lg:hidden"
                      aria-hidden="true"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-dd-mint" />
                    </span>

                    <div>
                      <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                        <span className="font-mono text-3xl font-medium tracking-[-0.04em] text-dd-mint transition-colors group-hover:text-dd-mint-soft sm:text-4xl">
                          {stage.step}
                        </span>
                        <span className="h-2 w-2 rounded-full bg-dd-mint/35 transition-colors duration-300 group-hover:bg-dd-mint" />
                      </div>

                      <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-dd-light">
                        {stage.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.72] text-dd-muted">
                        {stage.description}
                      </p>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-white/[0.08] pt-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-dd-muted">
                        Output
                      </span>
                      <span className="font-mono text-[11px] font-medium text-dd-mint-soft">
                        {stage.deliverable}
                      </span>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
