"use client";

import { motion } from "framer-motion";

const PAINS = [
  {
    title: "Flat engagement.",
    body: "You're posting consistently, but the growth curve still looks like a flatline.",
  },
  {
    title: "No time to post.",
    body: "You're running the business and writing captions at midnight. Something has to give.",
  },
  {
    title: "Zero clear ROI.",
    body: "Likes feel nice but you can't trace a dollar of revenue back to them.",
  },
  {
    title: "Can't keep up.",
    body: "Every week: new format, new trend, new algorithm. You're always a step behind.",
  },
];

export default function PainPoints() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 mb-16">
          <div className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-ink-400 font-mono mb-4">
              The problem
            </p>
            <h2 className="text-4xl md:text-5xl tracking-tightest font-medium text-ink-900 leading-[1.05]">
              Posting more hasn&apos;t made you{" "}
              <span className="font-display italic font-normal">grow more.</span>
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 flex items-end">
            <p className="text-lg text-ink-600 leading-relaxed">
              Most brands don&apos;t have a content problem. They have a
              strategy problem dressed up as a content problem. Sound familiar?
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ink-900/10 border border-ink-900/10 rounded-2xl overflow-hidden">
          {PAINS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-cream p-8 md:p-10 group hover:bg-ink-50/60 transition-colors"
            >
              <div className="flex items-start gap-5">
                <span className="shrink-0 text-xs font-mono text-ink-400 mt-1">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-xl md:text-2xl font-medium text-ink-900 tracking-tight mb-2">
                    {p.title}
                  </h3>
                  <p className="text-ink-600 leading-relaxed">{p.body}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
