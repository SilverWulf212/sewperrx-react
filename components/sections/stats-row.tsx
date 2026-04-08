"use client"

import * as React from "react"
import { GrainOverlay } from "@/components/water/grain-overlay"
import { AnimatedCounter } from "@/components/water/animated-counter"
import { cn } from "@/lib/utils"

type Stat = {
  target: number
  symbol?: string
  format?: (n: number) => string
  label: string
  description: string
  align: "left" | "right"
  offset: string
}

const STATS: Stat[] = [
  {
    target: 80,
    symbol: "%",
    label: "SLUDGE REDUCTION",
    description: "Up to 90% in optimal conditions",
    align: "left",
    offset: "lg:-mt-4 lg:-translate-x-6",
  },
  {
    target: 24,
    symbol: "h",
    label: "ODOR ELIMINATION",
    description: "Often inside 24–72 hours of dosing",
    align: "right",
    offset: "lg:-mt-12 lg:translate-x-10",
  },
  {
    target: 300,
    symbol: "%",
    label: "ROI ON HAULING",
    description: "From reduced trucking and tipping fees",
    align: "left",
    offset: "lg:-mt-16 lg:-translate-x-16",
  },
  {
    target: 24,
    symbol: "min",
    label: "CFU DOUBLING",
    description: "Bacteria population doubles every 24 minutes",
    align: "right",
    offset: "lg:-mt-10 lg:translate-x-4",
  },
]

export function StatsRow() {
  return (
    <section className="relative overflow-x-clip overflow-y-visible bg-[var(--color-abyss-deep,var(--color-abyss))]">
      <GrainOverlay />
      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:py-32">
        <div className="mb-16 max-w-2xl lg:mb-24">
          <p
            className="eyebrow mb-6 text-bio"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            BY THE NUMBERS
          </p>
          <h2
            className="font-display text-4xl leading-[0.95] text-bone sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Field-measured.
            <br />
            <span className="italic">Plant-proven.</span>
          </h2>
        </div>

        <ul className="flex flex-col gap-16 lg:gap-32">
          {STATS.map((stat, i) => (
            <li
              key={i}
              className={cn(
                "max-w-full lg:max-w-2xl",
                stat.align === "right" ? "lg:ml-auto lg:text-right" : "lg:mr-auto lg:text-left",
                stat.offset
              )}
            >
              <div
                className={cn(
                  "pull-number bio-glow flex items-baseline text-bio",
                  stat.align === "right" ? "lg:justify-end" : "lg:justify-start"
                )}
                style={{
                  fontFamily: "var(--font-fraunces)",
                  fontSize: "clamp(5rem, 16vw, 14rem)",
                  lineHeight: 0.85,
                  letterSpacing: "-0.04em",
                }}
              >
                <AnimatedCounter
                  value={stat.target}
                  duration={1400}
                  format={(n) => `${Math.round(n)}`}
                />
                {stat.symbol ? (
                  <span
                    className="ml-1 inline-block"
                    style={{
                      fontSize: "0.55em",
                      transform: "rotate(-8deg) translateY(-0.15em)",
                      transformOrigin: "center",
                    }}
                  >
                    {stat.symbol}
                  </span>
                ) : null}
              </div>
              <p
                className="mt-6 text-xs uppercase tracking-widest text-bone-dim"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                {stat.label}
              </p>
              <p
                className="mt-3 text-base italic text-bone sm:text-lg"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                {stat.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default StatsRow
