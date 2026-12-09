"use client";

import { useState } from "react";
import { Download, FileText, Check, Loader2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { BRAND } from "@/lib/portfolio-data";

interface ResumeDownloadProps {
  variant?: "button" | "card";
  className?: string;
}

export default function ResumeDownload({
  variant = "button",
  className = "",
}: ResumeDownloadProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);

    try {
      const link = document.createElement("a");
      link.href = BRAND.resumePath;
      link.download = BRAND.resumeFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      await new Promise((resolve) => setTimeout(resolve, 600));
      setIsDownloaded(true);
      toast.success("Resume download started");
      setTimeout(() => setIsDownloaded(false), 2600);
    } catch {
      toast.error("Failed to download resume. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  if (variant === "card") {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-dd-mint/20 bg-dd-emerald-dark p-7 text-dd-light ${className}`}
      >
        <div className="relative z-10">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-dd-mint/25 bg-dd-black/40 text-dd-mint">
            <FileText className="h-6 w-6" />
          </div>

          <h3 className="text-xl font-semibold tracking-tight">Download My Resume</h3>
          <p className="mt-2 text-sm leading-relaxed text-dd-light/75">
            Get a structured overview of my engineering experience, stack, and production systems.
          </p>

          <button
            type="button"
            onClick={handleDownload}
            disabled={isDownloading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-dd-mint px-6 py-3 text-sm font-semibold text-dd-black transition-colors hover:bg-dd-mint-soft disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isDownloading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Downloading...</span>
              </>
            ) : isDownloaded ? (
              <>
                <Check className="h-4 w-4" />
                <span>Downloaded</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={isDownloading}
      className={`inline-flex items-center gap-2 rounded-full bg-dd-mint px-6 py-3 text-sm font-semibold text-dd-black transition-colors hover:bg-dd-mint-soft disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {isDownloading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Downloading...</span>
        </>
      ) : isDownloaded ? (
        <>
          <Check className="h-4 w-4" />
          <span>Downloaded</span>
        </>
      ) : (
        <>
          <Download className="h-4 w-4" />
          <span>Download Resume</span>
        </>
      )}
    </button>
  );
}

export function ResumePreviewModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-full border border-dd-mint/35 px-6 py-3 text-sm font-semibold text-dd-mint transition-colors hover:bg-dd-mint hover:text-dd-black"
      >
        <FileText className="h-4 w-4" />
        <span>Preview Resume</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-dd-black/80 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              role="dialog"
              aria-label="Resume Preview"
              className="fixed inset-4 z-50 flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-dd-surface text-dd-light md:inset-10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <h3 className="text-lg font-semibold tracking-tight">Resume Preview</h3>
                <div className="flex items-center gap-3">
                  <ResumeDownload variant="button" />
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close resume preview"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-dd-muted transition-colors hover:text-dd-light"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto bg-dd-black p-4 sm:p-6">
                <iframe
                  src={BRAND.resumePath}
                  className="h-full min-h-[70vh] w-full rounded-xl border border-white/10"
                  title="David Akanang Resume Preview"
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
