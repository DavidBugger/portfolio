"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Hero from "./Hero";
import Expertise from "./Expertise";

/**
 * Coordinates the scroll-driven emerald green overshadow transition
 * between the Light Editorial Hero and the Dark Technical Expertise curtain.
 */
export default function HeroExpertiseStage() {
  const expertiseSentinelRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: expertiseSentinelRef,
    offset: ["start 0.96", "start 0.14"],
  });

  // Hero gently recedes underneath the full-bleed emerald shadow wash
  const heroScale = useTransform(scrollYProgress, [0, 1], prefersReduced ? [1, 1] : [1, 0.968]);
  const heroY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, 26]);
  const overshadowOpacity = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    prefersReduced ? [0, 0, 0] : [0, 0.76, 0.96]
  );

  // Emerald aura intensifies at the leading edge of Expertise as it rises over Hero
  const curtainY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [32, 0]);
  const horizonGlowOpacity = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    prefersReduced ? [0.75, 0.75, 0.75] : [0.25, 1, 0.88]
  );

  return (
    <div className="relative bg-dd-light">
      {/* Full-Bleed Hero Stage With Edge-to-Edge Emerald Overshadow Veil */}
      <div className="relative z-10 overflow-hidden bg-dd-light">
        <motion.div
          style={{ scale: heroScale, y: heroY }}
          className="origin-bottom will-change-transform"
        >
          <Hero />
        </motion.div>

        {/* Full-Width Emerald Green Shadow Sweeping Edge-to-Edge Over Hero On Scroll */}
        <motion.div
          style={{ opacity: overshadowOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30"
        >
          <div
            className="h-full w-full"
            style={{
              background:
                "linear-gradient(to top, rgba(6, 61, 48, 0.95) 0%, rgba(8, 127, 91, 0.64) 38%, rgba(6, 61, 48, 0.3) 72%, rgba(8, 11, 10, 0.14) 100%)",
            }}
          />
        </motion.div>
      </div>

      {/* Rising Emerald-Crowned Expertise Curtain */}
      <div ref={expertiseSentinelRef} className="relative z-20 -mt-8 sm:-mt-12">
        {/* Luminous Emerald Shadow Rim Projecting Upward Onto Hero */}
        <motion.div
          style={{ opacity: horizonGlowOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 inset-x-0 z-10 mx-auto h-40 max-w-[1280px] rounded-full blur-[95px]"
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(84, 230, 176, 0.58) 0%, rgba(8, 127, 91, 0.68) 45%, rgba(6, 61, 48, 0.36) 75%, transparent 100%)",
            }}
          />
        </motion.div>

        <motion.div style={{ y: curtainY }} className="relative z-20 will-change-transform">
          <Expertise />
        </motion.div>
      </div>
    </div>
  );
}
