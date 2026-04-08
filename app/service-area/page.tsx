import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { parishes } from "@/content/parishes";
import { site } from "@/content/site";
import { GrainOverlay } from "@/components/water/grain-overlay";
import { CTAWater } from "@/components/sections/cta-water";
import { BreadcrumbLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "Service Area",
  description:
    "Sewper Rx liquid bacteria delivery and bio-augmentation service across South Louisiana parishes and Southeast Texas counties. Find your area.",
  path: "/service-area",
});

export default function ServiceAreaPage() {
  const louisiana = parishes.filter((p) => p.state === "LA");
  const texas = parishes.filter((p) => p.state === "TX");

  return (
    <>
      <BreadcrumbLd
        items={[
          { name: "Home", url: site.url },
          { name: "Service Area", url: `${site.url}/service-area` },
        ]}
      />

      <section className="relative overflow-hidden bg-abyss pb-16 pt-40 lg:pt-52">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <p className="eyebrow mb-6">WE DELIVER HERE</p>
          <h1 className="font-display text-6xl leading-[0.92] text-bone md:text-7xl lg:text-8xl">
            South Louisiana. <span className="italic text-bio">Southeast Texas.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-bone-dim/85">
            We run liquid Sewper Rx routes through every parish and county listed below. Granular ships nationally. If you don&apos;t see your area, call us — we are probably already running near you.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[var(--color-abyss-deep,#060d18)] py-24">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-7xl space-y-20 px-6">
          <div>
            <h2 className="font-display text-4xl leading-tight text-bone md:text-5xl">
              Louisiana <span className="text-bio">parishes</span>
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {louisiana.map((p) => (
                <Link
                  key={p.slug}
                  href={`/service-area/${p.slug}`}
                  className="wet-glass group flex items-center justify-between rounded-2xl px-6 py-5"
                >
                  <div>
                    <p className="font-display text-2xl text-bone">{p.nameDisplay}</p>
                    <p className="mt-1 text-xs uppercase tracking-widest text-bone-dim/70">
                      Seat: {p.seat}
                    </p>
                  </div>
                  <span className="text-bio transition-transform group-hover:translate-x-1">→</span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-4xl leading-tight text-bone md:text-5xl">
              Southeast Texas <span className="text-bio">counties</span>
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {texas.map((p) => (
                <Link
                  key={p.slug}
                  href={`/service-area/${p.slug}`}
                  className="wet-glass group flex items-center justify-between rounded-2xl px-6 py-5"
                >
                  <div>
                    <p className="font-display text-2xl text-bone">{p.nameDisplay}</p>
                    <p className="mt-1 text-xs uppercase tracking-widest text-bone-dim/70">
                      Seat: {p.seat}
                    </p>
                  </div>
                  <span className="text-bio transition-transform group-hover:translate-x-1">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTAWater />
    </>
  );
}
