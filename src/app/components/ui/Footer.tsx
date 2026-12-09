"use client";

import { ArrowUpRight } from "lucide-react";
import { BRAND, CONTACT_DETAILS, NAV_LINKS, SOCIAL_LINKS } from "@/lib/portfolio-data";
import DevDaveLogo from "./DevDaveLogo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      data-nav-theme="dark"
      className="relative overflow-hidden border-t border-white/[0.08] bg-dd-black pt-16 pb-10 text-dd-light sm:pt-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top Multi-Column Studio Info */}
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-12 md:gap-8">
          {/* Positioning & Status */}
          <div className="space-y-5 md:col-span-5">
            <DevDaveLogo theme="dark" showSolutions />
            <p className="text-xl font-medium leading-[1.45] tracking-[-0.02em] text-dd-light sm:text-2xl">
              {BRAND.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-dd-muted">
              Software engineering, scalable architectures, mobile applications, and applied AI
              systems crafted from {BRAND.location}.
            </p>
            <div className="pt-1">
              <a
                href={CONTACT_DETAILS.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-dd-mint/30 bg-dd-emerald-dark/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-dd-mint transition-colors hover:bg-dd-mint hover:text-dd-black"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 md:col-start-7">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-dd-muted">
              Navigation
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-dd-light/75 transition-colors hover:text-dd-mint"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#process"
                  className="text-dd-light/75 transition-colors hover:text-dd-mint"
                >
                  Process
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-dd-muted">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-dd-light/75 transition-colors hover:text-dd-mint"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-dd-muted">
              Direct
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="break-all text-dd-light/75 transition-colors hover:text-dd-mint"
                >
                  {CONTACT_DETAILS.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_DETAILS.phoneHref}
                  className="text-dd-light/75 transition-colors hover:text-dd-mint"
                >
                  {CONTACT_DETAILS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.resumePath}
                  download={BRAND.resumeFilename}
                  className="text-dd-mint transition-colors hover:text-dd-mint-soft"
                >
                  Download Resume
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Monumental Architectural Wordmark (Signature Studio Finale) */}
        <div
          className="select-none border-t border-white/[0.08] py-8 sm:py-10"
          aria-hidden="true"
        >
          <p className="w-full text-center text-[clamp(3.6rem,17.2vw,14.5rem)] font-extrabold leading-[0.84] tracking-[-0.055em] text-transparent bg-clip-text bg-gradient-to-b from-dd-mint via-dd-mint-soft/85 to-dd-emerald-dark/35">
            {BRAND.shortName}
          </p>
        </div>

        {/* Minimal Legal / Location Baseline */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-dd-muted sm:flex-row">
          <p>
            &copy; {currentYear} {BRAND.name} · {BRAND.owner}
          </p>
          <p>{BRAND.location}</p>
        </div>
      </div>
    </footer>
  );
}
