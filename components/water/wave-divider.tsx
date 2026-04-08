import * as React from "react"
import { cn } from "@/lib/utils"

type WaveDividerProps = {
  flip?: boolean
  className?: string
  color1?: string
  color2?: string
  height?: number
}

// A repeating sine-ish wave path that tiles seamlessly when translated -50%.
// Width = 2880 = two copies of 1440.
const WAVE_BACK =
  "M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1440,0 1620,40 C1800,80 1980,0 2160,40 C2340,80 2520,0 2700,40 C2790,60 2835,30 2880,40 L2880,80 L0,80 Z"

const WAVE_FRONT =
  "M0,50 C160,20 320,70 480,50 C640,30 800,80 960,50 C1120,20 1280,70 1440,50 C1600,30 1760,80 1920,50 C2080,20 2240,70 2400,50 C2560,30 2720,80 2880,50 L2880,80 L0,80 Z"

export function WaveDivider({
  flip = false,
  className,
  color1 = "var(--color-silt)",
  color2 = "var(--color-bio)",
  height = 80,
}: WaveDividerProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none w-full overflow-hidden leading-[0]",
        flip && "rotate-180",
        className
      )}
      style={{ height }}
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        width="100%"
        height={height}
        className="block"
      >
        {/* back wave - slower, full opacity, silt */}
        <g className="motion-safe:animate-[wave-flow_18s_linear_infinite]">
          <path d={WAVE_BACK} fill={color1} />
        </g>
        {/* front wave - faster, low opacity bio */}
        <g
          className="motion-safe:animate-[wave-flow_11s_linear_infinite]"
          style={{ opacity: 0.35 }}
        >
          <path d={WAVE_FRONT} fill={color2} />
        </g>
      </svg>
    </div>
  )
}

export default WaveDivider
