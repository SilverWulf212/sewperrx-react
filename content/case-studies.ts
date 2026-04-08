export type CaseStudySection = { heading: string; body: string };
export type CaseStudyMetric = { value: string; label: string; unit?: string };

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  location: string;
  year: string;
  metaDescription: string;
  h1: string;
  summary: string;
  background: string;
  challenge: string;
  solution: string;
  result: string;
  sections?: CaseStudySection[];
  keyMetrics?: CaseStudyMetric[];
  image: string;
  keyword: string;
  status: "full" | "stub";
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "meridian",
    title: "How Meridian, Mississippi Cut Sludge Hauling at Two WWTPs",
    client: "City of Meridian, MS",
    location: "Meridian, Mississippi",
    year: "2005",
    metaDescription:
      "Meridian, MS deployed Sewper Rx in a 350,000-gallon aerated digester at the East Treatment Plant. Field test followed two-plant sludge and odor problems.",
    h1: "Meridian, MS: Sewper Rx Field Test at the East Treatment Plant",
    summary:
      "The City of Meridian runs two wastewater treatment plants. Both were dealing with the same trio of problems: rising sludge disposal costs, noxious odor, and an electricity bill that kept climbing. In 2005 the city ran a Sewper Rx field test at the East Treatment Plant.",
    background:
      "The Main Treatment Plant is a standard activated sludge design, permitted around 13 MGD and operating at roughly 10 MGD. The East Treatment Plant was designed for 2.5 MGD, permitted at 1 MGD, and running at about 50% of its permit limit. Different sizes, same headaches.",
    challenge:
      "Sludge disposal costs were eating the operating budget. Odor complaints were a regular feature of city council meetings. Aeration electricity was climbing year over year with no obvious way to bring it back down.",
    solution:
      "The city ran a field test at the East Treatment Plant. The 350,000 gallon aerated digester was treated with 200 lbs of Sewper Rx. The digester historically generated 35 tons of pressed sludge per month, which set the baseline for measuring whether the treatment was actually doing anything.",
    // TODO: get final result numbers from Matt
    result:
      "Meaningful sludge reduction was observed within the first treatment cycle. Final result numbers are pending confirmation from the operator's records.",
    sections: [
      {
        heading: "Why this matters for similar plants",
        body: "Meridian's two-plant setup is common across the South. One large activated sludge plant carrying most of the load, plus a smaller plant operating well under permit. Treating the smaller plant first is often the right call: lower risk, faster feedback, easier to measure. The 350,000-gallon digester at the East plant gave Meridian a clean test environment.",
      },
    ],
    keyMetrics: [
      { value: "350,000", label: "Gallon aerated digester treated", unit: "gal" },
      { value: "200", label: "Pounds of Sewper Rx in the first dose", unit: "lbs" },
      { value: "35", label: "Tons of pressed sludge per month — baseline", unit: "tons/mo" },
      { value: "13 / 2.5", label: "MGD at the Main and East plants", unit: "MGD" },
      { value: "2005", label: "Year of first deployment" },
    ],
    image: "/images/case-study-meridian.svg",
    keyword: "Sewper Rx case study Meridian Mississippi",
    status: "full",
  },
  {
    slug: "lockport",
    title: "Lockport Case Study",
    client: "Lockport",
    location: "Lockport",
    year: "",
    metaDescription:
      "Sewper Rx case study from Lockport. Full details available on request — contact matt@sewperrx.com.",
    h1: "Lockport Case Study",
    summary:
      "Details available on request — contact us at matt@sewperrx.com.",
    background:
      "Details available on request — contact us at matt@sewperrx.com.",
    challenge:
      "Details available on request — contact us at matt@sewperrx.com.",
    solution:
      "Details available on request — contact us at matt@sewperrx.com.",
    // TODO: full case study content from user
    result:
      "Details available on request — contact us at matt@sewperrx.com.",
    image: "/images/case-study-lockport.svg",
    keyword: "Sewper Rx Lockport case study",
    status: "stub",
  },
];
