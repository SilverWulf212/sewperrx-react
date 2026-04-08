import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { TiltCard } from "@/components/water/tilt-card"

type Service = {
  slug: string
  name: string
  tagline?: string
  intro?: string
  image?: string
}

type ServiceGridProps = {
  services: Service[]
}

export function ServiceGrid({ services }: ServiceGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <TiltCard key={service.slug} maxTilt={5}>
          <Link
            href={`/services/${service.slug}`}
            className="wet-glass group block h-full cursor-pointer rounded-2xl p-6 transition-[border-color,box-shadow] duration-300 hover:border-bio/50 hover:shadow-[0_0_32px_-8px_var(--color-bio)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bio focus-visible:ring-offset-2 focus-visible:ring-offset-abyss"
          >
            {service.image ? (
              <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl bg-silt">
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            ) : (
              <div className="mb-5 aspect-[16/10] rounded-xl bg-gradient-to-br from-silt to-abyss" />
            )}

            <p
              className="mb-3 text-[10px] uppercase tracking-widest text-bio/80"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              SERVICE
            </p>
            <h3
              className="text-2xl text-bone"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              {service.name}
            </h3>
            {service.tagline ? (
              <p
                className="mt-2 line-clamp-2 text-sm text-bone-dim/80"
                style={{ fontFamily: "var(--font-plex)" }}
              >
                {service.tagline}
              </p>
            ) : null}

            <span
              className="mt-5 inline-flex items-center gap-2 text-sm text-bio"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Learn more
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </span>
          </Link>
        </TiltCard>
      ))}
    </div>
  )
}

export default ServiceGrid
