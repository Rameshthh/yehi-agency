"use client";

import { motion } from "framer-motion";

export default function Testimonial() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs uppercase tracking-[0.2em] text-ink-400 font-mono mb-8">
            What clients say
          </p>
          <blockquote className="font-display text-3xl md:text-5xl leading-[1.2] text-ink-900 tracking-tight">
            <span className="text-accent">&ldquo;</span>We went from 4K to 19K
            Instagram followers in six months, and actual inbound leads from
            social for the first time. They run it like it&apos;s their own
            brand.<span className="text-accent">&rdquo;</span>
          </blockquote>
          <div className="mt-12 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-ink-200 flex items-center justify-center font-medium text-ink-700">
              SM
            </div>
            <div>
              <div className="font-medium text-ink-900">Sara Mehta</div>
              <div className="text-sm text-ink-500">
                Head of Marketing · Nordic Co. (Toronto)
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
