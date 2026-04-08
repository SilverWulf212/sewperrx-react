import * as React from "react"
import { cn } from "@/lib/utils"

type GrainOverlayProps = {
  className?: string
}

export function GrainOverlay({ className }: GrainOverlayProps) {
  return (
    <div
      aria-hidden
      className={cn("grain pointer-events-none absolute inset-0", className)}
    />
  )
}

export default GrainOverlay
