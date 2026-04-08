// NOTE: The services marked "Service overview" below (desludge, cafo, grease-trap,
// hydrocarbon, bio-logs) need user-provided detail before launch. The copy here is
// inferred from product information and a single line in the source material. Do
// not publish without Matt confirming specifics.

export type ServiceSpec = { label: string; value: string };
export type ServiceSection = { heading: string; body: string };

export type Service = {
  slug: string;
  name: string;
  tagline: string;
  metaDescription: string;
  h1: string;
  intro: string;
  bullets: string[];
  specs: ServiceSpec[];
  sections: ServiceSection[];
  image: string;
  keyword: string;
  status?: "full" | "overview";
};

export const services: Service[] = [
  {
    slug: "liquid-delivery",
    name: "Liquid Sewper Rx Delivery",
    tagline: "We bring the bacteria. You keep running the plant.",
    metaDescription:
      "Liquid Sewper Rx delivery for WWTPs, lagoons, lift stations, and collection systems across South Louisiana and Southeast Texas. Call 337-981-1860.",
    h1: "Liquid Sewper Rx Delivery Service",
    intro:
      "Environmental Associates of Louisiana brings liquid Sewper Rx straight to your wastewater plant, lagoon, lift station, or collection system. We dispense it on request. The liquid form has a 3 to 4 day shelf life, which is why we run a delivery service instead of leaving drums on a loading dock for the operator to figure out. Service area covers South Louisiana and Southeast Texas. One phone call gets a route scheduled.",
    bullets: [
      "Liquid Sewper Rx delivered and dispensed on request",
      "Service area: South Louisiana and Southeast Texas",
      "Liquid form: 3–4 day shelf life",
      "Granular form: 1+ year shelf life for plants that prefer to stock product",
      "Dispensing into WWTPs, wastewater lagoons, lift stations, and collection systems",
      "Used for plant treatment and river restoration projects",
    ],
    specs: [
      { label: "Form", value: "Liquid bacteria" },
      { label: "Liquid shelf life", value: "3–4 days" },
      { label: "Granular shelf life", value: "Over 1 year" },
      { label: "Service area", value: "South Louisiana, Southeast Texas" },
      { label: "Targets", value: "WWTPs, lagoons, lift stations, collection systems, river restoration" },
    ],
    sections: [
      {
        heading: "Why we deliver instead of ship",
        body: "Liquid Sewper Rx loses potency after 3 or 4 days. Shipping a drum across the country and waiting for the operator to dose it does not work. We run trucks through South Louisiana and Southeast Texas on a schedule built around when each plant needs its next dose. The bacteria hit the water alive and ready to multiply.",
      },
      {
        heading: "Where it goes",
        body: "Our crews dispense liquid Sewper Rx into wastewater treatment plants, aerated lagoons, collection system lift stations, and the headworks of facilities that have been fighting odor or sludge buildup for years. We also support river and waterway restoration projects where in-place bio-augmentation makes more sense than mechanical removal.",
      },
      {
        heading: "Granular when it fits better",
        body: "Some plants prefer to keep a stock of granular Sewper Rx on hand. The granular form has a one-year shelf life and an operator can apply it without any special equipment. We supply both. Call 337-981-1860 or email matt@sewperrx.com to figure out which one fits your operation.",
      },
    ],
    image: "/images/service-liquid-delivery.svg",
    keyword: "liquid bacteria wastewater delivery Louisiana",
    status: "full",
  },
  {
    slug: "desludge",
    name: "Lagoon Desludging",
    tagline: "Skip the dredge. Treat the sludge instead.",
    metaDescription:
      "Lagoon desludging using SCOUT sonar profiling, Sewper Rx bacteria, and LAGOON MASTER aerators. A treatment-first alternative to mechanical dredging.",
    h1: "Lagoon and Pond Desludging Service",
    intro:
      "Mechanical dredging is loud, expensive, and disruptive. Our desludging service starts with a SCOUT sonar profile so we know exactly how much sludge is in the lagoon and where it's sitting. From there we apply Sewper Rx and bring in LAGOON MASTER aerators to digest the solids in place. Operators get their freeboard back without shutting down or trucking material off site.",
    bullets: [
      "SCOUT sonar profiling before any work begins",
      "Sewper Rx bio-augmentation digests organic solids in place",
      "LAGOON MASTER aerators feed oxygen to the bottom of the lagoon",
      "No mechanical dredging, no haul-off",
      "Service overview — full details on request",
    ],
    specs: [
      { label: "Approach", value: "Profile, treat, aerate" },
      { label: "Equipment", value: "SCOUT, Sewper Rx, LAGOON MASTER" },
      { label: "Status", value: "Service overview — contact for scoping" },
    ],
    sections: [
      {
        heading: "How a project starts",
        body: "Every desludging job starts with a SCOUT survey. Without the profile, nobody knows whether the lagoon needs full treatment or a single corner cleaned up. With the profile in hand, we scope a treatment plan and a timeline. Email matt@sewperrx.com for a project quote.",
      },
    ],
    image: "/images/service-desludge.svg",
    keyword: "lagoon desludging Louisiana",
    status: "overview",
  },
  {
    slug: "cafo",
    name: "CAFO Lagoon Treatment",
    tagline: "Odor control and sludge reduction for animal feeding operations.",
    metaDescription:
      "Sewper Rx bio-augmentation for CAFO lagoons serving dairy, hog, and poultry operations. Cuts odor and sludge without changing the operator's routine.",
    h1: "CAFO Lagoon Treatment",
    intro:
      "Concentrated Animal Feeding Operations live and die by the lagoon. Dairy, hog, and poultry operators all face the same two problems: the smell carries, and the solids pile up faster than nature can break them down. Sewper Rx puts a working bacterial population into the lagoon that handles both. Less odor on the property line. Less sludge to deal with at the end of the season.",
    bullets: [
      "Treatment for dairy, hog, and poultry CAFO lagoons",
      "Cuts odor at the source",
      "Reduces sludge buildup over time",
      "Non-toxic and pathogen-free",
      "Service overview — full details on request",
    ],
    specs: [
      { label: "Targets", value: "Dairy, hog, poultry lagoons" },
      { label: "Product", value: "Sewper Rx bio-augmentation" },
      { label: "Status", value: "Service overview — contact for scoping" },
    ],
    sections: [
      {
        heading: "Talk to us about your operation",
        body: "Every CAFO is different. Lagoon size, herd count, and local regulator expectations all change the dosing plan. Call 337-981-1860 or email matt@sewperrx.com to walk through what your operation needs.",
      },
    ],
    image: "/images/service-cafo.svg",
    keyword: "CAFO lagoon odor control",
    status: "overview",
  },
  {
    slug: "grease-trap",
    name: "Grease Trap Remediation",
    tagline: "Bacteria that eat the FOG before the plumber has to.",
    metaDescription:
      "Restaurant and commercial grease trap remediation using Sewper Rx bacteria. Digests fats, oils, and grease so traps stop backing up.",
    h1: "Grease Trap Remediation",
    intro:
      "Restaurants and commercial kitchens fight the same battle every week: the grease trap fills up, the line backs up, and somebody pays a hauler to haul. Sewper Rx puts bacteria into the trap that digest fats, oils, and grease as they come in. Traps stay flowing longer. Pump-outs get spaced further apart. The kitchen stops smelling like the trap.",
    bullets: [
      "FOG digestion at the source",
      "Built for restaurant and commercial kitchen grease traps",
      "Reduces pump-out frequency",
      "Cuts odor coming off the trap",
      "Service overview — full details on request",
    ],
    specs: [
      { label: "Targets", value: "Restaurant and commercial grease traps" },
      { label: "Product", value: "Sewper Rx bacteria" },
      { label: "Status", value: "Service overview — contact for scoping" },
    ],
    sections: [
      {
        heading: "Get a dosing plan",
        body: "Trap size and kitchen volume determine the dose. Email matt@sewperrx.com with the basics and we'll write up a treatment schedule that matches the operation.",
      },
    ],
    image: "/images/service-grease-trap.svg",
    keyword: "grease trap bacteria FOG",
    status: "overview",
  },
  {
    slug: "hydrocarbon",
    name: "Hydrocarbon Bioremediation",
    tagline: "Bacteria that break down oil in water and soil.",
    metaDescription:
      "Bioremediation services for hydrocarbon-contaminated water and soil. Bacterial digestion of petroleum residues without excavation or chemical wash.",
    h1: "Hydrocarbon Bioremediation",
    intro:
      "Hydrocarbon spills and chronic contamination are stubborn problems. Excavation is expensive. Chemical washes create their own waste stream. Bioremediation puts microbes to work on the petroleum compounds directly. The bacteria break the long carbon chains down into water, carbon dioxide, and harmless residue. Site stays where it is. Cleanup happens in the ground or in the water column.",
    bullets: [
      "Bioremediation for contaminated water and soils",
      "Microbial breakdown of petroleum compounds",
      "No excavation required",
      "Non-toxic, environmentally safe",
      "Service overview — full details on request",
    ],
    specs: [
      { label: "Targets", value: "Hydrocarbon-contaminated water and soils" },
      { label: "Approach", value: "Microbial bioremediation" },
      { label: "Status", value: "Service overview — contact for scoping" },
    ],
    sections: [
      {
        heading: "Site scoping",
        body: "Every contaminated site needs a walk-through and a sample plan before treatment starts. Call 337-981-1860 to set up a scoping conversation.",
      },
    ],
    image: "/images/service-hydrocarbon.svg",
    keyword: "hydrocarbon bioremediation Louisiana",
    status: "overview",
  },
  {
    slug: "bio-logs",
    name: "Bio-Logs Sustained Dosing",
    tagline: "Slow-release bacterial logs for hands-off treatment.",
    metaDescription:
      "Slow-release bacterial bio-logs for sustained dosing of lift stations, ponds, and collection lines. Set it once, let the bacteria do the work.",
    h1: "Bio-Logs for Sustained Bacterial Dosing",
    intro:
      "Bio-logs are slow-release bacterial logs designed for sustained dosing in places where a treatment crew can't visit every week. Drop one into a lift station, a pond, or an upstream collection point. The log releases bacteria into the flow over time. Operators get continuous treatment without adding another item to the daily checklist.",
    bullets: [
      "Slow-release bacterial logs",
      "Sustained dosing for hands-off applications",
      "Built for lift stations, ponds, and collection lines",
      "Reduces need for repeat site visits",
      "Service overview — full details on request",
    ],
    specs: [
      { label: "Form", value: "Slow-release log" },
      { label: "Targets", value: "Lift stations, ponds, collection lines" },
      { label: "Status", value: "Service overview — contact for scoping" },
    ],
    sections: [
      {
        heading: "Sizing and placement",
        body: "Log size and placement depend on flow rate and the problem you're trying to solve. Email matt@sewperrx.com with the site details and we'll recommend a setup.",
      },
    ],
    image: "/images/service-bio-logs.svg",
    keyword: "bacterial bio-logs wastewater",
    status: "overview",
  },
];
