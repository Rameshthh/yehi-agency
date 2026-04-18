"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "How much do you charge?",
    a: "Monthly retainers start at $3,500 USD for a single-channel engagement and scale based on scope. We'll scope a custom proposal after our first call — no surprise invoices, ever.",
  },
  {
    q: "Do you work with small businesses or only enterprise?",
    a: "We work with both. Most clients are brands between $1M–$50M in revenue, but we'll take on earlier-stage companies when the fit and founder energy are right.",
  },
  {
    q: "Which platforms do you manage?",
    a: "Instagram, TikTok, LinkedIn, YouTube Shorts, Facebook, X, and Pinterest. We'll recommend the mix that actually fits your audience — not every platform at once.",
  },
  {
    q: "How long until we see results?",
    a: "You'll see content quality and consistency change in week one. Meaningful audience and engagement shifts typically take 60–90 days. Revenue attribution follows from there.",
  },
  {
    q: "Do we own the content you create?",
    a: "Yes. Every asset we produce — videos, graphics, captions, strategy docs — is yours. We don't license content back to you.",
  },
  {
    q: "Are you based in the US or Canada?",
    a: "We operate in North American business hours and work with brands across the US and Canada. We can meet in person in major cities on request.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-ink-400 font-mono mb-4">
            FAQ
          </p>
          <h2 className="text-4xl md:text-6xl tracking-tightest font-medium text-ink-900 leading-[1.02]">
            The{" "}
            <span className="font-display italic font-normal">questions</span>{" "}
            we hear most.
          </h2>
        </div>

        <div className="space-y-2">
          {FAQS.map((f, i) => (
            <div
              key={i}
              className="border-t border-ink-900/10 last:border-b last:border-ink-900/10"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full py-6 flex items-center justify-between gap-6 text-left group"
              >
                <span className="text-lg md:text-xl font-medium text-ink-900 tracking-tight">
                  {f.q}
                </span>
                <span
                  className={`shrink-0 w-10 h-10 rounded-full border border-ink-900/15 flex items-center justify-center transition-all ${
                    open === i
                      ? "rotate-45 bg-ink-900 text-cream border-ink-900"
                      : "group-hover:border-ink-900/40"
                  }`}
                >
                  <Plus size={16} />
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 pr-14 text-ink-600 leading-relaxed">
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
