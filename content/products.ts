export type ProductSpec = { label: string; value: string };
export type ProductSection = { heading: string; body: string };

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  metaDescription: string;
  h1: string;
  intro: string;
  bullets: string[];
  specs: ProductSpec[];
  sections: ProductSection[];
  image: string;
  keyword: string;
};

export const products: Product[] = [
  {
    slug: "sewper-rx",
    name: "Sewper Rx",
    tagline: "Patented bacteria that eats sludge and kills odor.",
    metaDescription:
      "Sewper Rx is a patented bio-augmentation treatment that cuts wastewater sludge 80–90% and clears odors in 24–72 hours. Patent #6884351.",
    h1: "Sewper Rx: Patented Bio-Augmentation for Wastewater",
    intro:
      "Sewper Rx is a patented bio-augmentation product for wastewater treatment. It combines a polymicrobial blend of ecologically engineered bacteria with enzymes and nutrients that go to work the moment they hit the water. Operators apply it once every 30 to 180 days. Sludge drops 80–90%. Odors fade in 24–72 hours. The bacteria population doubles every 24 minutes, so a single dose keeps working long after the truck pulls away from the plant.",
    bullets: [
      "Patent #6884351",
      "Cuts sludge and biosolids 80–90%",
      "Eliminates odors in 24–72 hours",
      "Applied once every 30 to 180 days, not daily or weekly",
      "CFU population doubles every 24 minutes",
      "Increases plant capacity up to 50% beyond design specs",
      "Up to 300% ROI from reduced hauling costs",
      "Minimum 20% reduction in aeration costs",
      "Granular form ships with a 1-year shelf life",
      "Non-toxic, pathogen-free, environmentally safe",
    ],
    specs: [
      { label: "Patent", value: "US #6884351" },
      { label: "Form", value: "Granular (1-year shelf life) or liquid" },
      { label: "Dosing interval", value: "Every 30 to 180 days" },
      { label: "Sludge reduction", value: "80–90%" },
      { label: "Odor knockdown", value: "24–72 hours" },
      { label: "Capacity gain", value: "Up to 50% over design" },
      { label: "Aeration savings", value: "20% minimum" },
      { label: "ROI", value: "Up to 300%" },
      { label: "Manufacturer", value: "Reliant Water Technologies, New Orleans LA" },
    ],
    sections: [
      {
        heading: "What's actually in the bag",
        body: "Sewper Rx is a polymicrobial blend of ecologically engineered bacteria, enzymes, and nutrients. The strains are matched to the work that has to happen inside a wastewater plant: breaking down fats, oils, grease, and the proteins that drive odor and sludge buildup. The bacteria are produced through an anhydrobiotic engineering process, which means they survive being dried into a stable granular form. Add water and they wake up hungry.",
      },
      {
        heading: "How it works at the plant",
        body: "An operator drops the dose into a digester, a clarifier, a lagoon, or directly into a lift station. Within minutes the population begins doubling on a 24-minute clock. The bacteria settle into the existing biomass and start out-competing the weaker bugs that let solids pile up. Within a few weeks most plants see thinner sludge blankets, lower BOD numbers, and a noticeable drop in the smell coming off the headworks.",
      },
      {
        heading: "Why operators come back",
        body: "Sludge hauling is expensive. Aeration is expensive. Odor complaints are worse than both. Sewper Rx hits all three at once. Up to 300% ROI on hauling alone. A 20% floor on aeration savings. Capacity gains up to 50% over the original design specs, which means a permitted 10 MGD plant can absorb load it was never built to handle. The product is non-toxic, pathogen-free, and safe to release into the environment.",
      },
      {
        heading: "Application and shipping",
        body: "Granular Sewper Rx ships in standard pails with a one-year shelf life. No special equipment, no metering pumps, no heated tanks. An operator can apply it without retraining the crew. Liquid Sewper Rx is available on request through our delivery service across South Louisiana and Southeast Texas. Call 337-981-1860 or email matt@sewperrx.com to set up a treatment plan.",
      },
    ],
    image: "/images/product-sewper-rx.svg",
    keyword: "Sewper Rx bio-augmentation",
  },
  {
    slug: "lagoon-master",
    name: "LAGOON MASTER",
    tagline: "Sludge-activating aerator that defers dredging indefinitely.",
    metaDescription:
      "LAGOON MASTER is a 4 HP sludge-activating aerator that covers 1–5 acres per unit and cuts aeration costs up to 80%. Built for wastewater lagoons.",
    h1: "LAGOON MASTER Sludge-Activating Aerator",
    intro:
      "LAGOON MASTER is a sludge-activating aerator built for wastewater lagoons that have stopped pulling their weight. Each unit runs a 4 HP (3 kW) motor and treats 1 to 5 acres depending on water depth. It mixes the column from top to bottom, oxidizes trapped waste gases, and feeds oxygen to the bacteria already digesting organic solids on the bottom. Most operators see aeration costs fall up to 80%. Mechanical dredging gets pushed off the schedule indefinitely.",
    bullets: [
      "4 HP (3 kW) per unit",
      "Covers 1 to 5 acres depending on depth",
      "Up to 80% reduction in aeration costs",
      "Eliminates organic solids through microbial digestion",
      "Vertical mixing oxidizes trapped waste gases",
      "Defers mechanical dredging indefinitely",
      "Two configurations: V1 with onboard blowers, V2 with onshore blowers",
    ],
    specs: [
      { label: "Motor", value: "4 HP / 3 kW per unit" },
      { label: "Coverage", value: "1–5 acres per unit" },
      { label: "Aeration savings", value: "Up to 80%" },
      { label: "Configurations", value: "V1 onboard blowers, V2 onshore blowers" },
    ],
    sections: [
      {
        heading: "Why it works",
        body: "Most lagoon problems start at the bottom. Solids accumulate, anaerobic zones build up, and gas pockets get trapped under the sludge blanket. LAGOON MASTER pulls water from the bottom and lifts it through a vertical mixing column. Trapped methane and hydrogen sulfide get oxidized on the way up. The bacteria living in the sludge get the oxygen they need to digest what's down there. Over time, the blanket shrinks instead of growing.",
      },
      {
        heading: "Two configurations",
        body: "V1 mounts the blowers directly on the floating unit. V2 places the blowers onshore and pipes the air out to the unit. Choose based on lagoon access, electrical service, and how much maintenance traffic the operator wants to put on the water.",
      },
    ],
    image: "/images/product-lagoon-master.svg",
    keyword: "lagoon aerator sludge reduction",
  },
  {
    slug: "lagoon-commander",
    name: "LAGOON COMMANDER",
    tagline: "Pond and lagoon mixer with full-body circulation in 30 minutes.",
    metaDescription:
      "LAGOON COMMANDER is a 1–3 HP regenerative blower mixer that circulates 17 acre-feet per unit and starts moving water within 30 minutes of startup.",
    h1: "LAGOON COMMANDER Pond and Lagoon Mixer",
    intro:
      "LAGOON COMMANDER is a pond and lagoon mixer that uses a 1–3 HP (2.2 kW) regenerative blower to circulate the entire body of water. One unit covers 17 acre-feet. Within 30 minutes of startup the whole pond is moving. That kind of circulation breaks the stratification that lets algal blooms form, keeps dissolved oxygen distributed, and stops the dead zones that show up in standing water under 20 feet deep.",
    bullets: [
      "1–3 HP (2.2 kW) regenerative blower",
      "17 acre-feet of coverage per unit",
      "Designed for water under 20 feet deep",
      "Entire body of water circulating within 30 minutes of startup",
      "Reduces algal blooms",
    ],
    specs: [
      { label: "Motor", value: "1–3 HP / 2.2 kW regenerative blower" },
      { label: "Coverage", value: "17 acre-feet per unit" },
      { label: "Max depth", value: "Less than 20 ft" },
      { label: "Time to full circulation", value: "30 minutes from startup" },
    ],
    sections: [
      {
        heading: "Built for shallow water",
        body: "LAGOON COMMANDER is sized for ponds and lagoons under 20 feet deep, where stratification and algae are the usual headaches. The regenerative blower pushes air through a diffuser pattern that sets the entire water column in motion fast. Operators see clearer water within days and fewer complaints from neighbors who used to call about the smell.",
      },
    ],
    image: "/images/product-lagoon-commander.svg",
    keyword: "lagoon mixer algal bloom",
  },
  {
    slug: "wet-well-wizard",
    name: "WET WELL WIZARD",
    tagline: "Aeration tube that kills lift station odor and FOG.",
    metaDescription:
      "WET WELL WIZARD is a patent-pending aeration tube for collection system lift stations. Stops H2S corrosion and emulsifies FOG before it solidifies.",
    h1: "WET WELL WIZARD Lift Station Aeration",
    intro:
      "WET WELL WIZARD is a patent-pending aeration tube built for collection system lift stations. The wet well is where odor problems start and where fats, oils, and grease turn into the kind of mass that has to be cut out with a saw. WET WELL WIZARD runs continuous aeration through the well. That single change emulsifies FOG before it solidifies and stops hydrogen sulfide from forming, which is the gas that eats concrete and corrodes piping.",
    bullets: [
      "Patent-pending aeration tube",
      "Built for collection system lift stations",
      "Eliminates odor at the source",
      "Emulsifies FOG before it becomes a solid mass",
      "Prevents H2S formation",
      "Protects piping and concrete from sulfide corrosion",
    ],
    specs: [
      { label: "Status", value: "Patent pending" },
      { label: "Application", value: "Collection system lift stations" },
      { label: "Targets", value: "Odor, FOG, H2S corrosion" },
    ],
    sections: [
      {
        heading: "Why H2S matters",
        body: "Hydrogen sulfide is what gives a wet well its rotten-egg smell, but the smell is the small problem. H2S converts to sulfuric acid on the inside walls of the manhole and the piping above the water line. That's how a 30-year concrete structure turns into a 10-year structure. WET WELL WIZARD keeps oxygen in the well, which keeps the bacteria aerobic, which stops H2S from forming in the first place.",
      },
      {
        heading: "FOG before it sets",
        body: "Continuous aeration keeps fats, oils, and grease emulsified in the water column instead of letting them rise and harden into a cap. Operators stop scheduling emergency cuts. Pumps stop binding. The lift station runs like the design called for.",
      },
    ],
    image: "/images/product-wet-well-wizard.svg",
    keyword: "lift station FOG odor control",
  },
  {
    slug: "scout-hydro-profiling",
    name: "SCOUT Hydro Profiling System",
    tagline: "Sub-hour sonar survey for lagoons, ponds, and lakes.",
    metaDescription:
      "SCOUT Hydro Profiling uses Navy-derived sonar and GPS+GLONASS positioning to measure sludge and free water volume in under an hour onsite.",
    h1: "SCOUT Hydro Profiling System",
    intro:
      "SCOUT is a shallow water survey system for lagoons, ponds, and lakes. The sonar technology comes from US Navy deep-sea exploration work, scaled down for shallow industrial water. Onboard GPS and GLONASS positioning let one operator complete a full survey in under an hour. The deliverable is a profile of sludge volume and free water volume, which is the data a plant manager needs before deciding whether to dredge, treat, or build new capacity.",
    bullets: [
      "Sonar technology derived from US Navy deep-sea exploration",
      "GPS and GLONASS positioning",
      "Onsite survey complete in under one hour",
      "Profile delivery within days",
      "Measures both sludge volume and free water volume",
    ],
    specs: [
      { label: "Survey time onsite", value: "Under one hour" },
      { label: "Positioning", value: "GPS + GLONASS" },
      { label: "Outputs", value: "Sludge volume, free water volume" },
      { label: "Sonar heritage", value: "US Navy deep-sea exploration" },
    ],
    sections: [
      {
        heading: "Why a survey first",
        body: "Most lagoon decisions get made on guesses. Operators know the lagoon is slow, but nobody knows how much sludge is actually down there or where it's piled up. SCOUT puts numbers on the problem. With a real profile in hand, the choice between treatment and dredging stops being a debate.",
      },
    ],
    image: "/images/product-scout.svg",
    keyword: "lagoon sludge survey sonar",
  },
];
