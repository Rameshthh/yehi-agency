"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 px-6 md:px-10 bg-ink-900 text-cream relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-start">
          {/* Left: pitch */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-ink-400 font-mono mb-6">
              Let&apos;s talk
            </p>
            <h2 className="text-5xl md:text-7xl tracking-tightest font-medium leading-[0.98] mb-8">
              See if we&apos;re a{" "}
              <span className="font-display italic font-normal text-ink-300">
                fit.
              </span>
            </h2>
            <p className="text-lg md:text-xl text-ink-300 leading-relaxed max-w-xl mb-10">
              A 30-minute call. No slides, no hard sell. You walk away with a
              free social audit — whether or not we end up working together.
            </p>

            <div className="space-y-3 text-ink-300 mb-12">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-ink-400" />
                <span className="text-sm">
                  Free audit of your current social presence
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-ink-400" />
                <span className="text-sm">
                  3 quick-win recommendations you can use tomorrow
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-ink-400" />
                <span className="text-sm">
                  Honest answer on whether we&apos;re the right partner for you
                </span>
              </div>
            </div>

            <div className="pt-8 border-t border-ink-700">
              <p className="text-xs font-mono uppercase tracking-widest text-ink-500 mb-3">
                Prefer email?
              </p>
              <a
                href="mailto:hello@yehiagency.com"
                className="text-xl md:text-2xl font-display italic hover:text-accent transition-colors"
              >
                hello@yehiagency.com
              </a>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            onSubmit={(e) => {
              e.preventDefault();
              alert(
                "Thanks! In a live deployment this will send to your inbox or Calendly. Wire this up to Formspree, Resend, or your CRM.",
              );
            }}
            className="md:col-span-5 bg-cream text-ink-900 rounded-2xl p-8 md:p-10"
          >
            <h3 className="text-2xl font-medium tracking-tight mb-2">
              Book your call
            </h3>
            <p className="text-sm text-ink-500 mb-8">
              We&apos;ll get back within one business day.
            </p>

            <div className="space-y-5">
              <div>
                <label className="text-xs font-mono uppercase tracking-widest text-ink-500 block mb-2">
                  Your name
                </label>
                <input
                  required
                  type="text"
                  className="w-full bg-transparent border-b border-ink-900/20 py-2 text-base focus:border-ink-900 focus:outline-none transition-colors"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label className="text-xs font-mono uppercase tracking-widest text-ink-500 block mb-2">
                  Work email
                </label>
                <input
                  required
                  type="email"
                  className="w-full bg-transparent border-b border-ink-900/20 py-2 text-base focus:border-ink-900 focus:outline-none transition-colors"
                  placeholder="jane@company.com"
                />
              </div>
              <div>
                <label className="text-xs font-mono uppercase tracking-widest text-ink-500 block mb-2">
                  Company
                </label>
                <input
                  type="text"
                  className="w-full bg-transparent border-b border-ink-900/20 py-2 text-base focus:border-ink-900 focus:outline-none transition-colors"
                  placeholder="Acme Inc."
                />
              </div>
              <div>
                <label className="text-xs font-mono uppercase tracking-widest text-ink-500 block mb-2">
                  What do you need help with?
                </label>
                <textarea
                  rows={3}
                  className="w-full bg-transparent border-b border-ink-900/20 py-2 text-base focus:border-ink-900 focus:outline-none transition-colors resize-none"
                  placeholder="A couple of sentences is fine..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-ink-900 text-cream py-4 rounded-full text-sm font-medium hover:bg-ink-700 transition-colors mt-4 inline-flex items-center justify-center gap-2 group"
              >
                Book my free call
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>

              <p className="text-xs text-ink-400 text-center">
                We respect your inbox. No spam, ever.
              </p>
            </div>
          </motion.form>
        </div>
      </div>

      <div
        aria-hidden
        className="absolute top-1/2 -right-60 w-[600px] h-[600px] rounded-full bg-accent/10 blur-3xl pointer-events-none"
      />
    </section>
  );
}
