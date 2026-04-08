import type { Metadata } from "next";
import Link from "next/link";
import { HeroFluidWater } from "@/components/sections/hero-fluid-water";
import { TrustStrip } from "@/components/sections/trust-strip";
import { HowItWorks } from "@/components/sections/how-it-works";
import { StatsRow } from "@/components/sections/stats-row";
import { ServiceGrid } from "@/components/sections/service-grid";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { CTAWater } from "@/components/sections/cta-water";
import { WaveDivider } from "@/components/water/wave-divider";
import { GrainOverlay } from "@/components/water/grain-overlay";
import { DropletBullet } from "@/components/water/droplet-bullet";
import { WebsiteLd, FaqLd, BreadcrumbLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo";
import { services } from "@/content/services";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";

export const metadata: Metadata = buildMetadata({
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <WebsiteLd />
      <BreadcrumbLd items={[{ name: "Home", url: site.url }]} />
      <FaqLd items={faqs.slice(0, 6)} />

      <HeroFluidWater />

      <TrustStrip />

      {/* The Pitch — what & why, in editorial form */}
      <section className="relative overflow-hidden bg-abyss py-32">
        <GrainOverlay />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">THE PRODUCT</p>
            <h2 className="font-display text-4xl leading-[0.98] text-bone sm:text-5xl md:text-6xl">
              A patented bag of <span className="italic text-bio">live bacteria</span> that does the work of a dredge.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 space-y-6">
            <p className="text-lg leading-relaxed text-bone-dim/85">
              Sewper Rx is what happens when wastewater problems get solved with biology instead of brute force. A polymicrobial blend of ecologically engineered bacteria, enzymes, and nutrients goes into your plant once every 30 to 180 days. Within 24 minutes the population doubles. Within 72 hours the smell is gone. Within a treatment cycle the sludge blanket has dropped 80–90%.
            </p>
            <p className="text-lg leading-relaxed text-bone-dim/85">
              The product is patented (US #6884351), non-toxic, and pathogen-free. It ships in granular form with a one-year shelf life or arrives liquid, on a delivery truck, dispensed straight into your plant by Environmental Associates of Louisiana.
            </p>
            <ul className="space-y-3 pt-4">
              <DropletBullet>Cuts sludge and biosolids 80–90%</DropletBullet>
              <DropletBullet>Eliminates odors in 24 to 72 hours</DropletBullet>
              <DropletBullet>Increases plant capacity up to 50% beyond design specs</DropletBullet>
              <DropletBullet>Up to 300% ROI from reduced hauling alone</DropletBullet>
            </ul>
            <div className="pt-6">
              <Link
                href="/products/sewper-rx"
                className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-bio transition-all hover:gap-3"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                Read the full spec sheet →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* How it works in 4 steps */}
      <HowItWorks />

      {/* Stats — the editorial moment */}
      <StatsRow />

      <WaveDivider flip />

      {/* Services grid */}
      <section className="relative overflow-hidden bg-abyss py-32">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="mb-16 max-w-3xl">
            <p className="eyebrow mb-4">WHAT WE DO</p>
            <h2 className="font-display text-4xl leading-[0.98] text-bone sm:text-5xl md:text-6xl">
              Six services, <span className="italic text-bio">one playbook</span>.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-bone-dim/80">
              We deliver liquid Sewper Rx, profile your lagoon with sonar, drop in aerators, and stay involved until the numbers move. South Louisiana and Southeast Texas, on a route built around your dosing schedule.
            </p>
          </div>
          <ServiceGrid services={services} />
        </div>
      </section>

      {/* Case study teaser */}
      <section className="relative overflow-hidden bg-[var(--color-abyss-deep,#060d18)] py-32">
        <GrainOverlay />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">FIELD RECORD</p>
            <h2 className="font-display text-4xl leading-[0.98] text-bone sm:text-5xl md:text-6xl">
              Meridian, <span className="italic text-bio">Mississippi</span>. 2005.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 space-y-6">
            <p className="text-lg leading-relaxed text-bone-dim/85">
              The City of Meridian was hauling 35 tons of pressed sludge per month out of a 350,000-gallon aerated digester at the East Treatment Plant. Costly. Smelly. The kind of problem nobody wants on their desk twice.
            </p>
            <p className="text-lg leading-relaxed text-bone-dim/85">
              In late July of 2005, plant administrators agreed to field-test Sewper Rx. 200 lbs went into the digester. The goals were simple: knock the sludge down, kill the noxious odor, hold the line on rising electricity costs.
            </p>
            <Link
              href="/case-studies/meridian"
              className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-bio transition-all hover:gap-3"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Read the Meridian case study →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQAccordion items={faqs.slice(0, 8)} />

      {/* Final CTA */}
      <CTAWater />
    </>
  );
}
