import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { GrainOverlay } from "@/components/water/grain-overlay";
import { DropletBullet } from "@/components/water/droplet-bullet";
import { CTAWater } from "@/components/sections/cta-water";
import { ComparisonTable } from "@/components/sections/comparison-table";
import { RoiCalculator } from "@/components/sections/roi-calculator";
import { ProductLd, BreadcrumbLd } from "@/components/seo/json-ld";
import { RippleButton } from "@/components/water/ripple-button";
import { ScrollProgress } from "@/components/water/scroll-progress";
import { sewperRxVsAlternatives } from "@/content/comparisons";
import { Download } from "lucide-react";

type Params = { slug: string };
type Props = { params: Promise<Params> };

export async function generateStaticParams(): Promise<Params[]> {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  return buildMetadata({
    title: product.name,
    description: product.metaDescription,
    path: `/products/${slug}`,
    image: product.image,
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const isFlagship = product.slug === "sewper-rx";

  return (
    <>
      <ScrollProgress />
      <ProductLd product={product} />
      <BreadcrumbLd
        items={[
          { name: "Home", url: site.url },
          { name: "Products", url: `${site.url}/products` },
          { name: product.name, url: `${site.url}/products/${product.slug}` },
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-x-clip bg-abyss pb-24 pt-40 lg:pt-52">
        <Image
          src={product.image}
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
          <p className="eyebrow mb-6">PRODUCT · PATENT #{site.patentNumber}</p>
          <h1 className="font-display text-5xl leading-[0.95] text-bone sm:text-6xl md:text-7xl lg:text-8xl">
            {product.h1}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-bone-dim/85 sm:text-xl">
            {product.tagline}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <RippleButton asChild>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent(product.name + ' inquiry')}`}>
                Request a quote
              </a>
            </RippleButton>
            <RippleButton
              variant="outline"
              asChild
              className="h-12 cursor-pointer border-bone-dim/40 bg-transparent px-6 text-sm uppercase tracking-wide text-bone hover:bg-bone/5 hover:text-bone focus-visible:ring-2 focus-visible:ring-bio"
            >
              <a
                href={`/specs/${product.slug}.pdf`}
                target="_blank"
                rel="noopener"
                aria-label={`Download ${product.name} spec sheet PDF`}
              >
                <Download className="mr-2 size-4" aria-hidden />
                Spec sheet (PDF)
              </a>
            </RippleButton>
          </div>
        </div>
      </section>

      {/* Intro + bullets */}
      <section className="relative overflow-hidden bg-[var(--color-abyss-deep,#060d18)] py-32">
        <GrainOverlay />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xl leading-relaxed text-bone-dim/90">{product.intro}</p>
          </div>
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">WHAT YOU GET</p>
            <ul className="space-y-3">
              {product.bullets.map((b, i) => (
                <DropletBullet key={i}>{b}</DropletBullet>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Specs table */}
      <section className="relative overflow-hidden bg-abyss py-24">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <p className="eyebrow mb-4">SPECIFICATIONS</p>
          <h2 className="font-display text-4xl leading-tight text-bone md:text-5xl">
            By the numbers.
          </h2>
          <dl className="mt-12 divide-y divide-bone/10">
            {product.specs.map((spec, i) => (
              <div
                key={i}
                className="grid grid-cols-1 gap-2 py-5 md:grid-cols-3 md:gap-8"
              >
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

      {/* Comparison table — only on the flagship product */}
      {isFlagship ? <ComparisonTable comparison={sewperRxVsAlternatives} /> : null}

      {/* ROI Calculator — only on the flagship product */}
      {isFlagship ? <RoiCalculator /> : null}

      {/* Long-form sections */}
      <section className="relative overflow-hidden bg-[var(--color-abyss-deep,#060d18)] py-32">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-3xl space-y-16 px-6">
          {product.sections.map((sec, i) => (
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

      {/* Other products */}
      <section className="relative overflow-hidden bg-abyss py-24">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <p className="eyebrow mb-4">OTHER PRODUCTS</p>
          <h2 className="font-display text-3xl leading-tight text-bone md:text-4xl">
            From the same workshop.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products
              .filter((p) => p.slug !== product.slug)
              .map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="wet-glass group rounded-2xl p-6 transition-transform"
                >
                  <p className="eyebrow mb-3">PRODUCT</p>
                  <h3 className="font-display text-2xl text-bone">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bone-dim/80">
                    {p.tagline}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-bio">
                    Read more →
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
