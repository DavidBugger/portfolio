"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Sparkles, User } from "lucide-react";
import { CONTACT_DETAILS } from "@/lib/portfolio-data";
import { STUDIO_EASE } from "@/lib/motion";

type Message = {
  id: string;
  sender: "bot" | "user";
  text: ReactNode;
};

const QA_DATA = [
  {
    id: "who-is-david",
    question: "Who is David?",
    answer:
      "David Akanang (DevDave Solutions) is a software engineer and digital product builder based in Abuja, Nigeria with 5+ years of experience shipping scalable web platforms, mobile apps, backend APIs, and AI systems.",
  },
  {
    id: "core-skills",
    question: "What is your core stack?",
    answer:
      "Frontend: React, Next.js, TypeScript, Tailwind CSS. Backend: Python (Django, FastAPI, Flask), PHP/Laravel, PostgreSQL, Redis. Mobile: Flutter & Dart. Plus Docker, AWS, CI/CD, and applied AI integrations.",
  },
  {
    id: "services",
    question: "What services do you offer?",
    answer:
      "Web Application Development, Mobile Application Development, Backend Engineering & API Development, Cloud Infrastructure & DevOps, and Technical Consulting.",
  },
  {
    id: "contact",
    question: "How can we start a project?",
    answer: (
      <>
        Email{" "}
        <a
          href={`mailto:${CONTACT_DETAILS.email}`}
          className="font-semibold text-dd-mint underline underline-offset-2"
        >
          {CONTACT_DETAILS.email}
        </a>
        , call {CONTACT_DETAILS.phoneDisplay}, or{" "}
        <a
          href={CONTACT_DETAILS.calendlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-dd-mint underline underline-offset-2"
        >
          book a consultation call
        </a>
        .
      </>
    ),
  },
];

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hello — I'm the DevDave Solutions assistant. Choose a topic below to learn about David's work and availability.",
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const replyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const messageCounterRef = useRef(0);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current) {
        clearTimeout(replyTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleQuestionClick = (qa: (typeof QA_DATA)[number]) => {
    messageCounterRef.current += 1;
    const userMsgId = `user-${messageCounterRef.current}`;
    const userMsg: Message = {
      id: userMsgId,
      sender: "user",
      text: qa.question,
    };
    setMessages((prev) => [...prev, userMsg]);

    if (replyTimeoutRef.current) {
      clearTimeout(replyTimeoutRef.current);
    }

    replyTimeoutRef.current = setTimeout(() => {
      messageCounterRef.current += 1;
      const botMsg: Message = {
        id: `bot-${messageCounterRef.current}`,
        sender: "bot",
        text: qa.answer,
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 450);
  };

  return (
    <div className="fixed right-5 bottom-20 z-50 flex flex-col items-end sm:right-6 sm:bottom-22">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: STUDIO_EASE }}
            role="dialog"
            aria-label="DevDave Solutions assistant"
            className="mb-3 flex w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-dd-mint/25 bg-dd-surface text-dd-light shadow-[0_24px_70px_rgba(0,0,0,0.6)]"
            style={{ height: "470px", maxHeight: "74vh" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-dd-emerald-dark/80 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-dd-mint/35 bg-dd-black/50 text-dd-mint">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold tracking-tight text-dd-light">
                    DevDave Assistant
                  </h3>
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-dd-mint-soft">
                    <span className="h-1.5 w-1.5 rounded-full bg-dd-mint" aria-hidden="true" />
                    Online
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full p-1.5 text-dd-light/70 transition-colors hover:bg-white/10 hover:text-dd-light"
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 space-y-3.5 overflow-y-auto bg-dd-black/60 p-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: STUDIO_EASE }}
                  className={`flex gap-2 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.sender === "bot" && (
                    <span className="mt-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-dd-mint/25 bg-dd-emerald-dark/60 text-dd-mint">
                      <Sparkles className="h-3 w-3" />
                    </span>
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      msg.sender === "user"
                        ? "rounded-br-sm bg-dd-mint font-medium text-dd-black"
                        : "rounded-bl-sm border border-white/10 bg-dd-surface text-dd-light/90"
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.sender === "user" && (
                    <span className="mt-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-dd-muted">
                      <User className="h-3 w-3" />
                    </span>
                  )}
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="border-t border-white/10 bg-dd-surface p-3.5">
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-dd-muted">
                Quick questions
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QA_DATA.map((qa) => (
                  <button
                    key={qa.id}
                    type="button"
                    onClick={() => handleQuestionClick(qa)}
                    className="rounded-full border border-dd-mint/25 bg-dd-emerald-dark/35 px-3 py-1.5 text-left text-xs text-dd-mint-soft transition-colors hover:border-dd-mint hover:bg-dd-mint hover:text-dd-black"
                  >
                    {qa.question}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Restyled Floating Trigger */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative flex h-12 w-12 items-center justify-center rounded-full border border-dd-mint/40 bg-dd-emerald-dark text-dd-mint shadow-[0_12px_36px_rgba(6,61,48,0.65)] transition-colors hover:bg-dd-mint hover:text-dd-black"
        aria-label={isOpen ? "Close DevDave assistant" : "Open DevDave assistant"}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -60, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 60, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <X className="h-5 w-5" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: -60, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 60, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <MessageCircle className="h-5 w-5" />
            </motion.span>
          )}
        </AnimatePresence>

        {!isOpen && (
          <span
            className="absolute top-0 right-0 flex h-2.5 w-2.5 rounded-full bg-dd-mint ring-2 ring-dd-black"
            aria-hidden="true"
          />
        )}
      </motion.button>
    </div>
  );
}
