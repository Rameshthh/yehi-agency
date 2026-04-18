"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    tag: "Week 1",
    title: "Discover",
    body: "Brand audit, competitor teardown, audience research. We agree on KPIs before any content goes out.",
  },
  {
    tag: "Weeks 2–3",
    title: "Build",
    body: "A 90-day strategy, content pillars, and your first month of content — fully produced and approved.",
  },
  {
    tag: "Ongoing",
    title: "Execute",
    body: "We ship, schedule, and engage across every channel. You approve weekly in a shared dashboard.",
  },
  {
    tag: "Monthly",
    title: "Optimize",
    body: "Review what worked, kill what didn't, double down on the winners. No more guessing.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-32 px-6 md:px-10 bg-ink-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-20 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-ink-400 font-mono mb-4">
            How we work
          </p>
          <h2 className="text-4xl md:text-6xl tracking-tightest font-medium text-ink-900 leading-[1.02]">
            A repeatable system.{" "}
            <span className="font-display italic font-normal text-ink-500">
              Not vibes.
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8 md:gap-0">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative md:pr-8 md:border-r md:border-ink-900/10 md:last:border-r-0 md:px-8 md:first:pl-0"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl font-display italic text-ink-300">
                  0{i + 1}
                </span>
                <span className="text-xs font-mono text-ink-400 uppercase tracking-widest">
                  {s.tag}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl tracking-tight text-ink-900 font-medium mb-3">
                {s.title}
              </h3>
              <p className="text-ink-600 leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
