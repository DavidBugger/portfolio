"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND } from "@/lib/portfolio-data";
import { STUDIO_EASE } from "@/lib/motion";
import { computeLoaderProgress, formatLoaderPercent } from "@/lib/loader";
import { DevDaveMark } from "./DevDaveLogo";

const LOADER_DURATION_MS = 1150;
const LOADER_FAILSAFE_MS = 2200;
const COMPLETE_HOLD_MS = 150;

export default function PageLoader() {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const prevOverflow = document.body.style.overflow;
    if (!prefersReduced) {
      document.body.style.overflow = "hidden";
    }

    let rafId = 0;
    let exitTimer: ReturnType<typeof setTimeout> | null = null;
    let isReady = document.readyState === "complete";
    let isCancelled = false;
    const startTime = performance.now();

    const markReady = () => {
      isReady = true;
    };

    if (!isReady) {
      window.addEventListener("load", markReady, { once: true });
      if (document.fonts && "ready" in document.fonts) {
        document.fonts.ready.then(() => {
          if (!isCancelled && document.readyState !== "loading") {
            markReady();
          }
        });
      }
    }

    const tick = (now: number) => {
      if (isCancelled) return;

      if (prefersReduced) {
        document.body.style.overflow = prevOverflow;
        setProgress(100);
        setIsVisible(false);
        return;
      }

      const elapsed = now - startTime;
      const next = computeLoaderProgress(elapsed, LOADER_DURATION_MS, isReady, LOADER_FAILSAFE_MS);
      setProgress(next);

      if (next >= 100) {
        exitTimer = setTimeout(() => {
          if (isCancelled) return;
          document.body.style.overflow = prevOverflow;
          setIsVisible(false);
        }, COMPLETE_HOLD_MS);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      isCancelled = true;
      window.cancelAnimationFrame(rafId);
      if (exitTimer) {
        clearTimeout(exitTimer);
      }
      window.removeEventListener("load", markReady);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const formattedPercent = formatLoaderPercent(progress);

  return (
    <>
      <noscript>
        <style>{`.dd-page-loader{display:none!important;}`}</style>
      </noscript>

      <AnimatePresence>
        {isVisible && (
          <motion.div
            key="devdave-page-loader"
            role="status"
            aria-live="polite"
            aria-label="Loading DevDave Solutions portfolio"
            initial={{ y: "0%" }}
            exit={{
              y: "-100%",
              transition: {
                duration: 0.82,
                ease: STUDIO_EASE,
              },
            }}
            className="dd-page-loader fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-dd-black px-6 py-8 text-dd-light will-change-transform sm:px-10 sm:py-10"
          >
            {/* Atmospheric Architectural Dot Matrix & Emerald Core Aura */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div
                className="dd-dot-matrix absolute inset-0 opacity-65"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 65% 58% at 50% 50%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.25) 60%, transparent 90%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 65% 58% at 50% 50%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.25) 60%, transparent 90%)",
                }}
              />
              <div
                className="absolute top-1/2 left-1/2 h-[440px] w-[620px] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(84, 230, 176, 0.22) 0%, rgba(8, 127, 91, 0.32) 38%, rgba(6, 61, 48, 0.16) 68%, transparent 85%)",
                }}
              />
            </div>

            {/* Top Studio Header Bar */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: STUDIO_EASE }}
              className="relative z-10 mx-auto flex w-full max-w-[1380px] items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-dd-muted sm:text-[11px]"
            >
              <span className="inline-flex items-center gap-2 text-dd-light/85">
                <span className="h-1.5 w-1.5 rounded-full bg-dd-mint" aria-hidden="true" />
                <span>{BRAND.name}</span>
              </span>
              <span>{BRAND.location}</span>
            </motion.div>

            {/* Centerpiece Geometric Mark & Masked Editorial Wordmark */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.84 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: STUDIO_EASE }}
                className="relative flex items-center justify-center"
              >
                {/* Subtle Expanding Emerald Ring */}
                <motion.span
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1.35, opacity: [0, 0.45, 0.15] }}
                  transition={{ duration: 1.1, ease: STUDIO_EASE }}
                  className="pointer-events-none absolute h-20 w-20 rounded-full border border-dd-mint/35"
                  aria-hidden="true"
                />
                <DevDaveMark className="relative z-10 h-14 w-14 sm:h-16 sm:w-16" />
              </motion.div>

              <div className="mt-6 overflow-hidden">
                <motion.p
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: STUDIO_EASE }}
                  className="text-2xl font-extrabold uppercase tracking-[0.22em] text-dd-light sm:text-3xl"
                >
                  Dev<span className="text-dd-mint">Dave</span>
                </motion.p>
              </div>

              <div className="mt-2.5 overflow-hidden">
                <motion.p
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.22, ease: STUDIO_EASE }}
                  className="font-mono text-[10px] uppercase tracking-[0.26em] text-dd-muted sm:text-[11px]"
                >
                  {BRAND.tagline}
                </motion.p>
              </div>
            </div>

            {/* Bottom Precision Progress Rail & Tabular Counter */}
            <div className="relative z-10 mx-auto w-full max-w-[1380px]">
              <div className="mb-3 flex items-end justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-dd-muted sm:text-[11px]">
                  Initializing Experience
                </span>
                <span className="font-mono text-2xl font-medium tracking-[-0.04em] tabular-nums text-dd-mint sm:text-3xl">
                  {formattedPercent}
                  <span className="ml-0.5 text-sm text-dd-mint/60">%</span>
                </span>
              </div>

              <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-dd-emerald-dark via-dd-emerald to-dd-mint transition-[width] duration-75 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Leading Luminous Mint Rim On Curtain Exit */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-dd-mint/70 to-transparent"
              aria-hidden="true"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
