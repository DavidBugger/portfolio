"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Github,
  Globe,
  Smartphone,
} from "lucide-react";
import {
  ALL_PROJECTS,
  ARCHIVE_PROJECTS,
  FEATURED_PROJECTS,
  VERIFIED_STATS,
  getDisplayHost,
  getNextSlideIndex,
  getPrevSlideIndex,
  getProjectCategories,
  getProjectSlides,
  getShowcaseSurface,
  isPortraitMobileSlide,
  isPreframedMobileSlide,
  isValidExternalUrl,
  resolveVisibleProjects,
  type ProjectItem,
} from "@/lib/portfolio-data";
import { STUDIO_EASE } from "@/lib/motion";
import { FadeReveal, LineReveal, SectionEyebrow } from "../ui/Reveal";

const CATEGORIES = getProjectCategories(ALL_PROJECTS);

const PROOF_STRIP_IMAGES = [
  { src: "/projects/oya_landing.png", alt: "Oya Riyders mobility platform preview" },
  { src: "/projects/vendrush.png", alt: "VendRush delivery infrastructure preview" },
  { src: "/projects/eventafrika-web.png", alt: "EventAfrika ticketing platform preview" },
  { src: "/projects/autorentals-web.png", alt: "Auto Rentals website preview" },
] as const;

