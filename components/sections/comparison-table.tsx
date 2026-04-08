import * as React from "react"
import { Check } from "lucide-react"
import { GrainOverlay } from "@/components/water/grain-overlay"
import type { Comparison } from "@/content/comparisons"
import { cn } from "@/lib/utils"

type ComparisonTableProps = {
  comparison: Comparison
}

export function ComparisonTable({ comparison }: ComparisonTableProps) {
  const { columns, rows } = comparison

  return (
    <section className="relative overflow-hidden bg-abyss py-24 lg:py-32">
      <GrainOverlay />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-16 max-w-3xl">
          <p
            className="eyebrow mb-6 text-bio"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            HEAD TO HEAD
          </p>
          <h2
            className="mb-6 font-display text-5xl leading-[0.95] text-bone md:text-6xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Why operators switch to <span className="italic">Sewper Rx.</span>
          </h2>
          <p
            className="text-lg leading-relaxed text-bone-dim"
            style={{ fontFamily: "var(--font-plex)" }}
          >
            Compared honestly. The Sewper Rx column has a subtle bio glow because it usually wins. Sometimes the right tool is a dredge.
          </p>
        </div>

        {/* Header row (md+) */}
        <div className="hidden border-b border-bone/10 pb-4 md:grid md:grid-cols-4 md:gap-6">
          <div />
          <div
            className="rounded-t-xl border-l border-bio/30 bg-bio/[0.04] px-4 py-3 text-sm font-display text-bio md:text-base"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            {columns.sewperRx}
          </div>
          <div
            className="px-4 py-3 text-sm font-display text-bone md:text-base"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            {columns.dredging}
          </div>
          <div
            className="px-4 py-3 text-sm font-display text-bone md:text-base"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            {columns.chemical}
          </div>
        </div>

        <ul className="divide-y divide-bone/10">
          {rows.map((row) => (
            <li
              key={row.metric}
              className="grid grid-cols-1 gap-3 py-6 md:grid-cols-4 md:gap-6"
            >
              {/* Mobile: stacked label */}
              <div
                className="text-xs uppercase tracking-widest text-bio md:hidden"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                {row.metric}
              </div>

              {/* Desktop: metric label */}
              <div
                className="hidden text-sm font-medium text-bone md:block md:text-base"
                style={{ fontFamily: "var(--font-plex)" }}
              >
                {row.metric}
              </div>

              {/* Sewper Rx cell */}
              <div
                className={cn(
                  "flex items-start gap-2 border-l border-bio/30 bg-bio/[0.04] px-4 py-3 text-sm text-bone md:text-base"
                )}
                style={{ fontFamily: "var(--font-plex)" }}
              >
                <span className="block md:hidden text-[10px] uppercase tracking-widest text-bio">
                  {columns.sewperRx}:
                </span>
                {row.sewperRxWins ? (
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-bio"
                    aria-hidden
                  />
                ) : null}
                <span>{row.sewperRx}</span>
              </div>

              {/* Dredging cell */}
              <div
                className="px-4 py-3 text-sm text-bone-dim md:text-base"
                style={{ fontFamily: "var(--font-plex)" }}
              >
                <span className="block md:hidden text-[10px] uppercase tracking-widest text-bone-dim">
                  {columns.dredging}:
                </span>
                {row.dredging}
              </div>

              {/* Chemical cell */}
              <div
                className="px-4 py-3 text-sm text-bone-dim md:text-base"
                style={{ fontFamily: "var(--font-plex)" }}
              >
                <span className="block md:hidden text-[10px] uppercase tracking-widest text-bone-dim">
                  {columns.chemical}:
                </span>
                {row.chemical}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ComparisonTable
