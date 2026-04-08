import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { GrainOverlay } from "@/components/water/grain-overlay"
import { RippleButton } from "@/components/water/ripple-button"
import { HeroFluidLayer } from "./hero-fluid-layer"

export function HeroFluidWater() {
  return (
    <section className="relative min-h-[88vh] overflow-x-clip bg-abyss">
      {/* LCP poster image */}
      <Image
        src="/images/hero-water-poster.svg"
        alt=""
        fill
        priority
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1920px"
        className="object-cover opacity-60"
      />

      {/* deferred WebGL/canvas glow layer */}
      <div className="absolute inset-0 z-0">
        <HeroFluidLayer />
      </div>

      {/* dark gradient overlay for legibility */}
      <div
        aria-hidden
        className="absolute inset-0 z-[1] bg-gradient-to-b from-abyss/40 via-abyss/60 to-abyss"
      />

      {/* film grain */}
      <GrainOverlay className="z-[2]" />

      {/* foreground content */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-32 pb-20 sm:pt-36 lg:pt-44 lg:pb-32">
        <p
          className="eyebrow mb-6 text-bone-dim/70 sm:mb-8"
          style={{ fontFamily: "var(--font-jetbrains)" }}
        >
          PATENT #6884351 · NEW ORLEANS, LA
        </p>

        <h1
          className="font-display text-5xl leading-[0.92] text-bone sm:text-6xl md:text-7xl lg:text-8xl"
          style={{ fontFamily: "var(--font-fraunces)" }}
        >
          Patented bacteria.
          <br />
          <span className="bio-glow italic text-bio">Less sludge.</span>
          <br />
          No odor.
        </h1>

        <p
          className="mt-8 max-w-xl text-base leading-relaxed text-bone-dim/85 sm:mt-10 sm:text-lg"
          style={{ fontFamily: "var(--font-plex)" }}
        >
          Sewper Rx is a polymicrobial bacterial blend that cuts wastewater
          sludge 80–90% and kills odors in 24–72 hours. Liquid delivery across
          South Louisiana and Southeast Texas.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
          <RippleButton asChild>
            <a href="mailto:matt@sewperrx.com?subject=Sewper%20Rx%20delivery%20request">
              Request a delivery
            </a>
          </RippleButton>
          <RippleButton
            variant="outline"
            asChild
            className="h-12 cursor-pointer border-bone-dim/40 bg-transparent px-6 text-sm uppercase tracking-wide text-bone transition-colors hover:bg-bone/5 hover:text-bone focus-visible:ring-2 focus-visible:ring-bio"
          >
            <Link href="/products/sewper-rx">See how it works</Link>
          </RippleButton>
        </div>

        <div
          className="mt-12 text-[10px] uppercase tracking-widest text-bone-dim/60 sm:mt-16 sm:text-xs"
          style={{ fontFamily: "var(--font-jetbrains)" }}
        >
          80% SLUDGE ↓ · 24-72H ODOR ELIMINATION · 30-180 DAY DOSING · 300% ROI
        </div>
      </div>
    </section>
  )
}

export default HeroFluidWater
