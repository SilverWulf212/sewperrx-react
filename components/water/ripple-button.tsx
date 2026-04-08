"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ButtonProps = React.ComponentProps<typeof Button>

type RippleButtonProps = Omit<ButtonProps, "variant"> & {
  variant?: ButtonProps["variant"] | "primary"
}

type Ripple = { id: number; x: number; y: number; size: number }

const PRIMARY_CLASSES =
  "bg-bio text-abyss hover:bg-bio/90 focus-visible:ring-2 focus-visible:ring-bio focus-visible:ring-offset-2 focus-visible:ring-offset-abyss focus-visible:outline-none border border-bio/40 shadow-[0_0_24px_-6px_var(--color-bio)] px-6 h-12 text-sm font-medium tracking-wide uppercase cursor-pointer active:translate-y-px active:shadow-[0_0_12px_-4px_var(--color-bio)] transition-[transform,box-shadow,background-color] duration-150"

export const RippleButton = React.forwardRef<
  HTMLButtonElement,
  RippleButtonProps
>(function RippleButton(
  { className, onClick, variant = "primary", children, ...props },
  ref
) {
  const [ripples, setRipples] = React.useState<Ripple[]>([])
  const idRef = React.useRef(0)

  const handleClick = React.useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const reduce =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (!reduce) {
        const target = e.currentTarget
        const rect = target.getBoundingClientRect()
        const size = Math.max(rect.width, rect.height) * 2
        const x = e.clientX - rect.left - size / 2
        const y = e.clientY - rect.top - size / 2
        const id = ++idRef.current
        setRipples((r) => [...r, { id, x, y, size }])
      }
      onClick?.(e)
    },
    [onClick]
  )

  const removeRipple = (id: number) =>
    setRipples((r) => r.filter((rp) => rp.id !== id))

  const isPrimary = variant === "primary"
  const buttonVariant = (isPrimary ? "default" : variant) as ButtonProps["variant"]

  return (
    <Button
      ref={ref}
      variant={buttonVariant}
      onClick={handleClick}
      className={cn(
        "relative overflow-hidden",
        isPrimary && PRIMARY_CLASSES,
        className
      )}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden
          onAnimationEnd={() => removeRipple(r.id)}
          className="pointer-events-none absolute rounded-full bg-bio/40 motion-safe:animate-[ripple_650ms_ease-out_forwards]"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
          }}
        />
      ))}
    </Button>
  )
})

RippleButton.displayName = "RippleButton"
