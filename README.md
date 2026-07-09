# PROVARD — Digital Agency Landing Page

Premium one-page marketing site for PROVARD (Strategize. Create. Connect.) built with:

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/postcss`)
- **Framer Motion** — reveals, hero parallax, FAQ accordion, chart draws
- **GSAP + ScrollTrigger** — counters, process timeline line
- **Lenis** — smooth scrolling (anchor links routed through Lenis)
- **Swiper** — projects + testimonials sliders
- **Lucide** — icons

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve production build
```

## Replacing the placeholder assets

| File | What to do |
|------|------------|
| `public/logo.svg` | A blue placeholder monogram ships by default. Drop your real logo in as `public/logo.png` and change the two `<Image src="/logo.svg" …>` references in `components/Navbar.tsx` and `components/Footer.tsx` to `/logo.png`. |
| `app/icon.svg` | Favicon — replace with your own `icon.png`/`favicon.ico` if preferred. |
| `public/og-image.png` | Referenced in Open Graph metadata (`app/layout.tsx`). Add a 1200×630 image. |
| Project visuals | Cards in `components/Projects.tsx` use gradient placeholders. Add screenshots to `public/images/` and swap the gradient `<div>` for `next/image`. |
| Footer QR | `components/Footer.tsx` renders a QR icon placeholder — replace with your real QR image. |

## Editing content

All copy lives in **`lib/data.ts`** — site info, nav, services, stats, clients,
results, projects, process steps, tech stack, testimonials, and FAQs. Edit that
one file to update the page; no component changes needed.

## Structure

```
app/          layout (fonts, SEO, JSON-LD), page, globals.css, sitemap, robots, favicon
components/   one file per section + ui/ primitives (Reveal, SectionHeading)
hooks/        useMousePosition
lib/          data.ts (all content), site constants
public/       logo + static assets
```

## SEO

- Metadata + Open Graph + Twitter cards in `app/layout.tsx`
- `ProfessionalService` JSON-LD schema injected in the root layout
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and `/robots.txt`
- Canonical URL via `alternates.canonical` (update `SITE.url` in `lib/data.ts` to the production domain)
