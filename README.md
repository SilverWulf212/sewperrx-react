# Sewper Rx — Next.js + shadcn/ui

A statically generated marketing site for **Sewper Rx**, a patented (US #6884351) polymicrobial bio-augmentation product manufactured by Reliant Water Technologies in New Orleans and distributed across South Louisiana and Southeast Texas by Environmental Associates of Louisiana.

This is a migration target for the existing Wix site at `silvrrwulf.wixsite.com/sewper`. The goals: get indexed by Google, render in <1s on cellular, give plant operators a real ROI calculator and a comparison table, and stop hiding the product behind the corporate name.

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, RSC) |
| Styling | Tailwind CSS v4 |
| UI primitives | shadcn/ui (radix-nova preset) |
| Type system | TypeScript strict |
| Fonts | Fraunces (display) + IBM Plex Sans (body) + JetBrains Mono (data) — all via `next/font/google` |
| Analytics | Plausible (script in root layout, gated on `site.plausibleDomain`) |
| Hosting target | Vercel |
| Forms | `mailto:matt@sewperrx.com` (zero backend by design) |

## Design system — "Abyssal Field Notes"

Dark editorial. Deep ocean meets Louisiana field handbook.

| Token | Hex | CSS var |
|---|---|---|
| Abyss (base) | `#0a1628` | `--color-abyss` |
| Abyss deep | `#060d18` | `--color-abyss-deep` |
| Silt | `#1e2a3a` | `--color-silt` |
| Bioluminescent cyan | `#5ee7df` | `--color-bio` |
| Bone (warm white) | `#f5f1e8` | `--color-bone` |
| Bone dim | `#d8d2c2` | `--color-bone-dim` |
| Rust (urgency) | `#c2410c` | `--color-rust` |

Custom utility classes in `app/globals.css`:

- `.eyebrow` — mono small caps cyan label
- `.pull-number` — Fraunces serif giant numerals
- `.bio-glow` / `.bio-glow-strong` — text-shadow halo
- `.wet-glass` — backdrop-blur translucent card with bio border on hover
- `.grain` — film grain SVG overlay
- `.drift`, `.wave-flow` — gentle animations, all respecting `prefers-reduced-motion`

## Project structure

```
sewperrx-react/
├── app/
│   ├── layout.tsx                  # root metadata, JSON-LD, fonts, Plausible
│   ├── page.tsx                    # home (hero + trust + how-it-works + stats + services + case + FAQ + CTA)
│   ├── about/page.tsx
│   ├── products/page.tsx           # product index
│   ├── products/[slug]/page.tsx    # 5 products incl. flagship Sewper Rx (with ROI calc + comparison)
│   ├── services/page.tsx
│   ├── services/[slug]/page.tsx    # 6 services
│   ├── case-studies/page.tsx
│   ├── case-studies/[slug]/page.tsx # Meridian (full) + Lockport (stub)
│   ├── service-area/page.tsx
│   ├── service-area/[parish]/page.tsx # 12 LA parishes + 3 SE TX counties
│   ├── contact/page.tsx
│   ├── sitemap.ts                  # auto-enumerates all routes
│   ├── robots.ts
│   └── opengraph-image.tsx         # next/og generated OG card
├── components/
│   ├── ui/                         # shadcn primitives (do not hand-edit)
│   ├── sections/
│   │   ├── hero-fluid-water.tsx
│   │   ├── hero-fluid-layer.tsx    # deferred WebGL canvas + cursor-tracking aurora
│   │   ├── trust-strip.tsx         # certification badges placeholder
│   │   ├── how-it-works.tsx        # 4-step process
│   │   ├── stats-row.tsx           # scroll-triggered animated counters
│   │   ├── service-grid.tsx        # tilt cards
│   │   ├── comparison-table.tsx
│   │   ├── roi-calculator.tsx      # interactive savings calculator
│   │   ├── case-study-sidebar.tsx
│   │   ├── faq-accordion.tsx
│   │   └── cta-water.tsx
│   ├── water/
│   │   ├── ripple-button.tsx       # canvas ripple on click
│   │   ├── wave-divider.tsx        # animated SVG wave
│   │   ├── droplet-bullet.tsx
│   │   ├── grain-overlay.tsx
│   │   ├── animated-counter.tsx    # IntersectionObserver + RAF
│   │   ├── scroll-progress.tsx     # 2px fixed progress bar
│   │   └── tilt-card.tsx           # 3D mouse-tilt wrapper
│   ├── seo/json-ld.tsx
│   └── layout/
│       ├── site-header.tsx         # sticky scroll-aware nav + mobile sheet
│       └── site-footer.tsx
├── content/                        # all editable copy lives here
│   ├── site.ts
│   ├── products.ts
│   ├── services.ts
│   ├── case-studies.ts
│   ├── parishes.ts
│   ├── faqs.ts
│   └── comparisons.ts
├── lib/
│   ├── seo.ts                      # buildMetadata helper
│   ├── schema.ts                   # JSON-LD builders
│   └── utils.ts
└── public/
    ├── images/                     # SVG placeholders for v1 (replace with real photos)
    ├── logos/                      # client/regulator logos (TODO)
    └── specs/                      # PDF spec sheets (TODO)
```

## Local development

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # ~80s, generates 40 static pages
pnpm next start   # serves the built output
pnpm lint         # ESLint
```

## SEO

- Per-route `generateMetadata` with templated titles and canonical URLs
- `sitemap.ts` enumerates every route
- JSON-LD: `Organization`, `LocalBusiness`, `WebSite`, `Product`, `Service`, `Article`, `BreadcrumbList`, `FAQPage`
- Per-parish `LocalBusiness` schema with scoped `areaServed`
- `next/og` Open Graph image generation
- Plausible-ready (configured via `site.plausibleDomain`)

## Content layer

All copy lives in `content/*.ts` as typed objects keyed by slug. Non-developers can edit copy without touching components. Image paths point at `/public/images/<slug>.svg` for v1; swap files in place to add real photos.

## Open TODOs (search the codebase for `TODO`)

1. **Photos** — replace SVG placeholders in `/public/images/` with real photos. Set `next.config.ts` `dangerouslyAllowSVG: false` after.
2. **Logo** — drop `/public/logo.svg`
3. **Client + regulator logos** — drop into `/public/logos/`
4. **PDF spec sheets** — drop into `/public/specs/<product-slug>.pdf`
5. **Service detail copy** — `desludge`, `cafo`, `grease-trap`, `hydrocarbon`, `bio-logs` are marked `status: "overview"` and need Matt's input
6. **Lockport case study** — stub in `content/case-studies.ts`
7. **Meridian results** — final sludge reduction numbers from the 2005 deployment

## Deploy to Vercel

```bash
gh repo create sewperrx-react --public
git push -u origin main
# then connect the repo at vercel.com/new
```

Set `metadataBase` to the production domain. Verify the domain in Google Search Console and submit `https://sewperrx.com/sitemap.xml`.

## License

Copyright Environmental Associates of Louisiana / Reliant Water Technologies. All rights reserved.