function FeaturedProjectShowcase({
  project,
  displayIndex,
  isFiltered,
}: {
  project: ProjectItem;
  displayIndex: number;
  isFiltered: boolean;
}) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-12, 12]);

  const slides = getProjectSlides(project);
  const safeSlideIndex = slideIndex < slides.length ? slideIndex : 0;
  const currentSlide = slides[safeSlideIndex];
  const hasMultiple = slides.length > 1;
  const portraitMode = isPortraitMobileSlide(project, currentSlide, safeSlideIndex);
  const preframedMode = isPreframedMobileSlide(project, currentSlide);
  const isReversed = displayIndex % 2 === 1;
  const surface = getShowcaseSurface(project, displayIndex, isFiltered);
  const isLightPlate = surface === "light";
  const isEmeraldPlate = surface === "emerald";

  const plateClasses = isLightPlate
    ? "bg-dd-light-elevated text-dd-ink-dark border-black/[0.09] shadow-[0_28px_70px_-42px_rgba(8,11,10,0.22)] hover:border-dd-emerald/40"
    : isEmeraldPlate
      ? "bg-[#063D30] text-dd-light border-dd-mint/20 shadow-[0_28px_70px_-38px_rgba(6,61,48,0.5)] hover:border-dd-mint/45"
      : "bg-dd-black text-dd-light border-black/15 shadow-[0_28px_70px_-38px_rgba(8,11,10,0.45)] hover:border-dd-mint/40";

  const mutedText = isLightPlate
    ? "text-dd-muted-light"
    : isEmeraldPlate
      ? "text-dd-light/80"
      : "text-dd-muted";
  const accentText = isLightPlate ? "text-dd-emerald" : "text-dd-mint";
  const tagClasses = isLightPlate
    ? "border-black/12 bg-dd-light text-dd-ink-dark/80"
    : "border-white/14 bg-dd-black/35 text-dd-mint-soft";
  const primaryCtaClasses = isLightPlate
    ? "bg-dd-black text-dd-light hover:bg-dd-emerald-dark"
    : "bg-dd-mint text-dd-black hover:bg-dd-mint-soft";
  const primaryBadgeClasses = isLightPlate
    ? "bg-dd-mint text-dd-black"
    : "bg-dd-black text-dd-mint";

  const handlePrev = () => {
    setSlideIndex((prev) => getPrevSlideIndex(prev, slides.length));
  };

  const handleNext = () => {
    setSlideIndex((prev) => getNextSlideIndex(prev, slides.length));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 45) handleNext();
    else if (diff < -45) handlePrev();
    setTouchStartX(null);
  };

  const hasLive = isValidExternalUrl(project.liveUrl);
  const hasAppStore = isValidExternalUrl(project.appStoreUrl);
  const hasPlayStore = isValidExternalUrl(project.playStoreUrl);
  const hasGithub = isValidExternalUrl(project.githubUrl);
  const displayHost =
    getDisplayHost(
      project.liveUrl ?? project.appStoreUrl ?? project.playStoreUrl ?? project.githubUrl
    ) ??
    project.statusBadge ??
    null;
  const formattedNumber = String(displayIndex + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      {...(isFiltered
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.08 },
          })}
      transition={{ duration: isFiltered ? 0.45 : 0.72, ease: STUDIO_EASE }}
      className={`group relative overflow-hidden rounded-3xl border p-5 transition-all duration-500 hover:-translate-y-1 sm:p-7 lg:p-10 ${plateClasses}`}
    >
      {/* Subtle Emerald Corner Illumination on Dark / Emerald Plates */}
      {!isLightPlate && (
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-25 blur-[95px] transition-opacity duration-500 group-hover:opacity-55"
          style={{
            background: "radial-gradient(circle, rgba(84,230,176,0.45) 0%, transparent 72%)",
          }}
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-11">
        {/* Large Art-Directed Product Viewport Frame (7 Cols) */}
        <div
          ref={frameRef}
          className={`relative lg:col-span-7 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
        >
          <div
            onTouchStart={hasMultiple ? handleTouchStart : undefined}
            onTouchEnd={hasMultiple ? handleTouchEnd : undefined}
            className={`relative overflow-hidden rounded-2xl border shadow-[0_22px_55px_-28px_rgba(0,0,0,0.6)] ${
              isLightPlate
                ? "border-black/12 bg-[#0D1311]"
                : "border-white/12 bg-dd-black"
            }`}
          >
            {/* Studio Browser / App Chrome Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#0B100E] px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-dd-mint/75" />
              </div>

              {displayHost && (
                <div className="inline-flex max-w-[65%] items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 font-mono text-[10px] tracking-wider text-dd-light/70">
                  <Globe className="h-2.5 w-2.5 shrink-0 text-dd-mint" />
                  <span className="truncate">{displayHost}</span>
                </div>
              )}

              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-dd-mint">
                {project.presentation === "mobile-showcase" ? (
                  <>
                    <Smartphone className="h-3 w-3" />
                    <span className="hidden sm:inline">App</span>
                  </>
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-dd-mint" />
                )}
              </div>
            </div>

            {/* Framed Image Viewport */}
            <div
              className={`relative w-full overflow-hidden ${
                portraitMode ? "aspect-[4/5] sm:aspect-[16/10]" : "aspect-[16/10]"
              }`}
            >
              {(portraitMode || project.presentation === "square") && (
                <>
                  <div
                    className="dd-dot-matrix-subtle pointer-events-none absolute inset-0 opacity-75"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 opacity-45"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 50%, rgba(84,230,176,0.22) 0%, transparent 65%)",
                    }}
                    aria-hidden="true"
                  />
                </>
              )}

              <motion.div style={{ y: parallaxY }} className="relative h-full w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: STUDIO_EASE }}
                    className={`relative flex h-full w-full items-center justify-center ${
                      portraitMode
                        ? "p-5 pb-14 sm:p-7 sm:pb-16"
                        : project.presentation === "square"
                          ? "p-5 sm:p-7"
                          : ""
                    }`}
                  >
                    {preframedMode ? (
                      <div className="relative h-full w-full max-w-[270px]">
                        <Image
                          src={currentSlide}
                          alt={`${project.title} mobile interface — ${project.screenshotLabels?.[safeSlideIndex] ?? `screen ${safeSlideIndex + 1}`}`}
                          fill
                          sizes="(max-width: 1024px) 60vw, 270px"
                          className="object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.75)] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : portraitMode ? (
                      <div className="relative h-full aspect-[9/19.5] overflow-hidden rounded-[1.6rem] border-[3px] border-white/20 bg-dd-black shadow-[0_28px_65px_rgba(0,0,0,0.75)]">
                        <Image
                          src={currentSlide}
                          alt={`${project.title} mobile interface — ${project.screenshotLabels?.[safeSlideIndex] ?? `screen ${safeSlideIndex + 1}`}`}
                          fill
                          sizes="(max-width: 1024px) 60vw, 240px"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : project.presentation === "square" ? (
                      <div className="relative h-full aspect-square overflow-hidden rounded-xl border border-white/15 shadow-2xl">
                        <Image
                          src={currentSlide}
                          alt={`${project.title} interface preview`}
                          fill
                          sizes="(max-width: 1024px) 90vw, 45vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    ) : (
                      <Image
                        src={currentSlide}
                        alt={`${project.title} product screenshot`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* Multi-Screenshot Navigation Controls */}
              {hasMultiple && (
                <>
                  <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label={`Previous ${project.title} screenshot`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-dd-black/80 text-dd-light backdrop-blur-md transition-colors hover:border-dd-mint hover:text-dd-mint"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label={`Next ${project.title} screenshot`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-dd-black/80 text-dd-light backdrop-blur-md transition-colors hover:border-dd-mint hover:text-dd-mint"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Screen Selector Pills */}
                  <div className="absolute inset-x-3 bottom-3 z-20 flex flex-wrap items-center justify-center gap-1.5">
                    <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/15 bg-dd-black/85 p-1 backdrop-blur-md">
                      {slides.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSlideIndex(idx)}
                          className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                            safeSlideIndex === idx
                              ? "bg-dd-mint font-semibold text-dd-black"
                              : "text-dd-light/70 hover:text-dd-light"
                          }`}
                        >
                          {project.screenshotLabels?.[idx] ?? `0${idx + 1}`}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Editorial Project Specification Column (5 Cols) */}
        <div
          className={`flex flex-col justify-between space-y-6 lg:col-span-5 ${
            isReversed ? "lg:order-1 lg:pr-4" : "lg:order-2 lg:pl-4"
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className={accentText}>{formattedNumber}</span>
                <span className="opacity-35">/</span>
                <span className={mutedText}>{project.category}</span>
              </div>
              {project.role && (
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                    isLightPlate
                      ? "border-black/10 text-dd-muted-light"
                      : "border-white/12 text-dd-mint-soft/80"
                  }`}
                >
                  {project.role}
                </span>
              )}
            </div>

            <h3 className="mt-5 text-2xl font-bold leading-[1.12] tracking-[-0.03em] sm:text-3xl lg:text-[2.25rem]">
              {project.title}
            </h3>

            <p className={`mt-4 text-[15px] leading-[1.78] ${mutedText}`}>
              {project.description}
            </p>
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={`rounded-full border px-3 py-1 font-mono text-[11px] tracking-[0.03em] ${tagClasses}`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Links (Website, App Store, Google Play, GitHub, Review Status) */}
          <div
            className={`flex flex-wrap items-center gap-3 border-t pt-6 ${
              isLightPlate ? "border-black/10" : "border-white/10"
            }`}
          >
            {hasLive && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group/btn inline-flex items-center gap-3 rounded-full pl-6 pr-2 py-2 text-sm font-semibold transition-all duration-300 ${primaryCtaClasses}`}
              >
                <span>
                  {project.liveUrl!.includes("/docs")
                    ? "Explore API Docs"
                    : project.liveUrl!.includes("github.com")
                      ? "View on GitHub"
                      : hasAppStore || hasPlayStore || project.statusBadge
                        ? "Visit Website"
                        : "Visit Live Project"}
                </span>
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 ${primaryBadgeClasses}`}
                >
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
                </span>
              </a>
            )}

            {hasAppStore && (
              <a
                href={project.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  hasLive
                    ? `group/btn inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${
                        isLightPlate
                          ? "border-black/15 text-dd-ink-dark hover:border-dd-emerald hover:text-dd-emerald"
                          : "border-white/15 text-dd-light hover:border-dd-mint hover:text-dd-mint"
                      }`
                    : `group/btn inline-flex items-center gap-3 rounded-full pl-6 pr-2 py-2 text-sm font-semibold transition-all duration-300 ${primaryCtaClasses}`
                }
              >
                <span>App Store</span>
                {hasLive ? (
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                ) : (
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 ${primaryBadgeClasses}`}
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
                  </span>
                )}
              </a>
            )}

            {hasPlayStore && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  hasLive || hasAppStore
                    ? `group/btn inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${
                        isLightPlate
                          ? "border-black/15 text-dd-ink-dark hover:border-dd-emerald hover:text-dd-emerald"
                          : "border-white/15 text-dd-light hover:border-dd-mint hover:text-dd-mint"
                      }`
                    : `group/btn inline-flex items-center gap-3 rounded-full pl-6 pr-2 py-2 text-sm font-semibold transition-all duration-300 ${primaryCtaClasses}`
                }
              >
                <span>Google Play</span>
                {hasLive || hasAppStore ? (
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                ) : (
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 ${primaryBadgeClasses}`}
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
                  </span>
                )}
              </a>
            )}

            {project.statusBadge && (
              <span
                role="status"
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] ${
                  isLightPlate
                    ? "border-dd-emerald/30 bg-dd-emerald/10 text-dd-emerald-dark"
                    : "border-dd-mint/30 bg-dd-mint/10 text-dd-mint-soft"
                }`}
              >
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>{project.statusBadge}</span>
              </span>
            )}

            {hasGithub && !hasLive && !hasAppStore && !hasPlayStore && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group/btn inline-flex items-center gap-3 rounded-full pl-6 pr-2 py-2 text-sm font-semibold transition-all duration-300 ${primaryCtaClasses}`}
              >
                <Github className="h-4 w-4" />
                <span>View on GitHub</span>
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 ${primaryBadgeClasses}`}
                >
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
                </span>
              </a>
            )}

            {hasGithub && hasLive && project.githubUrl !== project.liveUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-colors ${
                  isLightPlate
                    ? "border-black/15 text-dd-ink-dark hover:border-dd-emerald"
                    : "border-white/15 text-dd-light hover:border-dd-mint"
                }`}
              >
                <Github className="h-4 w-4" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function ArchiveProjectCard({ project }: { project: ProjectItem }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const slides = getProjectSlides(project);
  const safeIdx = slideIndex < slides.length ? slideIndex : 0;
  const activeSrc = slides[safeIdx];
  const hasMultiple = slides.length > 1;
  const portraitMode = isPortraitMobileSlide(project, activeSrc, safeIdx);
  const preframedMode = isPreframedMobileSlide(project, activeSrc);
  const hasAppStore = isValidExternalUrl(project.appStoreUrl);
  const hasPlayStore = isValidExternalUrl(project.playStoreUrl);
  const primaryHref = isValidExternalUrl(project.liveUrl)
    ? project.liveUrl
    : isValidExternalUrl(project.githubUrl)
      ? project.githubUrl
      : undefined;
  const displayHost =
    getDisplayHost(primaryHref ?? project.appStoreUrl ?? project.playStoreUrl) ??
    project.statusBadge ??
    null;

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-black/[0.09] bg-dd-light-elevated p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-dd-emerald/55 hover:shadow-[0_24px_55px_-30px_rgba(6,61,48,0.3)] sm:p-6">
      {/* Subtle Mint Accent Edge on Hover */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-dd-emerald via-dd-mint to-dd-emerald transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div>
        {/* Framed Browser / Device Card Preview */}
        <div className="overflow-hidden rounded-xl border border-black/12 bg-dd-black shadow-md">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0B100E] px-3 py-2">
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
              <span className="h-1.5 w-1.5 rounded-full bg-dd-mint/75" />
            </div>
            {displayHost && (
              <span className="truncate font-mono text-[9px] tracking-wider text-dd-muted">
                {displayHost}
              </span>
            )}
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-dd-black">
            {preframedMode ? (
              <div className="dd-dot-matrix-subtle relative flex h-full w-full items-center justify-center p-2.5 pb-11">
                <div
                  className="pointer-events-none absolute inset-0 opacity-40"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 50%, rgba(84,230,176,0.22) 0%, transparent 65%)",
                  }}
                  aria-hidden="true"
                />
                <div className="relative h-full w-full max-w-[140px]">
                  <Image
                    src={activeSrc}
                    alt={`${project.title} — ${project.screenshotLabels?.[safeIdx] ?? `screen ${safeIdx + 1}`}`}
                    fill
                    sizes="(max-width: 768px) 45vw, 150px"
                    className="object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.75)] transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            ) : portraitMode ? (
              <div className="dd-dot-matrix-subtle flex h-full w-full items-center justify-center p-3 pb-11">
                <div className="relative h-full aspect-[9/19.5] overflow-hidden rounded-2xl border-2 border-white/15 shadow-xl">
                  <Image
                    src={activeSrc}
                    alt={`${project.title} mobile screenshot`}
                    fill
                    sizes="(max-width: 768px) 60vw, 160px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            ) : (
              <Image
                src={activeSrc}
                alt={`${project.title} preview`}
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
            )}

            {hasMultiple && (
              <div className="absolute inset-x-2 bottom-2 z-20 flex justify-center">
                {slides.length > 3 ? (
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-dd-black/85 px-1.5 py-1 backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() => setSlideIndex((prev) => getPrevSlideIndex(prev, slides.length))}
                      aria-label={`Previous ${project.title} screen`}
                      className="flex h-5 w-5 items-center justify-center rounded-full text-dd-light/80 transition-colors hover:bg-white/10 hover:text-dd-mint"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-dd-light">
                      {project.screenshotLabels?.[safeIdx] ?? `Screen ${safeIdx + 1}`}
                      <span className="ml-1.5 text-dd-mint">
                        {safeIdx + 1}/{slides.length}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSlideIndex((prev) => getNextSlideIndex(prev, slides.length))}
                      aria-label={`Next ${project.title} screen`}
                      className="flex h-5 w-5 items-center justify-center rounded-full text-dd-light/80 transition-colors hover:bg-white/10 hover:text-dd-mint"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-dd-black/85 p-1 backdrop-blur-md">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider transition-colors ${
                          safeIdx === idx
                            ? "bg-dd-mint font-semibold text-dd-black"
                            : "text-dd-light/70 hover:text-dd-light"
                        }`}
                      >
                        {project.screenshotLabels?.[idx] ?? `0${idx + 1}`}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-dd-emerald">
            <span className="h-1.5 w-1.5 rounded-full bg-dd-emerald" aria-hidden="true" />
            {project.category}
          </span>

          <div className="flex flex-wrap items-center gap-2.5">
            {primaryHref && (
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-dd-ink-dark/80 transition-colors hover:text-dd-emerald"
              >
                <span>
                  {primaryHref.includes("github.com")
                    ? "GitHub"
                    : hasAppStore || hasPlayStore
                      ? "Web"
                      : "Live"}
                </span>
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            )}
            {hasAppStore && (
              <a
                href={project.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-dd-ink-dark/80 transition-colors hover:text-dd-emerald"
              >
                <span>iOS</span>
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            )}
            {hasPlayStore && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-dd-ink-dark/80 transition-colors hover:text-dd-emerald"
              >
                <span>Android</span>
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            )}
            {project.statusBadge && !hasAppStore && !hasPlayStore && (
              <span className="inline-flex items-center gap-1 rounded-full border border-dd-emerald/30 bg-dd-emerald/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-dd-emerald-dark">
                <Clock className="h-2.5 w-2.5" />
                <span>In Review</span>
              </span>
            )}
          </div>
        </div>

        <h4 className="mt-2.5 text-xl font-bold tracking-[-0.025em] text-dd-ink-dark transition-colors group-hover:text-dd-emerald">
          {project.title}
        </h4>
        <p className="mt-2.5 text-sm leading-[1.7] text-dd-muted-light">
          {project.description}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-black/[0.08] pt-4">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-black/10 bg-dd-light px-2.5 py-0.5 font-mono text-[10px] text-dd-muted-light"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const {
    primary: primaryProjects,
    archive: archiveProjects,
    isFiltered,
  } = resolveVisibleProjects(FEATURED_PROJECTS, ARCHIVE_PROJECTS, activeCategory);

  return (
    <div className="bg-dd-surface">
      <section
        id="projects"
        data-nav-theme="light"
        className="relative rounded-t-[2rem] bg-dd-light py-24 text-dd-ink-dark sm:rounded-t-[3rem] sm:py-32 lg:py-40"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          {/* Editorial Section Header */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <FadeReveal>
                <SectionEyebrow index="04" label="Selected Work" theme="light" />
              </FadeReveal>
              <h2 className="mt-6 text-[clamp(2.4rem,5.5vw,4.75rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-dd-ink-dark">
                <LineReveal>Digital products</LineReveal>
                <LineReveal delay={0.1}>
                  built to{" "}
                  <span className="font-serif font-normal italic tracking-[-0.015em] text-dd-emerald">
                    endure.
                  </span>
                </LineReveal>
              </h2>
            </div>

            <FadeReveal delay={0.15} className="lg:col-span-5 lg:pb-2">
              <p className="max-w-md text-base leading-[1.7] text-dd-muted-light lg:ml-auto">
                Production platforms, mobile ecosystems, high-concurrency government portals, and
                AI-powered SaaS products delivered across real industries.
              </p>
            </FadeReveal>
          </div>

          {/* Clean Category Filter Strip */}
          <FadeReveal delay={0.18} className="mt-12 border-y border-black/10 py-5">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-[0.02em] transition-colors sm:px-5 sm:text-[13px] ${
                      isSelected
                        ? "text-dd-light"
                        : "text-dd-muted-light hover:text-dd-ink-dark"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="active-project-filter"
                        transition={{ duration: 0.35, ease: STUDIO_EASE }}
                        className="absolute inset-0 rounded-full bg-dd-black"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </FadeReveal>

          {/* Prioritized Flagship / Filtered Case-Study Showcases */}
          {primaryProjects.length > 0 && (
            <div className="mt-12 space-y-8 sm:space-y-10 lg:mt-16">
              {primaryProjects.map((project, idx) => (
                <FeaturedProjectShowcase
                  key={`${activeCategory}-${project.id}`}
                  project={project}
                  displayIndex={idx}
                  isFiltered={isFiltered}
                />
              ))}
            </div>
          )}

          {/* Signature High-Contrast Mint Proof Band */}
          <FadeReveal className="mt-20 lg:mt-24">
            <div className="relative overflow-hidden rounded-3xl bg-dd-mint p-8 text-dd-black sm:p-12 lg:p-14">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <SectionEyebrow index="TRACK RECORD" label="Verified Delivery" theme="mint" />
                  <h3 className="mt-5 text-[clamp(2rem,4.3vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-dd-black">
                    {VERIFIED_STATS[0].value} projects.
                    <br />
                    {VERIFIED_STATS[1].value} years shipping.
                  </h3>
                  <p className="mt-4 max-w-lg text-base leading-[1.7] text-dd-black/75">
                    Trusted by {VERIFIED_STATS[2].value} founders, agencies, and public-sector
                    institutions to take complex digital products from technical blueprint to live
                    production.
                  </p>
                  <div className="mt-8">
                    <a
                      href="#contact"
                      className="group inline-flex items-center gap-3 rounded-full bg-dd-black pl-7 pr-2.5 py-2.5 text-sm font-semibold text-dd-light transition-colors hover:bg-dd-emerald-dark"
                    >
                      <span>Start Your Project</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-dd-mint text-dd-black transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
                      </span>
                    </a>
                  </div>
                </div>

                {/* Curated 2×2 Real Product Visual Montage */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
                  {PROOF_STRIP_IMAGES.map((tile, idx) => (
                    <div
                      key={tile.src}
                      className={`relative aspect-[16/10] overflow-hidden rounded-xl border border-black/15 bg-dd-black shadow-lg ${
                        idx % 2 === 1 ? "sm:translate-y-4" : ""
                      }`}
                    >
                      <Image
                        src={tile.src}
                        alt={tile.alt}
                        fill
                        sizes="(max-width: 1024px) 45vw, 24vw"
                        className="object-cover object-top"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeReveal>

          {/* Remaining 7 Existing Projects Archive — "More Engineering Work" (shown in All view) */}
          {archiveProjects.length > 0 && (
            <div className="mt-20 lg:mt-24">
              <FadeReveal className="flex flex-col justify-between gap-4 border-b border-black/10 pb-6 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-dd-emerald">
                    Selected Archive
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-dd-ink-dark sm:text-3xl">
                    More Engineering Work
                  </h3>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-dd-muted-light">
                  Additional published mobile apps, open-source contributions, AI pipelines, and
                  production backends.
                </p>
              </FadeReveal>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {archiveProjects.map((project) => (
                  <ArchiveProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          )}

          {/* Fallback if filter produces empty set */}
          {primaryProjects.length === 0 && archiveProjects.length === 0 && (
            <div className="mt-16 rounded-2xl border border-black/10 bg-dd-light-elevated p-12 text-center">
              <p className="text-base text-dd-muted-light">
                No projects match this category right now.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory("All")}
                className="mt-5 rounded-full bg-dd-black px-6 py-2.5 text-sm font-semibold text-dd-light"
              >
                Show All Projects
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
