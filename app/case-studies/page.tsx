import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { caseStudies } from "@/content/case-studies";
import { site } from "@/content/site";
import { GrainOverlay } from "@/components/water/grain-overlay";
import { CTAWater } from "@/components/sections/cta-water";
import { BreadcrumbLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "Case Studies",
  description:
    "Real wastewater plants. Real numbers. Sewper Rx case studies from Meridian, Mississippi and other deployments across the South.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <BreadcrumbLd
        items={[
          { name: "Home", url: site.url },
          { name: "Case Studies", url: `${site.url}/case-studies` },
        ]}
      />

      <section className="relative overflow-hidden bg-abyss pb-16 pt-40 lg:pt-52">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <p className="eyebrow mb-6">FIELD RECORDS</p>
          <h1 className="font-display text-6xl leading-[0.92] text-bone md:text-7xl lg:text-8xl">
            Real plants. <span className="italic text-bio">Real numbers.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-bone-dim/85">
            Sewper Rx has been in the field since 2005. Here is what happens when an operator picks up the phone.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[var(--color-abyss-deep,#060d18)] py-24">
        <GrainOverlay />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 md:grid-cols-2">
          {caseStudies.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="wet-glass group flex flex-col overflow-hidden rounded-3xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={cs.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <p className="eyebrow mb-3">CASE STUDY</p>
                <h2 className="font-display text-3xl leading-tight text-bone">{cs.title}</h2>
                <p className="mt-3 text-sm uppercase tracking-widest text-bone-dim/70">
                  {cs.client} {cs.year ? `· ${cs.year}` : ""}
                </p>
                <p className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-bio transition-all group-hover:gap-3">
                  Read the field record →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTAWater />
    </>
  );
}
