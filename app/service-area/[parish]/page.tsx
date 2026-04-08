import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { parishes } from "@/content/parishes";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { GrainOverlay } from "@/components/water/grain-overlay";
import { DropletBullet } from "@/components/water/droplet-bullet";
import { CTAWater } from "@/components/sections/cta-water";
import { BreadcrumbLd } from "@/components/seo/json-ld";
import { localBusinessSchema } from "@/lib/schema";
import { RippleButton } from "@/components/water/ripple-button";
import { ScrollProgress } from "@/components/water/scroll-progress";

type Params = { parish: string };
type Props = { params: Promise<Params> };

export async function generateStaticParams(): Promise<Params[]> {
  return parishes.map((p) => ({ parish: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { parish } = await params;
  const p = parishes.find((x) => x.slug === parish);
  if (!p) return {};
  return buildMetadata({
    title: `Wastewater Odor & Sludge Control in ${p.nameDisplay}`,
    description: `Sewper Rx liquid bacteria delivery and bio-augmentation service in ${p.nameDisplay}, ${p.state}. Patented (#${site.patentNumber}) sludge reduction and odor control for plants, lagoons, and lift stations.`,
    path: `/service-area/${parish}`,
  });
}

export default async function ParishPage({ params }: Props) {
  const { parish } = await params;
  const p = parishes.find((x) => x.slug === parish);
  if (!p) notFound();

  // build a service-area-scoped LocalBusiness schema
  const schema = {
    ...localBusinessSchema(),
    areaServed: {
      "@type": "AdministrativeArea",
      name: p.nameDisplay,
    },
  };

  return (
    <>
      <ScrollProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <BreadcrumbLd
        items={[
          { name: "Home", url: site.url },
          { name: "Service Area", url: `${site.url}/service-area` },
          { name: p.nameDisplay, url: `${site.url}/service-area/${p.slug}` },
        ]}
      />

      <section className="relative overflow-hidden bg-abyss pb-24 pt-40 lg:pt-52">
        <GrainOverlay />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-6">SERVICE AREA · {p.state === "LA" ? "LOUISIANA" : "TEXAS"}</p>
            <h1 className="font-display text-5xl leading-[0.95] text-bone md:text-6xl lg:text-7xl">
              Wastewater odor and <span className="italic text-bio">sludge control</span>
              <br />
              in {p.nameDisplay}.
            </h1>
            <p className="mt-8 text-xl leading-relaxed text-bone-dim/85">
              Sewper Rx is a patented bacterial treatment that cuts wastewater sludge 80–90% and clears odors in 24–72 hours. We deliver liquid bacteria on a route through {p.nameDisplay} and surrounding areas, dispensed straight into your plant, lagoon, or lift station.
            </p>
          </div>
          <div className="lg:col-span-4 lg:pt-10">
            <div className="wet-glass rounded-2xl p-6">
              <p className="eyebrow mb-3">PARISH SEAT</p>
              <p className="font-display text-3xl text-bone">{p.seat}</p>
              <p className="eyebrow mt-6 mb-3">CALL</p>
              <Link
                href={`tel:${site.phone}`}
                className="font-display text-2xl text-bio bio-glow"
              >
                {site.phoneDisplay}
              </Link>
              <div className="mt-6">
                <RippleButton asChild>
                  <a href={`mailto:${site.email}?subject=${encodeURIComponent(p.nameDisplay + ' inquiry')}`}>
                    Email Matt
                  </a>
                </RippleButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[var(--color-abyss-deep,#060d18)] py-32">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-3xl px-6">
          <p className="eyebrow mb-4">LOCAL CONTEXT</p>
          <h2 className="font-display text-4xl leading-tight text-bone md:text-5xl">
            What we know about {p.name}.
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-bone-dim/85">{p.localContext}</p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-abyss py-24">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <p className="eyebrow mb-4">SERVICES IN {p.nameDisplay.toUpperCase()}</p>
          <h2 className="font-display text-4xl leading-tight text-bone md:text-5xl">
            What we deliver here.
          </h2>
          <ul className="mt-10 space-y-3">
            {services.map((s) => (
              <DropletBullet key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-bone hover:text-bio">
                  <span className="font-medium">{s.name}</span>
                  <span className="text-bone-dim/70"> — {s.tagline}</span>
                </Link>
              </DropletBullet>
            ))}
          </ul>
        </div>
      </section>

      <CTAWater />
    </>
  );
}
