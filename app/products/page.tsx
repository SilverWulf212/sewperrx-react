import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { GrainOverlay } from "@/components/water/grain-overlay";
import { CTAWater } from "@/components/sections/cta-water";
import { BreadcrumbLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "Products",
  description:
    "Sewper Rx, LAGOON MASTER, LAGOON COMMANDER, WET WELL WIZARD, and SCOUT Hydro Profiling — patented wastewater treatment products from Reliant Water Technologies.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <BreadcrumbLd
        items={[
          { name: "Home", url: site.url },
          { name: "Products", url: `${site.url}/products` },
        ]}
      />

      <section className="relative overflow-hidden bg-abyss pb-16 pt-40 lg:pt-52">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <p className="eyebrow mb-6">FROM THE WORKSHOP</p>
          <h1 className="font-display text-6xl leading-[0.92] text-bone md:text-7xl lg:text-8xl">
            Five tools. <span className="italic text-bio">One mission.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-bone-dim/85">
            Reliant Water Technologies builds patented and patent-pending products for the people who run wastewater plants. Bacteria. Aerators. Mixers. Sonar. Each tool exists because an operator needed a better answer to a real problem.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[var(--color-abyss-deep,#060d18)] py-24">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {products.map((p, i) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className={`wet-glass group flex flex-col overflow-hidden rounded-3xl ${
                  i === 0 ? "md:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden ${
                    i === 0 ? "aspect-[21/9]" : "aspect-[16/10]"
                  }`}
                >
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes={i === 0 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-8">
                  <p className="eyebrow mb-3">
                    {p.slug === "sewper-rx" ? "FLAGSHIP" : "PRODUCT"}
                  </p>
                  <h2
                    className={`font-display leading-tight text-bone ${
                      i === 0 ? "text-4xl md:text-5xl" : "text-3xl"
                    }`}
                  >
                    {p.name}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-bone-dim/80">
                    {p.tagline}
                  </p>
                  <p className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-bio transition-all group-hover:gap-3">
                    See specs →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTAWater />
    </>
  );
}
