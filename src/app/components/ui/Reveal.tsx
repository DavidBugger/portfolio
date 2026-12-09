"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { STUDIO_EASE, STUDIO_VIEWPORT } from "@/lib/motion";

interface LineRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

export function LineReveal({
  children,
  delay = 0,
  className = "",
  immediate = false,
}: LineRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden pb-[0.06em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: "105%", opacity: 0 }}
        {...(immediate
          ? { animate: { y: "0%", opacity: 1 } }
          : { whileInView: { y: "0%", opacity: 1 }, viewport: STUDIO_VIEWPORT })}
        transition={{
          duration: 0.85,
          delay,
          ease: STUDIO_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface FadeRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  immediate?: boolean;
}

export function FadeReveal({
  children,
  delay = 0,
  y = 20,
  className = "",
  immediate = false,
}: FadeRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: STUDIO_VIEWPORT })}
      transition={{
        duration: 0.7,
        delay,
        ease: STUDIO_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

interface SectionEyebrowProps {
  index: string;
  label: string;
  theme?: "dark" | "light" | "mint";
  className?: string;
}

export function SectionEyebrow({
  index,
  label,
  theme = "dark",
  className = "",
}: SectionEyebrowProps) {
  const dotColor =
    theme === "mint"
      ? "bg-dd-black"
      : theme === "light"
        ? "bg-dd-emerald"
        : "bg-dd-mint";

  const textColor =
    theme === "mint"
      ? "text-dd-black/80"
      : theme === "light"
        ? "text-dd-muted-light"
        : "text-dd-muted";

  const indexColor =
    theme === "mint"
      ? "text-dd-black"
      : theme === "light"
        ? "text-dd-emerald"
        : "text-dd-mint";

  return (
    <div
      className={`inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] ${textColor} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
      <span className={indexColor}>{index}</span>
      <span className="opacity-40" aria-hidden="true">
        /
      </span>
      <span>{label}</span>
    </div>
  );
}

function ScrollWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.27em]">
      {word}
    </motion.span>
  );
}

interface ScrollHighlightTextProps {
  text: string;
  className?: string;
}

/**
 * Editorial scroll-scrubbed text reveal: words smoothly brighten from muted
 * opacity to full contrast as the section moves through the viewport.
 */
export function ScrollHighlightText({ text, className = "" }: ScrollHighlightTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.86", "end 0.45"],
  });

  const words = text.split(" ");

  if (prefersReduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={containerRef} className={`relative ${className}`}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1 / words.length + 0.08);
        return (
          <ScrollWord
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}
