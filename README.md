# Software Engineer Portfolio

A premium, fast, fully responsive, ATS-friendly portfolio built with React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, and React Three Fiber.

Built from `Resume_Privacy_Safe_Template.md` as the single source of truth for content. **All content lives in one file: `src/data/content.ts`.**

## ⚠️ Before you deploy — fill these in

Your resume template has personal info stripped out, so several fields are placeholders. Search the codebase for `PLACEHOLDER` (they're also flagged visually in the UI with a small amber "fill this in" tag) and fill in:

- **`src/data/content.ts`**
  - `personal`: name, email, phone, location, resume file name
  - `socials`: real GitHub / LinkedIn URLs
  - `education`: institution names and years
  - `certifications`: issuer, date, verification link
  - `projects`: live demo & GitHub links for GroZaar and IsOpenNow; a full description for **TrainTrack360** (not in your resume — add what it does); a non-confidential description for **Carat Logic Inventory** (per your instruction, kept generic/enterprise-level with no proprietary details)
  - `testimonials`: at least one real quote
  - `faqs`: your role/location preferences and freelance availability
- **`public/`**
  - Add your real resume as `public/resume.pdf` (currently only a placeholder note file exists)
  - Add a profile photo as `public/avatar.jpg` and wire it into `Hero.tsx`
  - Add project screenshots to `public/projects/` (see `public/projects/README.txt` for exact filenames) and wire them into `ProjectCard.tsx` / `ProjectModal.tsx`
  - Add a 1200×630 Open Graph share image as `public/og-image.png`
  - Replace `PLACEHOLDER-your-domain.com` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` with your real domain

Nothing was invented beyond what's in your resume — projects and details not present there are explicitly marked as placeholders rather than fabricated.

## Tech stack

- React 19 + TypeScript + Vite
- Tailwind CSS (custom design tokens — see `tailwind.config.js`)
- Framer Motion (animations, page transitions)
- React Three Fiber / Three.js (hero particle background — lazy-loaded so it never blocks first paint)
- React Router v7 (routing, code-split per page)
- Lucide React (icons)

## Design system

The visual identity treats the site like a backend engineer's own API: section eyebrows read like endpoints (`GET /projects`), status badges read like HTTP responses (`200 OK`), and the hero includes a small "status panel." Color palette is a dark navy base (`#0A0E17`) with an amber accent (`#F2B84B`) and a mint accent (`#5EE6C2`), paired with Space Grotesk (display), Inter (body), and JetBrains Mono (labels/code). Full light mode is included (`html.light`).

## Getting started

```bash
npm install
npm run dev       # start dev server
npm run build     # type-check + production build
npm run preview   # preview the production build locally
npm run lint       # oxlint
```

## Project structure

```
src/
  data/content.ts        # single source of truth for all resume-derived content
  types/                  # shared TypeScript interfaces
  hooks/                  # useTheme, useTypewriter, useScrollProgress, useDocumentHead
  components/
    layout/               # Navbar, Footer, ScrollProgressBar, ScrollToTop,
                          # CustomCursor, LoadingScreen, CommandPalette, EasterEgg
    ui/                   # Button, Badge, SectionHeading, Skeleton, BrandIcons, PlaceholderFlag
    sections/             # Hero, About, Skills, Experience, Projects (+ card/modal),
                          # Certifications, Testimonials, FAQ, Blog, Contact, counters
  pages/                  # one route per page, each lazy-loaded
  App.tsx                 # routing, global chrome, Ctrl+K shortcut
public/
  robots.txt, sitemap.xml, favicon.svg, projects/, resume.pdf (add your own)
```

## Features implemented

- Dark/light mode with system-preference detection and persistence
- Typewriter hero headline, animated section reveals, page transitions (all respect `prefers-reduced-motion`)
- Lazy-loaded routes (React Router + `React.lazy`) and a separately lazy-loaded Three.js particle field, so the initial JS payload stays small
- Skeleton loading state for lazy route boundaries, plus a boot-sequence loading screen
- Command palette (`Ctrl/Cmd+K`) for fast navigation
- Custom cursor (auto-disabled on touch devices and for reduced-motion users)
- Scroll progress bar and scroll-to-top button
- Project search + tech-stack filtering, case-study modal with image carousel placeholder and stats
- Contact form with client-side validation and success/error toasts (submit handler is a placeholder — wire it to a real backend or a service like Formspree/EmailJS)
- Konami-code easter egg
- SEO: per-page `<title>`/meta description via `useDocumentHead`, Open Graph tags, `robots.txt`, `sitemap.xml`
- Accessible: semantic headings, visible focus states, `aria-label`s on icon-only buttons, reduced-motion support throughout

## Deployment

Any static host works since this is a Vite SPA. Two common options:

**Vercel / Netlify**
1. Push this repo to GitHub.
2. Import the repo in Vercel or Netlify.
3. Build command: `npm run build`, output directory: `dist`.
4. Because this is a client-side-routed SPA, add a rewrite rule so all routes serve `index.html`:
   - Vercel: add a `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
   - Netlify: add a `public/_redirects` file containing `/* /index.html 200`

**GitHub Pages**
1. `npm run build`
2. Deploy the `dist/` folder (e.g. via the `gh-pages` package or a GitHub Actions workflow).
3. Set `base` in `vite.config.ts` to your repo name if not deploying to a custom domain or root.

After deploying, update the canonical URL, OG URL, `robots.txt`, and `sitemap.xml` to your real domain.
