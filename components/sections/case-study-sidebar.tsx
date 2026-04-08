import * as React from "react"
import { cn } from "@/lib/utils"

type Metric = {
  value: string
  label: string
  unit?: string
}

type CaseStudySidebarProps = {
  metrics: Metric[]
  className?: string
}

export function CaseStudySidebar({ metrics, className }: CaseStudySidebarProps) {
  return (
    <aside
      className={cn(
        "wet-glass sticky top-24 space-y-6 rounded-3xl p-8",
        className
      )}
    >
      <p
        className="eyebrow text-bio"
        style={{ fontFamily: "var(--font-jetbrains)" }}
      >
        FIELD METRICS
      </p>

      <ul className="divide-y divide-bone/10">
        {metrics.map((metric, i) => (
          <li key={`${metric.label}-${i}`} className="py-6 first:pt-0 last:pb-0">
            <div className="flex items-baseline gap-2">
              <span
                className="pull-number bio-glow text-5xl text-bio md:text-6xl"
                style={{
                  fontFamily: "var(--font-fraunces)",
                  lineHeight: 0.9,
                  letterSpacing: "-0.03em",
                }}
              >
                {metric.value}
              </span>
              {metric.unit ? (
                <span
                  className="text-sm text-bio/80"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                >
                  {metric.unit}
                </span>
              ) : null}
            </div>
            <p
              className="mt-3 text-xs uppercase tracking-widest text-bone-dim"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              {metric.label}
            </p>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default CaseStudySidebar
