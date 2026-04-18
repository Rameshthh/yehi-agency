# Yehi Agency

The official website for Yehi Agency — a boutique social media agency for North American brands.

Built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**. Deployed on **Vercel**.

---

## Running locally

You only need this if you want to preview changes on your computer before pushing. If you'd rather edit on GitHub and let Vercel auto-deploy, skip this section.

### Prerequisites

- [Node.js](https://nodejs.org) 18.17 or later
- npm (comes with Node)

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm run start
```

---

## Project structure

```
yehiagency/
├── app/
│   ├── layout.tsx      ← site-wide layout, fonts, metadata
│   ├── page.tsx        ← the homepage (edit this to reorder sections)
│   └── globals.css     ← global styles + grain texture
├── components/
│   ├── Nav.tsx
│   ├── Hero.tsx        ← headline + stats
│   ├── LogoBar.tsx     ← "Trusted by" marquee
│   ├── PainPoints.tsx
│   ├── Services.tsx    ← 6 services grid
│   ├── Work.tsx        ← 3 case study cards
│   ├── Process.tsx     ← 4-step process
│   ├── Testimonial.tsx
│   ├── About.tsx
│   ├── FAQ.tsx
│   ├── Contact.tsx     ← booking form + email
│   └── Footer.tsx
├── public/             ← put images here (logo.png, case study photos, etc.)
├── tailwind.config.ts  ← design tokens (colors, fonts)
└── package.json
```

---

## Editing content

**Headlines, subtitles, stats, testimonials** — each lives as a plain string inside the component files in `components/`. Open the file, change the text, save.

**Colors** — edit `tailwind.config.ts`. The main accent is `#d24d1f` (warm orange). Change that one hex code and it updates everywhere.

**Fonts** — edit `app/layout.tsx`. Currently Inter Tight (body) + Instrument Serif (display). Swap for any Google Font.

---

## Deploying

The site is set up to deploy on Vercel with zero config.

1. Push to GitHub.
2. On [vercel.com](https://vercel.com), click "Add New Project" and pick your GitHub repo.
3. Click Deploy. Done.
4. Add `yehiagency.com` under Settings → Domains.

See the deployment walkthrough that came with this project for step-by-step instructions.

---

## Wiring up the contact form

Right now the form on the Contact section shows a success alert. To make it actually send emails:

**Option 1 — Formspree (easiest, free tier):**
1. Sign up at [formspree.io](https://formspree.io) and create a form. You get a URL like `https://formspree.io/f/xyzabcde`.
2. In `components/Contact.tsx`, replace the `onSubmit` with:
   ```tsx
   action="https://formspree.io/f/xyzabcde"
   method="POST"
   ```
   (remove the `onSubmit` handler)
3. Add `name="..."` attributes to each input.

**Option 2 — Calendly link:**
Replace the form entirely with a Calendly embed or a button linking to `https://calendly.com/your-handle`.

---

## License

© Yehi Agency. All rights reserved.
