import * as React from "react"
import { WaveDivider } from "@/components/water/wave-divider"
import { RippleButton } from "@/components/water/ripple-button"

type CTAWaterProps = {
  eyebrow?: string
  title?: string
  subhead?: string
  email?: string
  phone?: string
}

export function CTAWater({
  eyebrow = "GET IN TOUCH",
  title = "Ready to dose your plant?",
  subhead = "Tell us about your system. We'll size a trial, schedule delivery, and walk the plant with you on day one.",
  email = "matt@sewperrx.com",
  phone = "+1 (504) 555-0144",
}: CTAWaterProps) {
  return (
    <section className="relative bg-silt">
      <div className="absolute inset-x-0 top-0 -translate-y-full">
        <WaveDivider />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 py-32 text-center">
        <p
          className="eyebrow mb-6 text-bio"
          style={{ fontFamily: "var(--font-jetbrains)" }}
        >
          {eyebrow}
        </p>
        <h2
          className="font-display text-5xl leading-[0.98] text-bone md:text-6xl lg:text-7xl"
          style={{ fontFamily: "var(--font-fraunces)" }}
        >
          {title}
        </h2>
        <p
          className="mx-auto mt-6 max-w-xl text-lg text-bone-dim/80"
          style={{ fontFamily: "var(--font-plex)" }}
        >
          {subhead}
        </p>

        <div className="mt-10 flex flex-col items-center gap-5">
          <RippleButton asChild>
            <a href={`mailto:${email}`}>Email {email}</a>
          </RippleButton>
          <a
            href={`tel:${phone.replace(/[^+\d]/g, "")}`}
            className="text-sm uppercase tracking-widest text-bone-dim/70 hover:text-bio"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            or call {phone}
          </a>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 translate-y-full">
        <WaveDivider flip />
      </div>
    </section>
  )
}

export default CTAWater
