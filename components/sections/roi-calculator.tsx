"use client"

import * as React from "react"
import { GrainOverlay } from "@/components/water/grain-overlay"
import { RippleButton } from "@/components/water/ripple-button"

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

// Aeration savings rule of thumb: ~$1,500/MGD/year delta at the 20% reduction floor.
// Real number depends on blower horsepower, kWh rate, and DO setpoint — talk to us.
const AERATION_DOLLARS_PER_MGD = 1500

export function RoiCalculator() {
  const [flowMGD, setFlowMGD] = React.useState<number>(5)
  const [monthlyHaulingCost, setMonthlyHaulingCost] =
    React.useState<number>(25000)

  const annualSavings = monthlyHaulingCost * 12 * 0.8
  const aerationSavings = flowMGD * AERATION_DOLLARS_PER_MGD
  const totalSavings = annualSavings + aerationSavings

  const mailtoBody = encodeURIComponent(
    `Hi Matt,\n\nI ran the ROI calculator on sewperrx.com:\n\n  Average daily flow: ${flowMGD.toFixed(
      1
    )} MGD\n  Monthly hauling cost: ${currencyFormatter.format(
      monthlyHaulingCost
    )}\n\nEstimated annual savings: ${currencyFormatter.format(
      totalSavings
    )}\n  - Hauling savings: ${currencyFormatter.format(
      annualSavings
    )}\n  - Aeration savings: ${currencyFormatter.format(
      aerationSavings
    )}\n\nLet's talk about real numbers for our plant.\n`
  )
  const mailtoSubject = encodeURIComponent(
    "Sewper Rx ROI — let's talk about our plant"
  )
  const mailtoHref = `mailto:matt@sewperrx.com?subject=${mailtoSubject}&body=${mailtoBody}`

  const sliderClass =
    "w-full appearance-none h-2 bg-silt rounded-full accent-bio cursor-pointer " +
    "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 " +
    "[&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full " +
    "[&::-webkit-slider-thumb]:bg-bio [&::-webkit-slider-thumb]:cursor-pointer " +
    "[&::-webkit-slider-thumb]:shadow-[0_0_12px_var(--color-bio)]"

  return (
    <section className="relative overflow-hidden bg-[var(--color-abyss-deep,#060d18)] py-24 lg:py-32">
      <GrainOverlay />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-16 max-w-3xl">
          <p
            className="eyebrow mb-6 text-bio"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            ROI CALCULATOR
          </p>
          <h2
            className="mb-6 font-display text-5xl leading-[0.95] text-bone md:text-6xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            What could Sewper Rx <span className="italic">save your plant?</span>
          </h2>
          <p
            className="text-lg leading-relaxed text-bone-dim"
            style={{ fontFamily: "var(--font-plex)" }}
          >
            Move the sliders. Numbers update live. Conservative — uses our
            minimum claimed reduction.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: sliders */}
          <div className="space-y-6 lg:col-span-7">
            {/* Flow slider */}
            <div className="wet-glass rounded-3xl p-8">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
                <label
                  htmlFor="roi-flow"
                  className="text-2xl text-bone"
                  style={{ fontFamily: "var(--font-fraunces)" }}
                >
                  Average daily flow
                </label>
                <span
                  className="text-2xl text-bio"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                >
                  {flowMGD.toFixed(1)} MGD
                </span>
              </div>
              <input
                id="roi-flow"
                type="range"
                min={0.1}
                max={50}
                step={0.1}
                value={flowMGD}
                onChange={(e) => setFlowMGD(parseFloat(e.target.value))}
                className={sliderClass}
                aria-label="Average daily flow in million gallons per day"
              />
              <div
                className="mt-2 flex justify-between text-[10px] uppercase tracking-widest text-bone-dim"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                <span>0.1 MGD</span>
                <span>50 MGD</span>
              </div>
            </div>

            {/* Hauling slider */}
            <div className="wet-glass rounded-3xl p-8">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
                <label
                  htmlFor="roi-hauling"
                  className="text-2xl text-bone"
                  style={{ fontFamily: "var(--font-fraunces)" }}
                >
                  Monthly hauling cost
                </label>
                <span
                  className="text-2xl text-bio"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                >
                  {currencyFormatter.format(monthlyHaulingCost)}/mo
                </span>
              </div>
              <input
                id="roi-hauling"
                type="range"
                min={1000}
                max={250000}
                step={1000}
                value={monthlyHaulingCost}
                onChange={(e) =>
                  setMonthlyHaulingCost(parseFloat(e.target.value))
                }
                className={sliderClass}
                aria-label="Monthly sludge hauling cost in dollars"
              />
              <div
                className="mt-2 flex justify-between text-[10px] uppercase tracking-widest text-bone-dim"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                <span>$1,000</span>
                <span>$250,000</span>
              </div>
            </div>
          </div>

          {/* Right: output */}
          <div className="lg:col-span-5">
            <div className="wet-glass rounded-3xl p-8">
              <p
                className="eyebrow mb-4 text-bio"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                ESTIMATED ANNUAL SAVINGS
              </p>
              <div
                className="pull-number bio-glow mb-6 text-6xl text-bio md:text-7xl"
                style={{
                  fontFamily: "var(--font-fraunces)",
                  lineHeight: 0.9,
                  letterSpacing: "-0.03em",
                }}
              >
                {currencyFormatter.format(totalSavings)}
              </div>

              <ul
                className="mb-8 space-y-2 text-sm text-bone-dim"
                style={{ fontFamily: "var(--font-plex)" }}
              >
                <li className="flex justify-between gap-4">
                  <span>Hauling savings</span>
                  <span className="text-bone">
                    {currencyFormatter.format(annualSavings)}
                  </span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Aeration savings</span>
                  <span className="text-bone">
                    {currencyFormatter.format(aerationSavings)}
                  </span>
                </li>
              </ul>

              <RippleButton asChild className="w-full">
                <a href={mailtoHref}>Talk to Matt about your numbers</a>
              </RippleButton>

              <p
                className="mt-6 text-[11px] leading-relaxed text-bone-dim"
                style={{ fontFamily: "var(--font-plex)" }}
              >
                Estimate only. Real savings depend on plant size, BOD load, and
                existing operations. Talk to us for a real number.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RoiCalculator
