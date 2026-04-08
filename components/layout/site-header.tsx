"use client"

import * as React from "react"
import Link from "next/link"
import { Menu } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/service-area", label: "Service Area" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false)
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-bone-dim/10 bg-abyss/90 backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:h-20">
        <Link
          href="/"
          aria-label="Sewper Rx — home"
          className="group inline-flex items-baseline gap-1.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bio focus-visible:ring-offset-2 focus-visible:ring-offset-abyss"
        >
          <span
            className="text-xl uppercase tracking-[0.18em] text-bone"
            style={{ fontFamily: "var(--font-fraunces)", fontVariant: "small-caps" }}
          >
            Sewper
          </span>
          <span
            className="bio-glow text-xl uppercase tracking-[0.18em] text-bio"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Rx
          </span>
        </Link>

        <nav className="hidden lg:block" aria-label="Primary">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-sm px-1 py-2 text-xs uppercase tracking-widest text-bone-dim/85 transition-colors hover:text-bio focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bio focus-visible:ring-offset-2 focus-visible:ring-offset-abyss"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* desktop CTA placeholder for visual symmetry */}
        <div className="hidden lg:block w-[88px]" aria-hidden />

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Open navigation menu"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-md text-bone transition-colors hover:bg-bio/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bio focus-visible:ring-offset-2 focus-visible:ring-offset-abyss lg:hidden"
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="border-bone-dim/10 bg-abyss text-bone"
          >
            <SheetTitle
              className="px-6 pt-6 text-xs uppercase tracking-widest text-bio"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Navigate
            </SheetTitle>
            <nav className="mt-8 px-6" aria-label="Mobile primary">
              <ul className="flex flex-col gap-6">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-sm py-1 text-3xl text-bone transition-colors hover:text-bio focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bio"
                      style={{ fontFamily: "var(--font-fraunces)" }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}

export default SiteHeader
