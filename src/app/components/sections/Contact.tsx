"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { toast } from "sonner";
import {
  BRAND,
  CONTACT_CHANNELS,
  CONTACT_DETAILS,
  SOCIAL_LINKS,
} from "@/lib/portfolio-data";
import { FadeReveal, LineReveal, SectionEyebrow } from "../ui/Reveal";

const CHANNEL_ICONS = {
  email: Mail,
  phone: Phone,
  location: MapPin,
} as const;

export default function Contact() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (id: string, value: string, label: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const input = document.createElement("textarea");
        input.value = value;
        input.setAttribute("readonly", "");
        input.style.position = "absolute";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopiedId(id);
      toast.success(`${label} copied to clipboard`);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2200);
    } catch {
      toast.error(`Unable to copy ${label.toLowerCase()}. Please select it manually.`);
    }
  };

  return (
    <div className="bg-dd-surface">
      <section
        id="contact"
        data-nav-theme="dark"
        className="relative overflow-hidden rounded-t-[2rem] border-t border-dd-mint/25 bg-dd-black py-24 text-dd-light sm:rounded-t-[3rem] sm:py-32 lg:py-40"
      >
      {/* Deep Emerald & Black Atmospheric Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="dd-dot-matrix absolute inset-0 opacity-60"
          style={{
            maskImage:
              "radial-gradient(ellipse 75% 55% at 50% 10%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.3) 60%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 55% at 50% 10%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.3) 60%, transparent 90%)",
          }}
        />
        <div
          className="absolute -top-36 left-1/2 h-[540px] w-[1000px] max-w-[140vw] -translate-x-1/2 rounded-full blur-[135px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(84, 230, 176, 0.22) 0%, rgba(8, 127, 91, 0.38) 38%, rgba(6, 61, 48, 0.25) 68%, transparent 86%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Commanding Closing Editorial Statement */}
        <div className="max-w-4xl">
          <FadeReveal>
            <SectionEyebrow index="06" label="Contact" theme="dark" />
          </FadeReveal>

          <h2 className="mt-7 text-[clamp(2.5rem,6vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-dd-light">
            <LineReveal>Let&apos;s Build Something</LineReveal>
            <LineReveal delay={0.1}>
              That{" "}
              <span className="font-serif font-normal italic tracking-[-0.015em] text-dd-mint">
                Matters.
              </span>
            </LineReveal>
          </h2>

          <FadeReveal delay={0.18} className="mt-6 max-w-xl">
            <p className="text-lg leading-[1.7] text-dd-muted sm:text-xl">
              Have an idea, a product to build or a technical challenge to solve? Let&apos;s talk.
            </p>
          </FadeReveal>

          {/* Prominent Contact CTAs */}
          <FadeReveal delay={0.24} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={CONTACT_DETAILS.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-dd-mint pl-7 pr-2.5 py-2.5 text-sm font-semibold text-dd-black transition-all duration-300 hover:bg-dd-mint-soft sm:text-[15px]"
            >
              <span>Schedule a Consultation</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-dd-black text-dd-mint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
              </span>
            </a>

            <a
              href={CONTACT_DETAILS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-dd-mint/30 bg-dd-emerald-dark/45 px-7 py-4 text-sm font-semibold text-dd-light backdrop-blur-md transition-all duration-300 hover:border-dd-mint hover:bg-dd-emerald-dark/75 sm:text-[15px]"
            >
              <MessageSquare className="h-4 w-4 text-dd-mint" />
              <span>Message on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 text-dd-mint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </FadeReveal>
        </div>

        {/* Two-Column Direct Channels + Calendly Booking */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/10 pt-14 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact Information & Socials */}
          <div className="flex flex-col justify-between space-y-10 lg:col-span-5">
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-dd-mint">
                Direct Channels
              </p>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {CONTACT_CHANNELS.map((channel) => {
                  const Icon = CHANNEL_ICONS[channel.id];
                  const isCopied = copiedId === channel.id;

                  return (
                    <div
                      key={channel.id}
                      className="group flex items-center justify-between gap-4 py-5"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-dd-mint/20 bg-dd-surface text-dd-mint transition-colors group-hover:border-dd-mint/50 group-hover:bg-dd-emerald-dark/60">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-dd-muted">
                            {channel.label}
                          </p>
                          {channel.href ? (
                            <a
                              href={channel.href}
                              className="mt-0.5 block truncate text-base font-medium text-dd-light transition-colors hover:text-dd-mint sm:text-lg"
                            >
                              {channel.value}
                            </a>
                          ) : (
                            <p className="mt-0.5 text-base font-medium text-dd-light sm:text-lg">
                              {channel.value}
                            </p>
                          )}
                        </div>
                      </div>

                      {channel.copyable && (
                        <button
                          type="button"
                          onClick={() => handleCopy(channel.id, channel.value, channel.label)}
                          aria-label={`Copy ${channel.label}`}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-dd-muted transition-colors hover:border-dd-mint/50 hover:text-dd-mint"
                        >
                          {isCopied ? (
                            <Check className="h-4 w-4 text-dd-mint" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Social Profiles + Resume */}
            <div className="space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-dd-muted">
                  Online Profiles
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-white/10 bg-dd-surface/80 px-4 py-3.5 transition-all duration-300 hover:border-dd-mint/45 hover:bg-dd-emerald-dark/35"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-dd-light group-hover:text-dd-mint">
                          {social.name}
                        </p>
                        <p className="truncate font-mono text-[11px] text-dd-muted">
                          {social.handle}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-dd-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-dd-mint" />
                    </a>
                  ))}
                </div>
              </div>

              <a
                href={BRAND.resumePath}
                download={BRAND.resumeFilename}
                className="group flex items-center justify-between rounded-xl border border-dd-mint/20 bg-dd-emerald-dark/25 px-5 py-4 transition-colors hover:border-dd-mint/50 hover:bg-dd-emerald-dark/45"
              >
                <div className="flex items-center gap-3.5">
                  <Download className="h-4 w-4 text-dd-mint" />
                  <div>
                    <p className="text-sm font-semibold text-dd-light">Download Full Resume</p>
                    <p className="font-mono text-[11px] text-dd-muted">
                      David Akanang · PDF Document
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-dd-mint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Consultation Booking Scheduler */}
          <FadeReveal delay={0.14} className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-dd-mint/20 bg-dd-surface">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-dd-emerald-dark/45 px-5 py-4 sm:px-6">
                <div className="flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 text-dd-mint" />
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-dd-light">
                    Book a Discovery Call
                  </span>
                </div>
                <a
                  href={CONTACT_DETAILS.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-dd-mint transition-colors hover:text-dd-mint-soft"
                >
                  <span>Open in New Tab</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="relative h-[640px] w-full flex-1 bg-white">
                <iframe
                  src={CONTACT_DETAILS.calendlyEmbedUrl}
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title="Schedule a consultation call with David Akanang"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </FadeReveal>
        </div>
      </div>
    </section>
    </div>
  );
}
