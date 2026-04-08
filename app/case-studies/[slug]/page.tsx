import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { caseStudies } from "@/content/case-studies";
import { site } from "@/content/site";
import { GrainOverlay } from "@/components/water/grain-overlay";
import { CTAWater } from "@/components/sections/cta-water";
import { CaseStudySidebar } from "@/components/sections/case-study-sidebar";
import { ArticleLd, BreadcrumbLd } from "@/components/seo/json-ld";
import { RippleButton } from "@/components/water/ripple-button";
import { ScrollProgress } from "@/components/water/scroll-progress";

type Params = { slug: string };
type Props = { params: Promise<Params> };

export async function generateStaticParams(): Promise<Params[]> {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) return {};
  return buildMetadata({
    title: cs.title,
    description: cs.metaDescription,
    path: `/case-studies/${slug}`,
    image: cs.image,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  return (
    <>
      <ScrollProgress />
      <ArticleLd caseStudy={cs} />
      <BreadcrumbLd
        items={[
          { name: "Home", url: site.url },
          { name: "Case Studies", url: `${site.url}/case-studies` },
          { name: cs.title, url: `${site.url}/case-studies/${cs.slug}` },
        ]}
      />

      <section className="relative overflow-x-clip bg-abyss pb-24 pt-40 lg:pt-52">
        <Image
          src={cs.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-abyss/60 via-abyss/85 to-abyss"
        />
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <p className="eyebrow mb-6">FIELD RECORD · {cs.year || "ON FILE"}</p>
          <h1 className="font-display text-4xl leading-[0.95] text-bone sm:text-5xl md:text-6xl lg:text-7xl">
            {cs.h1}
          </h1>
          <p
            className="mt-6 text-sm uppercase tracking-widest text-bone-dim/70"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            {cs.client} · {cs.location}
          </p>
        </div>
      </section>

      <article className="relative overflow-hidden bg-[var(--color-abyss-deep,#060d18)] py-24 lg:py-32">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Sidebar with key metrics — only renders when present */}
            {cs.keyMetrics && cs.keyMetrics.length > 0 ? (
              <div className="lg:col-span-4 lg:order-2">
                <CaseStudySidebar metrics={cs.keyMetrics} />
              </div>
            ) : null}

            {/* Body */}
            <div
              className={
                cs.keyMetrics && cs.keyMetrics.length > 0
                  ? "space-y-12 lg:col-span-8 lg:order-1"
                  : "mx-auto max-w-3xl space-y-12 lg:col-span-12"
              }
            >
              <p className="font-display text-2xl italic leading-relaxed text-bone md:text-3xl">
                {cs.summary}
              </p>

              <section>
                <p className="eyebrow mb-3">BACKGROUND</p>
                <p className="text-lg leading-relaxed text-bone-dim/85">{cs.background}</p>
              </section>

              <section>
                <p className="eyebrow mb-3">CHALLENGE</p>
                <p className="text-lg leading-relaxed text-bone-dim/85">{cs.challenge}</p>
              </section>

              <section>
                <p className="eyebrow mb-3">SOLUTION</p>
                <p className="text-lg leading-relaxed text-bone-dim/85">{cs.solution}</p>
              </section>

              <section>
                <p className="eyebrow mb-3">RESULT</p>
                <p className="text-lg leading-relaxed text-bone-dim/85">{cs.result}</p>
              </section>

              {cs.sections?.map((sec, i) => (
                <section key={i}>
                  <h2 className="font-display text-3xl leading-tight text-bone md:text-4xl">
                    {sec.heading}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-bone-dim/85">{sec.body}</p>
                </section>
              ))}

              <div className="border-t border-bone/10 pt-10">
                <p className="text-sm text-bone-dim/70">Run a similar test at your plant?</p>
                <div className="mt-4">
                  <RippleButton asChild>
                    <a href={`mailto:${site.email}?subject=${encodeURIComponent('Field test inquiry')}`}>
                      Talk to Matt
                    </a>
                  </RippleButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <CTAWater />
    </>
  );
}
