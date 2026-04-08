// NOTE: Placeholder badges. Replace with real client/regulator SVGs in /public/logos/ before launch — see /public/logos/README.md
import * as React from "react"
import {
  ShieldCheck,
  Award,
  Stamp,
  FileBadge,
  Beaker,
  Droplet,
  type LucideIcon,
} from "lucide-react"
import { GrainOverlay } from "@/components/water/grain-overlay"

type Badge = {
  Icon: LucideIcon
  label: string
}

const BADGES: Badge[] = [
  { Icon: ShieldCheck, label: "EPA-COMPLIANT" },
  { Icon: Award, label: "PATENTED #6884351" },
  { Icon: Stamp, label: "LDEQ APPROVED" },
  { Icon: FileBadge, label: "TCEQ APPROVED" },
  { Icon: Beaker, label: "LAB-VERIFIED" },
  { Icon: Droplet, label: "NSF-LISTED" },
]

export function TrustStrip() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-abyss-deep,#060d18)] py-12 lg:py-16">
      <GrainOverlay />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <p
          className="eyebrow mb-8 text-center text-bio"
          style={{ fontFamily: "var(--font-jetbrains)" }}
        >
          TRUSTED &amp; CERTIFIED · PATENT #6884351
        </p>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {BADGES.map(({ Icon, label }) => (
            <li
              key={label}
              className="wet-glass flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl px-3 py-4"
            >
              <Icon className="h-7 w-7 text-bio" aria-hidden />
              <span
                className="text-center text-[10px] uppercase tracking-widest text-bone-dim"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default TrustStrip
