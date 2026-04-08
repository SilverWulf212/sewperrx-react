import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ServiceGrid } from "@/components/sections/service-grid";
import { CTAWater } from "@/components/sections/cta-water";
import { GrainOverlay } from "@/components/water/grain-overlay";
import { BreadcrumbLd } from "@/components/seo/json-ld";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Liquid Sewper Rx delivery, lagoon desludging, CAFO odor control, grease trap remediation, hydrocarbon bioremediation, and bio-logs across South Louisiana and Southeast Texas.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbLd
        items={[
          { name: "Home", url: site.url },
          { name: "Services", url: `${site.url}/services` },
        ]}
      />

      <section className="relative overflow-hidden bg-abyss pb-16 pt-40 lg:pt-52">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <p className="eyebrow mb-6">WHAT WE DO</p>
          <h1 className="font-display text-6xl leading-[0.92] text-bone md:text-7xl lg:text-8xl">
            Six services. <span className="italic text-bio">One playbook.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-bone-dim/85">
            We deliver liquid Sewper Rx, profile your lagoon with sonar, and stay involved until the numbers move. South Louisiana and Southeast Texas.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[var(--color-abyss-deep,#060d18)] py-24">
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <ServiceGrid services={services} />
        </div>
      </section>

      <CTAWater />
    </>
  );
}
