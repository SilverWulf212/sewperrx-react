import * as React from "react"
import { GrainOverlay } from "@/components/water/grain-overlay"
import { WaveDivider } from "@/components/water/wave-divider"
import { cn } from "@/lib/utils"

type Step = {
  number: string
  eyebrow: string
  title: string
  body: string
}

const STEPS: Step[] = [
  {
    number: "1",
    eyebrow: "STEP 01 · INTAKE",
    title: "Free SCOUT sonar profile",
    body: "We bring our SCOUT Hydro Profiling system to your lagoon, pond, or digester. One operator. Under an hour onsite. The deliverable is real numbers on sludge volume and free water volume, not a guess.",
  },
  {
    number: "2",
    eyebrow: "STEP 02 · ENGINEERING",
    title: "Custom dosing plan",
    body: "We calculate the right dose based on your average daily flow, BOD load, and what you actually want to fix. Every plant gets a treatment plan tailored to its biology and its budget.",
  },
  {
    number: "3",
    eyebrow: "STEP 03 · DELIVERY",
    title: "Liquid Sewper Rx delivered",
    body: "Our truck rolls up on a route built around your dosing schedule. We dispense liquid Sewper Rx straight into the digester, lagoon, lift station, or collection system. The bacteria hit the water alive.",
  },
  {
    number: "4",
    eyebrow: "STEP 04 · RESULTS",
    title: "Sludge drops in 30–180 days",
    body: "Within 24 minutes the population doubles. Within 72 hours the smell is gone. Within a treatment cycle, sludge has dropped 80–90%. We re-profile when it's time for the next dose.",
  },
]

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-abyss py-24 lg:py-32">
      <GrainOverlay />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mb-20 max-w-3xl">
          <p
            className="eyebrow mb-6 text-bio"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            HOW IT WORKS
          </p>
          <h2
            className="font-display text-5xl leading-[0.95] text-bone md:text-6xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            From a phone call to a <span className="italic">clean digester.</span>
          </h2>
        </div>

        <ol className="flex flex-col gap-16 lg:gap-24">
          {STEPS.map((step, i) => {
            const isRight = i % 2 === 1
            return (
              <li key={step.number}>
                <div
                  className={cn(
                    "flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:gap-16",
                    isRight && "lg:flex-row-reverse lg:text-right"
                  )}
                >
                  <div
                    className="pull-number bio-glow shrink-0 text-bio"
                    style={{
                      fontFamily: "var(--font-fraunces)",
                      fontSize: "clamp(8rem, 14vw, 12rem)",
                      lineHeight: 0.85,
                      letterSpacing: "-0.04em",
                    }}
                  >
                    {step.number}
                  </div>
                  <div className="max-w-xl">
                    <p
                      className="eyebrow mb-4 text-bio"
                      style={{ fontFamily: "var(--font-jetbrains)" }}
                    >
                      {step.eyebrow}
                    </p>
                    <h3
                      className="mb-4 text-3xl text-bone md:text-4xl"
                      style={{ fontFamily: "var(--font-fraunces)" }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="text-lg leading-relaxed text-bone-dim"
                      style={{ fontFamily: "var(--font-plex)" }}
                    >
                      {step.body}
                    </p>
                  </div>
                </div>

                {i < STEPS.length - 1 ? (
                  <div className="mt-12 opacity-30 lg:mt-16">
                    <WaveDivider height={48} />
                  </div>
                ) : null}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default HowItWorks
