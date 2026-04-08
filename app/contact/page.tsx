import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { GrainOverlay } from "@/components/water/grain-overlay";
import { RippleButton } from "@/components/water/ripple-button";
import { BreadcrumbLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: `Reach Sewper Rx and Environmental Associates of Louisiana. Email ${site.email} or call ${site.phoneDisplay}. Headquartered at ${site.hqAddress.street}, ${site.hqAddress.city}, ${site.hqAddress.state}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbLd
        items={[
          { name: "Home", url: site.url },
          { name: "Contact", url: `${site.url}/contact` },
        ]}
      />

      <section className="relative min-h-[80vh] overflow-hidden bg-abyss pb-24 pt-40 lg:pt-52">
        <GrainOverlay />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-20 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">GET IN TOUCH</p>
            <h1 className="font-display text-6xl leading-[0.92] text-bone md:text-7xl lg:text-8xl">
              Matt picks up.
            </h1>
            <p className="mt-8 max-w-xl text-xl leading-relaxed text-bone-dim/85">
              Most of our work starts with a phone call from a plant operator who is tired of fighting the same fight. The first conversation is free. The first profile is fast. The first dose can be on its way the same week.
            </p>

            <div className="mt-12 space-y-8">
              <div>
                <p className="eyebrow mb-2">EMAIL</p>
                <Link
                  href={`mailto:${site.email}`}
                  className="font-display text-3xl text-bio bio-glow md:text-4xl"
                >
                  {site.email}
                </Link>
              </div>

              <div>
                <p className="eyebrow mb-2">PHONE</p>
                <Link
                  href={`tel:${site.phone}`}
                  className="font-display text-3xl text-bio bio-glow md:text-4xl"
                >
                  {site.phoneDisplay}
                </Link>
              </div>

              <div className="pt-4">
                <RippleButton asChild>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(
                      "Sewper Rx delivery / quote request"
                    )}&body=${encodeURIComponent(
                      "Hi Matt,\n\nFacility:\nLocation:\nApproximate flow / volume:\nWhat we are trying to fix:\n\nThanks,\n"
                    )}`}
                  >
                    Email Matt with your specs
                  </a>
                </RippleButton>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="wet-glass rounded-3xl p-8">
              <p className="eyebrow mb-4">HEADQUARTERS</p>
              <address
                className="not-italic text-lg leading-relaxed text-bone"
                style={{ fontFamily: "var(--font-plex)" }}
              >
                {site.legalName}
                <br />
                <span className="text-bone-dim/80">a service of {site.parentName}</span>
                <br />
                <br />
                {site.hqAddress.street}
                <br />
                {site.hqAddress.city}, {site.hqAddress.state} {site.hqAddress.zip}
              </address>

              <div className="mt-10 space-y-4 border-t border-bone/10 pt-8">
                <div>
                  <p className="eyebrow mb-1">HOURS</p>
                  <p className="text-bone">{site.hours}</p>
                </div>
                <div>
                  <p className="eyebrow mb-1">SERVICE AREA</p>
                  <p className="text-bone">South Louisiana · Southeast Texas</p>
                </div>
                <div>
                  <p className="eyebrow mb-1">PATENT</p>
                  <p
                    className="text-bone"
                    style={{ fontFamily: "var(--font-jetbrains)" }}
                  >
                    US #{site.patentNumber}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
