export type ComparisonRow = {
  metric: string
  sewperRx: string
  dredging: string
  chemical: string
  sewperRxWins?: boolean
}

export type Comparison = {
  title: string
  columns: { sewperRx: string; dredging: string; chemical: string }
  rows: ComparisonRow[]
}

export const sewperRxVsAlternatives: Comparison = {
  title: "Sewper Rx vs. the alternatives",
  columns: {
    sewperRx: "Sewper Rx",
    dredging: "Mechanical Dredging",
    chemical: "Chemical Odor Masking",
  },
  rows: [
    {
      metric: "Sludge reduction",
      sewperRx: "80–90% in place",
      dredging: "100% removed (one-time)",
      chemical: "0% — odor only",
      sewperRxWins: true,
    },
    {
      metric: "Cost (relative)",
      sewperRx: "$",
      dredging: "$$$$",
      chemical: "$$",
      sewperRxWins: true,
    },
    {
      metric: "Timeline to results",
      sewperRx: "24–72 hours for odor; 30–180 days for sludge",
      dredging: "Days to weeks of mechanical work",
      chemical: "Hours, while chemical lasts",
    },
    {
      metric: "Plant downtime",
      sewperRx: "None — applied during normal operation",
      dredging: "Significant — basin must be drained",
      chemical: "None",
      sewperRxWins: true,
    },
    {
      metric: "Recurring vs one-time",
      sewperRx: "Once every 30–180 days",
      dredging: "Years between cycles",
      chemical: "Continuous, daily/weekly",
      sewperRxWins: true,
    },
    {
      metric: "Environmental impact",
      sewperRx: "Non-toxic, pathogen-free, no waste",
      dredging: "Hauling tonnage to landfill",
      chemical: "Synthetic chemical residue",
      sewperRxWins: true,
    },
    {
      metric: "Aeration savings",
      sewperRx: "Minimum 20% reduction",
      dredging: "None",
      chemical: "None",
      sewperRxWins: true,
    },
    {
      metric: "Disruption to operations",
      sewperRx: "None — background process",
      dredging: "Major — equipment + crews onsite",
      chemical: "Low",
      sewperRxWins: true,
    },
  ],
}
