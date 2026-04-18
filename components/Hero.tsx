"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 md:pt-40 pb-20 md:pb-28 px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-xs uppercase tracking-[0.2em] text-ink-500 font-mono">
            Social media agency — for US &amp; Canadian brands
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-[clamp(2.5rem,7vw,6rem)] leading-[0.98] tracking-tightest text-ink-900 font-medium max-w-5xl"
        >
          Social that doesn&apos;t just <br className="hidden md:block" />
          post.{" "}
          <span className="font-display italic font-normal text-ink-600">
            It performs.
          </span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-8 md:mt-10 max-w-xl text-lg md:text-xl text-ink-600 leading-relaxed"
        >
          We turn social into a real growth channel — with strategy, content,
          and community that moves the metrics that matter to your business.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 bg-ink-900 text-cream px-6 py-3.5 rounded-full text-sm font-medium hover:bg-ink-700 transition-all"
          >
            Book your free strategy call
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-2 text-ink-900 px-6 py-3.5 rounded-full text-sm font-medium border border-ink-900/15 hover:border-ink-900/40 hover:bg-ink-900/5 transition-all"
          >
            See our work
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-24 md:mt-32 grid grid-cols-2 md:grid-cols-4 gap-px bg-ink-900/10 border border-ink-900/10 rounded-2xl overflow-hidden"
        >
          {[
            { value: "40+", label: "Brands served" },
            { value: "12M+", label: "Impressions generated" },
            { value: "3.8×", label: "Avg engagement lift" },
            { value: "US·CA", label: "Clients we focus on" },
          ].map((s) => (
            <div key={s.label} className="bg-cream p-6 md:p-8">
              <div className="text-3xl md:text-4xl font-medium tracking-tight text-ink-900">
                {s.value}
              </div>
              <div className="text-sm text-ink-500 mt-2">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Decorative element */}
      <div
        aria-hidden
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-accent/5 blur-3xl pointer-events-none"
      />
    </section>
  );
}
