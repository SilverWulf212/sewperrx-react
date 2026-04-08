import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { GrainOverlay } from "@/components/water/grain-overlay";
import { DropletBullet } from "@/components/water/droplet-bullet";
import { CTAWater } from "@/components/sections/cta-water";
import { ServiceLd, BreadcrumbLd } from "@/components/seo/json-ld";
import { RippleButton } from "@/components/water/ripple-button";

type Params = { slug: string };
type Props = { params: Promise<Params> };

export async function generateStaticParams(): Promise<Params[]> {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return buildMetadata({
    title: service.name,
    description: service.metaDescription,
    path: `/services/${slug}`,
    image: service.image,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <ServiceLd service={service} />
      <BreadcrumbLd
        items={[
          { name: "Home", url: site.url },
          { name: "Services", url: `${site.url}/services` },
          { name: service.name, url: `${site.url}/services/${service.slug}` },
        ]}
      />

      <section className="relative overflow-hidden bg-abyss pb-24 pt-40 lg:pt-52">
        <Image
          src={service.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-abyss/60 via-abyss/80 to-abyss"
        />
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <p className="eyebrow mb-6">SERVICE</p>
          <h1 className="font-display text-6xl leading-[0.92] text-bone md:text-7xl lg:text-8xl">
            {service.h1}
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-bone-dim/85">
            {service.tagline}
          </p>
          {service.status === "overview" ? (
            <p
              className="mt-6 inline-block rounded-full border border-bio/30 bg-bio/5 px-4 py-1.5 text-xs uppercase tracking-widest text-bio"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Service overview · Full details on request
            </p>
          ) : null}
          <div className="mt-10">
            <RippleButton asChild>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent(service.name + ' inquiry')}`}>
                Request this service
              </a>
            </RippleButton>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[var(--color-abyss-deep,#060d18)] py-32">
        <GrainOverlay />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xl leading-relaxed text-bone-dim/90">{service.intro}</p>
          </div>
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">WHAT&apos;S INCLUDED</p>
            <ul className="space-y-3">
              {service.bullets.map((b, i) => (
                <DropletBullet key={i}>{b}</DropletBullet>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {service.specs.length > 0 ? (
        <section className="relative overflow-hidden bg-abyss py-24">
          <GrainOverlay />
          <div className="relative z-10 mx-auto max-w-5xl px-6">
            <p className="eyebrow mb-4">DETAILS</p>
            <h2 className="font-display text-4xl leading-tight text-bone md:text-5xl">
              The specifics.
            </h2>
            <dl className="mt-12 divide-y divide-bone/10">
              {service.specs.map((spec, i) => (
                <div key={i} className="grid grid-cols-1 gap-2 py-5 md:grid-cols-3 md:gap-8">
                  <dt
                    className="text-xs uppercase tracking-widest text-bone-dim/70"
                    style={{ fontFamily: "var(--font-jetbrains)" }}
                  >
                    {spec.label}
                  </dt>
                  <dd className="md:col-span-2 text-lg text-bone">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      {service.sections.length > 0 ? (
        <section className="relative overflow-hidden bg-[var(--color-abyss-deep,#060d18)] py-32">
          <GrainOverlay />
          <div className="relative z-10 mx-auto max-w-3xl space-y-16 px-6">
            {service.sections.map((sec, i) => (
              <div key={i}>
                <h2 className="font-display text-3xl leading-tight text-bone md:text-4xl">
                  {sec.heading}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-bone-dim/85">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Other services */}
      <section className="relative overflow-hidden bg-abyss py-24">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <p className="eyebrow mb-4">OTHER SERVICES</p>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services
              .filter((s) => s.slug !== service.slug)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="wet-glass group rounded-2xl p-6 transition-transform"
                >
                  <p className="eyebrow mb-3">SERVICE</p>
                  <h3 className="font-display text-2xl text-bone">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bone-dim/80">{s.tagline}</p>
                  <p className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-bio">
                    Learn more →
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <CTAWater />
    </>
  );
}
