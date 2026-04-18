"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-10 bg-ink-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 md:gap-16 items-start">
        <div className="md:col-span-5">
          <p className="text-xs uppercase tracking-[0.2em] text-ink-400 font-mono mb-4">
            About us
          </p>
          <h2 className="text-4xl md:text-5xl tracking-tightest font-medium text-ink-900 leading-[1.05]">
            A boutique studio, not a{" "}
            <span className="font-display italic font-normal text-ink-500">
              content factory.
            </span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="md:col-span-6 md:col-start-7 space-y-6 text-lg text-ink-600 leading-relaxed"
        >
          <p>
            Yehi started from one frustration: watching good brands pour money
            into social and get nothing back. We saw the same pattern — generic
            posts, vanity metrics, no strategy underneath.
          </p>
          <p>
            So we built the agency we&apos;d want to hire. Small, senior team.
            No account-manager telephone game. Every brand we take on gets a
            dedicated strategist, not a junior with a Canva license.
          </p>
          <p>
            Today we run social for brands across the US and Canada — D2C,
            SaaS, hospitality, and founder-led — helping them turn attention
            into actual pipeline.
          </p>

          <div className="pt-6 grid grid-cols-3 gap-6 border-t border-ink-900/10">
            <div>
              <div className="text-3xl font-medium text-ink-900">2022</div>
              <div className="text-sm text-ink-500 mt-1">Founded</div>
            </div>
            <div>
              <div className="text-3xl font-medium text-ink-900">8</div>
              <div className="text-sm text-ink-500 mt-1">Team members</div>
            </div>
            <div>
              <div className="text-3xl font-medium text-ink-900">100%</div>
              <div className="text-sm text-ink-500 mt-1">Client retention</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
