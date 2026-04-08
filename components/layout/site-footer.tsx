import * as React from "react"
import Link from "next/link"
import { WaveDivider } from "@/components/water/wave-divider"
import { site } from "@/content/site"

type FooterColumn = {
  title: string
  links: { href: string; label: string }[]
}

const COLUMNS: FooterColumn[] = [
  {
    title: "Products",
    links: [
      { href: "/products/sewper-rx", label: "Sewper Rx" },
      { href: "/products/lagoon-master", label: "LAGOON MASTER" },
      { href: "/products/lagoon-commander", label: "LAGOON COMMANDER" },
      { href: "/products/wet-well-wizard", label: "WET WELL WIZARD" },
      { href: "/products/scout-hydro-profiling", label: "SCOUT Profiling" },
    ],
  },
  {
    title: "Services",
    links: [
      { href: "/services/liquid-delivery", label: "Liquid Delivery" },
      { href: "/services/desludge", label: "Lagoon Desludge" },
      { href: "/services/cafo", label: "CAFO Treatment" },
      { href: "/services/grease-trap", label: "Grease Trap" },
      { href: "/services/hydrocarbon", label: "Hydrocarbon" },
    ],
  },
  {
    title: "Service Area",
    links: [
      { href: "/service-area/orleans", label: "Orleans Parish, LA" },
      { href: "/service-area/jefferson", label: "Jefferson Parish, LA" },
      { href: "/service-area/east-baton-rouge", label: "East Baton Rouge, LA" },
      { href: "/service-area/lafayette", label: "Lafayette Parish, LA" },
      { href: "/service-area", label: "All service areas →" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/case-studies", label: "Case Studies" },
      { href: "/contact", label: "Contact" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[var(--color-abyss-deep,var(--color-abyss))]">
      <div className="absolute inset-x-0 top-0">
        <WaveDivider />
      </div>
      <div className="grain pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-12">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-3 lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-baseline gap-1.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bio focus-visible:ring-offset-2 focus-visible:ring-offset-abyss"
            >
              <span
                className="text-2xl uppercase tracking-[0.18em] text-bone"
                style={{
                  fontFamily: "var(--font-fraunces)",
                  fontVariant: "small-caps",
                }}
              >
                Sewper
              </span>
              <span
                className="bio-glow text-2xl uppercase tracking-[0.18em] text-bio"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                Rx
              </span>
            </Link>
            <p
              className="mt-5 max-w-sm text-sm leading-relaxed text-bone-dim/75"
              style={{ fontFamily: "var(--font-plex)" }}
            >
              Patented polymicrobial bacteria for wastewater operators across
              South Louisiana and Southeast Texas. Less sludge, no odor, lower
              hauling bills.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3
                className="mb-5 text-[10px] uppercase tracking-widest text-bio"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                {col.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded-sm text-sm text-bone-dim/80 transition-colors hover:text-bio focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bio focus-visible:ring-offset-2 focus-visible:ring-offset-abyss"
                      style={{ fontFamily: "var(--font-plex)" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact NAP */}
        <div className="mt-16 border-t border-bone-dim/10 pt-8">
          <h3
            className="mb-5 text-[10px] uppercase tracking-widest text-bio"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            Contact
          </h3>
          <address
            className="not-italic text-sm leading-relaxed text-bone-dim/80"
            style={{ fontFamily: "var(--font-plex)" }}
          >
            {site.legalName} · {site.hqAddress.street}, {site.hqAddress.city}, {site.hqAddress.state} {site.hqAddress.zip}
            <br />
            <a
              href={`mailto:${site.email}`}
              className="rounded-sm transition-colors hover:text-bio focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bio focus-visible:ring-offset-2 focus-visible:ring-offset-abyss"
            >
              {site.email}
            </a>
            <br />
            <a
              href={`tel:${site.phone}`}
              className="rounded-sm transition-colors hover:text-bio focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bio focus-visible:ring-offset-2 focus-visible:ring-offset-abyss"
            >
              {site.phoneDisplay}
            </a>
          </address>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-bone-dim/10 pt-8 md:flex-row md:items-center">
          <p
            className="text-xs uppercase tracking-widest text-bone-dim/60"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p
            className="text-xs uppercase tracking-widest text-bone-dim/60"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            Patent #{site.patentNumber}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
