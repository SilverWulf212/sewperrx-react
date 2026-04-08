import * as React from "react"
import { cn } from "@/lib/utils"

type DropletBulletProps = {
  children: React.ReactNode
  className?: string
}

export function DropletBullet({ children, className }: DropletBulletProps) {
  return (
    <li className={cn("flex items-start gap-3 text-bone-dim", className)}>
      <span aria-hidden className="mt-1.5 inline-flex shrink-0 text-bio">
        <svg
          width="12"
          height="16"
          viewBox="0 0 12 16"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M6 0.5 C6 0.5 11.5 7 11.5 10.5 C11.5 13.538 9.038 16 6 16 C2.962 16 0.5 13.538 0.5 10.5 C0.5 7 6 0.5 6 0.5 Z" />
        </svg>
      </span>
      <span className="flex-1">{children}</span>
    </li>
  )
}

export default DropletBullet
