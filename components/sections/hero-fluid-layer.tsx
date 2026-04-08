"use client"

import * as React from "react"

// TODO: replace with webgl-fluid-simulation library when asset is approved
export function HeroFluidLayer() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const [enabled, setEnabled] = React.useState(false)

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const small = window.matchMedia("(max-width: 1023px)").matches
    if (reduce || small) return

    const ric: (cb: () => void) => number =
      (window as unknown as { requestIdleCallback?: (cb: () => void) => number })
        .requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 400))
    const handle = ric(() => setEnabled(true))
    return () => {
      const cic = (window as unknown as { cancelIdleCallback?: (h: number) => void })
        .cancelIdleCallback
      if (cic) cic(handle)
      else window.clearTimeout(handle)
    }
  }, [])

  React.useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf = 0
    const start = performance.now()
    // Cursor tracking — focal point lerps toward the user's mouse position.
    // Default focal point is slightly right-of-center; mouse pulls it.
    const focal = { x: 0.62, y: 0.48 } // current rendered position (0..1)
    const target = { x: 0.62, y: 0.48 } // last mouse position (0..1)

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.clientWidth * dpr
      canvas.height = canvas.clientHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener("resize", resize)

    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      // mouse may be anywhere in the document — only update if it's over the hero
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        target.x = 0.62
        target.y = 0.48
        return
      }
      target.x = (e.clientX - rect.left) / rect.width
      target.y = (e.clientY - rect.top) / rect.height
    }
    window.addEventListener("mousemove", handleMouse, { passive: true })

    const draw = (t: number) => {
      const elapsed = (t - start) / 1000
      // Smooth lerp toward the mouse target — frame-rate independent feel
      const lerp = 0.06
      focal.x += (target.x - focal.x) * lerp
      focal.y += (target.y - focal.y) * lerp

      const w = canvas.clientWidth
      const h = canvas.clientHeight
      ctx.clearRect(0, 0, w, h)
      // Combine ambient drift + cursor tracking
      const cx = w * (focal.x + Math.sin(elapsed * 0.18) * 0.02)
      const cy = h * (focal.y + Math.cos(elapsed * 0.13) * 0.02)
      const radius = Math.max(w, h) * (0.55 + Math.sin(elapsed * 0.22) * 0.05)
      const pulse = 0.32 + Math.sin(elapsed * 0.6) * 0.08
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
      grad.addColorStop(0, `rgba(94, 231, 223, ${pulse})`)
      grad.addColorStop(0.45, "rgba(94, 231, 223, 0.08)")
      grad.addColorStop(1, "rgba(10, 22, 40, 0)")
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouse)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="absolute inset-0 h-full w-full mix-blend-screen"
    />
  )
}

export default HeroFluidLayer
