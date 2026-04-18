"use client";

import { motion } from "framer-motion";

const CASES = [
  {
    client: "Nordic Co.",
    tag: "D2C · Toronto",
    result: "4.7× follower growth in 6 months",
    headline:
      "Turned a flat Instagram into a real lead channel for a home-goods brand.",
    tint: "bg-ink-100",
  },
  {
    client: "Altair Health",
    tag: "B2B SaaS · New York",
    result: "+312% qualified inbound",
    headline:
      "LinkedIn rebuild that put founder-led content in front of buyers.",
    tint: "bg-ink-200",
  },
  {
    client: "Maple+ Coffee",
    tag: "F&B · Vancouver",
    result: "2.1M organic views",
    headline:
      "Short-form video system that made a local roaster go national.",
    tint: "bg-ink-100",
  },
];

export default function Work() {
  return (
    <section id="work" className="py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16 gap-8 flex-wrap">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-ink-400 font-mono mb-4">
              Selected work
            </p>
            <h2 className="text-4xl md:text-6xl tracking-tightest font-medium text-ink-900 leading-[1.02]">
              Real clients.{" "}
              <span className="font-display italic font-normal text-ink-500">
                Real numbers.
              </span>
            </h2>
          </div>
          <a
            href="#contact"
            className="text-sm text-ink-600 hover:text-ink-900 inline-flex items-center gap-1"
          >
            All case studies <span>→</span>
          </a>
        </div>

        <div className="space-y-6">
          {CASES.map((c, i) => (
            <motion.a
              href="#contact"
              key={c.client}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group grid md:grid-cols-12 gap-6 md:gap-10 items-center border-t border-ink-900/10 py-10 md:py-12 hover:bg-ink-50/50 transition-colors -mx-6 px-6 md:-mx-10 md:px-10"
            >
              {/* Visual placeholder */}
              <div
                className={`md:col-span-4 aspect-[4/3] rounded-xl ${c.tint} flex items-center justify-center relative overflow-hidden`}
              >
                <span className="font-display text-5xl text-ink-900/40 italic">
                  {c.client.split(" ")[0]}
                </span>
                <div className="absolute top-3 left-3 text-xs font-mono bg-cream/80 backdrop-blur px-2 py-1 rounded-full text-ink-700">
                  0{i + 1}
                </div>
              </div>

              {/* Text */}
              <div className="md:col-span-6">
                <div className="flex items-center gap-3 mb-3 text-xs font-mono text-ink-500">
                  <span>{c.client}</span>
                  <span className="text-ink-300">·</span>
                  <span>{c.tag}</span>
                </div>
                <h3 className="text-2xl md:text-3xl tracking-tight text-ink-900 leading-tight mb-4 max-w-lg">
                  {c.headline}
                </h3>
                <p className="font-display italic text-xl md:text-2xl text-accent">
                  {c.result}
                </p>
              </div>

              <div className="md:col-span-2 flex md:justify-end">
                <div className="w-12 h-12 rounded-full border border-ink-900/15 flex items-center justify-center group-hover:bg-ink-900 group-hover:text-cream group-hover:border-ink-900 transition-all">
                  <span>→</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
