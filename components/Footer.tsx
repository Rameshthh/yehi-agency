"use client";

const LINKS = {
  Agency: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],
  Services: [
    { label: "Strategy", href: "#services" },
    { label: "Content production", href: "#services" },
    { label: "Publishing", href: "#services" },
    { label: "Community management", href: "#services" },
    { label: "Paid social", href: "#services" },
  ],
  Social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "TikTok", href: "https://tiktok.com" },
    { label: "X (Twitter)", href: "https://x.com" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-cream px-6 md:px-10 pt-20 pb-10 border-t border-ink-900/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12 mb-20">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-ink-900 flex items-center justify-center">
                <span className="font-display text-cream text-2xl leading-none -mt-0.5">
                  y
                </span>
              </div>
              <span className="text-xl font-medium text-ink-900 tracking-tight">
                yehi<span className="text-ink-400">.agency</span>
              </span>
            </div>
            <p className="text-ink-600 leading-relaxed max-w-sm mb-6">
              A boutique social media agency for North American brands serious
              about turning content into growth.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-ink-900 text-cream px-5 py-3 rounded-full text-sm font-medium hover:bg-ink-700 transition-colors"
            >
              Book a call <span>→</span>
            </a>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([heading, items]) => (
            <div key={heading} className="md:col-span-2 md:col-start-auto">
              <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-ink-400 mb-5">
                {heading}
              </h4>
              <ul className="space-y-3">
                {items.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-ink-700 hover:text-ink-900 transition-colors text-sm"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Massive wordmark */}
        <div className="border-t border-ink-900/10 pt-12 mb-10">
          <div className="text-[clamp(4rem,18vw,14rem)] font-display italic leading-[0.9] text-ink-900 tracking-tighter select-none">
            yehi.agency
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-ink-500 font-mono">
          <div>© {new Date().getFullYear()} Yehi Agency. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-ink-900 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-ink-900 transition-colors">
              Terms
            </a>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Taking new clients
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
