"use client";

import { motion } from "framer-motion";

const SERVICES = [
  {
    title: "Strategy",
    body: "Audience research, content pillars, platform mix, and KPIs tied to business outcomes — not vanity.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
        <circle
          cx="16"
          cy="16"
          r="12"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="16" cy="16" r="4" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Content production",
    body: "Reels, carousels, stories, short-form video. Scripted, shot, edited, on brand — at scale.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
        <rect
          x="5"
          y="8"
          width="22"
          height="16"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M13 14l6 2-6 2v-4z" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Publishing",
    body: "Scheduled, approved, and cross-posted across every channel you care about, every week.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
        <rect
          x="5"
          y="7"
          width="22"
          height="20"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M5 13h22M11 5v4M21 5v4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="16" cy="19" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Community",
    body: "Comments, DMs, mentions — answered in your voice, fast. We turn lurkers into customers.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
        <path
          d="M5 12a6 6 0 016-6h10a6 6 0 016 6v4a6 6 0 01-6 6h-8l-5 4v-4a6 6 0 01-3-6z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Paid social",
    body: "Meta, TikTok, and LinkedIn ads built to convert — not just collect impressions. Creative + media buying.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
        <path
          d="M6 22V14M12 22v-12M18 22v-8M24 22V8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Reporting",
    body: "Monthly dashboards tied to revenue signals — reach, saves, CAC, conversions, lead quality.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
        <rect
          x="5"
          y="5"
          width="22"
          height="22"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M10 20l4-5 4 3 5-8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 md:py-32 px-6 md:px-10 bg-ink-900 text-cream relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16 md:mb-20 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-ink-400 font-mono mb-4">
            What we do
          </p>
          <h2 className="text-4xl md:text-6xl tracking-tightest font-medium leading-[1.02]">
            End-to-end social,{" "}
            <span className="font-display italic font-normal text-ink-300">
              handled.
            </span>
          </h2>
          <p className="mt-6 text-lg text-ink-300 leading-relaxed max-w-xl">
            One team. One invoice. Everything from the first audit to the
            monthly review deck.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink-700 border border-ink-700 rounded-2xl overflow-hidden">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="bg-ink-900 p-8 md:p-10 group hover:bg-ink-800 transition-colors"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="w-12 h-12 rounded-full bg-ink-800 group-hover:bg-accent group-hover:text-cream flex items-center justify-center text-cream transition-colors">
                  {s.icon}
                </div>
                <span className="text-xs font-mono text-ink-500">
                  0{i + 1}
                </span>
              </div>
              <h3 className="text-2xl font-medium tracking-tight mb-3">
                {s.title}
              </h3>
              <p className="text-ink-300 leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* subtle decorative blob */}
      <div
        aria-hidden
        className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-accent/10 blur-3xl pointer-events-none"
      />
    </section>
  );
}
