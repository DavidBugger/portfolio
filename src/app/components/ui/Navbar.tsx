"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Download, Menu, X } from "lucide-react";
import { BRAND, CONTACT_DETAILS, NAV_LINKS } from "@/lib/portfolio-data";
import { STUDIO_EASE } from "@/lib/motion";
import DevDaveLogo from "./DevDaveLogo";

type NavTheme = "dark" | "light";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [navTheme, setNavTheme] = useState<NavTheme>("light");

  useEffect(() => {
    const updateNavState = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      const probeY = 48;
      const themedSections = document.querySelectorAll<HTMLElement>("[data-nav-theme]");
      let detectedTheme: NavTheme = "light";
      let detectedSection = "";

      themedSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const themeAttr = section.getAttribute("data-nav-theme");
          detectedTheme = themeAttr === "dark" ? "dark" : "light";
          if (section.id) {
            detectedSection = section.id;
          }
        }
      });

      setNavTheme(scrollY <= 20 ? "light" : detectedTheme);
      setActiveSection(detectedSection);
    };

    updateNavState();
    window.addEventListener("scroll", updateNavState, { passive: true });
    window.addEventListener("resize", updateNavState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateNavState);
      window.removeEventListener("resize", updateNavState);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const isDarkBar = isOpen || navTheme === "dark";

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: STUDIO_EASE }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isDarkBar
            ? isScrolled || isOpen
              ? "border-b border-white/[0.08] bg-dd-black/84 text-dd-light backdrop-blur-xl"
              : "border-b border-transparent bg-transparent text-dd-light"
            : isScrolled
              ? "border-b border-black/[0.08] bg-dd-light/88 text-dd-ink-dark backdrop-blur-xl"
              : "border-b border-transparent bg-transparent text-dd-ink-dark"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12"
        >
          {/* Crisp Geometric "D" Brand Logo */}
          <Link
            href="#hero"
            onClick={() => setIsOpen(false)}
            className="group inline-flex items-center focus-visible:rounded-md"
          >
            <DevDaveLogo theme={isDarkBar ? "dark" : "light"} />
          </Link>

          {/* Desktop Center Links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.sectionId;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`group relative py-1 text-[13px] font-medium tracking-[0.015em] transition-colors duration-200 ${
                    isActive
                      ? isDarkBar
                        ? "text-dd-mint"
                        : "text-dd-emerald"
                      : isDarkBar
                        ? "text-dd-light/70 hover:text-dd-light"
                        : "text-dd-ink-dark/70 hover:text-dd-ink-dark"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute -bottom-0.5 left-0 h-[1.5px] transition-all duration-300 ${
                      isDarkBar ? "bg-dd-mint" : "bg-dd-emerald"
                    } ${
                      isActive
                        ? "w-full opacity-100"
                        : "w-0 opacity-0 group-hover:w-full group-hover:opacity-60"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* Right Pill CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className={`group hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold tracking-[-0.01em] transition-all duration-300 ${
                isDarkBar
                  ? "bg-dd-mint text-dd-black hover:bg-dd-mint-soft"
                  : "bg-dd-black text-dd-light hover:bg-dd-emerald-dark"
              }`}
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden ${
                isDarkBar
                  ? "border-white/15 text-dd-light hover:bg-white/10"
                  : "border-black/15 text-dd-ink-dark hover:bg-black/5"
              }`}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: STUDIO_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-dd-black px-6 pt-28 pb-10 text-dd-light md:hidden"
          >
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-dd-mint">
                Navigation
              </p>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.4, ease: STUDIO_EASE }}
                    className="flex items-center justify-between py-4 text-3xl font-semibold tracking-tight text-dd-light transition-colors hover:text-dd-mint"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-dd-muted">0{idx + 1}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap gap-3">
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-dd-mint px-6 py-3.5 text-sm font-semibold text-dd-black"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.resumePath}
                  download={BRAND.resumeFilename}
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3.5 text-sm font-medium text-dd-light"
                >
                  <Download className="h-4 w-4 text-dd-mint" />
                  <span>CV</span>
                </a>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-5 text-xs text-dd-muted">
                <span>{CONTACT_DETAILS.email}</span>
                <span className="font-mono uppercase tracking-wider">{BRAND.location}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
