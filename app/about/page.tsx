import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { GrainOverlay } from "@/components/water/grain-overlay";
import { DropletBullet } from "@/components/water/droplet-bullet";
import { CTAWater } from "@/components/sections/cta-water";
import { BreadcrumbLd } from "@/components/seo/json-ld";
import { site } from "@/content/site";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Environmental Associates of Louisiana distributes Sewper Rx — a patented bio-augmentation product made by Reliant Water Technologies in New Orleans.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbLd
        items={[
          { name: "Home", url: site.url },
          { name: "About", url: `${site.url}/about` },
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-abyss pb-24 pt-40 lg:pt-52">
        <GrainOverlay />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">EST. 2005 · NEW ORLEANS, LA</p>
            <h1 className="font-display text-6xl leading-[0.92] text-bone md:text-7xl lg:text-8xl">
              We sell <span className="italic text-bio">live bacteria</span> to people who run wastewater plants.
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pt-10">
            <p className="text-lg leading-relaxed text-bone-dim/85">
              Environmental Associates of Louisiana (EALI) is the Louisiana service arm for Sewper Rx, a patented bio-augmentation product manufactured by Reliant Water Technologies on Hayne Boulevard in New Orleans. We dose plants. We deliver liquid bacteria. We profile lagoons with sonar. We run aerators. We do the work that keeps treatment facilities under their permit numbers and out of the news.
            </p>
          </div>
        </div>
      </section>

      {/* Story sections */}
      <section className="relative overflow-hidden bg-[var(--color-abyss-deep,#060d18)] py-32">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-4xl space-y-20 px-6">
          <div>
            <p className="eyebrow mb-4">THE PRODUCT</p>
            <h2 className="font-display text-4xl leading-tight text-bone md:text-5xl">
              Sewper Rx started in a Louisiana lab.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-bone-dim/85">
              The patent (US #6884351) covers a polymicrobial blend of ecologically engineered bacteria, enzymes, and nutrients. The bacteria are produced through anhydrobiotic engineering, which means they survive being dried into stable granular form and wake up the moment they hit water. Reliant Water Technologies manufactures Sewper Rx at their facility on Hayne Boulevard in New Orleans. EALI handles distribution and the liquid delivery service across South Louisiana and Southeast Texas.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4">FIRST DEPLOYMENT</p>
            <h2 className="font-display text-4xl leading-tight text-bone md:text-5xl">
              The City of Meridian, 2005.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-bone-dim/85">
              The City of Meridian, Mississippi was the first municipal customer to commit to a field test. Their East Treatment Plant — a 350,000-gallon aerated digester running about half its 2.5 MGD design — was fighting noxious odor, costly sludge disposal, and rising electricity bills. They put 200 lbs of Sewper Rx into the digester in late July of that year. The product proved itself. We have been hauling liquid through Louisiana and East Texas ever since.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4">WHAT WE BELIEVE</p>
            <h2 className="font-display text-4xl leading-tight text-bone md:text-5xl">
              Biology beats brute force.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-bone-dim/85">
              Mechanical dredging is loud, expensive, and disruptive. Chemical odor masking covers the symptom and ignores the cause. Sewper Rx solves the actual problem: the wrong bacteria are winning inside the plant. Add the right bacteria in high enough numbers and the operating environment changes. Sludge digests. Odors disappear. Aeration costs drop. The numbers are real, they have been measured at real plants, and the operators who use Sewper Rx tend to keep using it.
            </p>
            <ul className="mt-8 space-y-3">
              <DropletBullet>Patent #6884351, manufactured in New Orleans</DropletBullet>
              <DropletBullet>Service area: South Louisiana and Southeast Texas</DropletBullet>
              <DropletBullet>Liquid delivery on a route, not a shipment</DropletBullet>
              <DropletBullet>SCOUT sonar profiling before treatment</DropletBullet>
              <DropletBullet>LAGOON MASTER aerators for in-place sludge digestion</DropletBullet>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">WHO TO CALL</p>
            <h2 className="font-display text-4xl leading-tight text-bone md:text-5xl">
              Matt picks up.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-bone-dim/85">
              Most of our work starts with a phone call from a plant operator who is tired of fighting the same fight every month. The first conversation is free, the first profile is fast, and the first dose can be on its way the same week. Reach Matt at{" "}
              <Link
                href="mailto:matt@sewperrx.com"
                className="text-bio underline-offset-4 hover:underline"
              >
                matt@sewperrx.com
              </Link>{" "}
              or{" "}
              <Link href="tel:3379811860" className="text-bio underline-offset-4 hover:underline">
                (337) 981-1860
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CTAWater />
    </>
  );
}
