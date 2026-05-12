export type Track = {
  id: "public-health" | "financial-literacy";
  label: string;
  headline: string;
  summary: string;
  outcomes: string[];
  services: string[];
};

export type CaseStudy = {
  title: string;
  context: string;
  method: string;
  evidence: string;
  outcome: string;
  url?: string;
};

export type Platform = {
  name: string;
  description: string;
  audience: string;
  impact: string;
  url: string;
  links?: {
    label: string;
    url: string;
  }[];
};

export type Book = {
  series: string;
  title: string;
  description: string;
  url: string;
};

export const profile = {
  name: "Dr. Samuel I. Onwubiko",
  shortName: "Dr. Sam",
  credentials: "MD, MPH, MBA",
  location: "Baltimore, Maryland",
  email: "samuelonwubiko22@gmail.com",
  phone: "443-527-7545",
  linkedin: "https://www.linkedin.com/in/samuel-onwubiko",
  hero:
    "MD. MPH. MBA. Three degrees. One mission: helping people and systems make healthier decisions.",
  bio:
    "I work where public health, health economics, evaluation, and financial stability meet. My work helps organizations understand what is working, what it costs, what outcomes are changing, and how to communicate impact in a way people can act on.",
  cv: "/downloads/Dr_Samuel_I_Onwubiko_CV.pdf",
  portfolio: "/downloads/Dr_Samuel_I_Onwubiko_Health_Economics_Evaluation_Portfolio.pdf"
};

export const tracks: Track[] = [
  {
    id: "public-health",
    label: "Public Health Partner",
    headline: "Health economics, evaluation, dashboards, and decision-ready evidence.",
    summary:
      "For public health agencies, nonprofits, healthcare organizations, funders, and community programs that need practical evidence instead of reports that sit on a shelf.",
    outcomes: [
      "Grant and IRB operations at Johns Hopkins School of Medicine",
      "Health economics, cost analysis, budget impact, and ROI framing",
      "Evaluation plans, logic models, KPI dashboards, and funder reports"
    ],
    services: [
      "Evaluation plans and logic models",
      "Performance measurement and KPI dashboards",
      "Cost analysis and budget-to-outcome reviews",
      "Survey and qualitative data analysis",
      "Funder-ready reports and presentations"
    ]
  },
  {
    id: "financial-literacy",
    label: "Financial Literacy Visitor",
    headline: "Financial literacy as preventive health and life stability.",
    summary:
      "For individuals, families, professionals, and organizations that want practical financial education connected to health, protection, stability, and long-term wellbeing.",
    outcomes: [
      "Financial education built around economic stability as a social determinant of health",
      "Life insurance education series focused on protection, planning, and generational wealth",
      "Practical guidance for saving, health-related expenses, insurance, and structured decisions"
    ],
    services: [
      "Financial habit education",
      "Health expense planning",
      "Insurance and protection education",
      "Life insurance literacy",
      "Family and professional financial wellness sessions"
    ]
  }
];

export const evidence = [
  {
    label: "Grant and research operations",
    proof:
      "Manages grant timelines, submissions, progress reports, renewals, IRB processes, manuscripts, and literature reviews at Johns Hopkins School of Medicine."
  },
  {
    label: "Evaluation dashboard delivery",
    proof:
      "Developed a funder-ready digital reporting system for a Baltimore City Health Department-funded sexual health ambassador program."
  },
  {
    label: "Cost savings",
    proof:
      "Implemented cost-control measures for a USAID-funded drug distribution project, saving approximately $1M annually without compromising care."
  },
  {
    label: "Treatment access",
    proof:
      "Directed regional HIV treatment access work across 35 hospitals, reaching 20,670 patients and improving coverage by 96%."
  },
  {
    label: "COVID-19 response",
    proof:
      "Supported investigations for more than 12,200 contacts and helped optimize sample collection and vaccine access planning."
  },
  {
    label: "PrEP implementation research",
    proof:
      "Supported primary research expanding PrEP access across approximately 220 community pharmacies."
  }
];

export const caseStudies: CaseStudy[] = [
  {
    title: "Drug distribution cost savings",
    context:
      "A USAID-funded drug distribution project faced waste, stockout risk, and limited facility-level visibility.",
    method:
      "Mapped the distribution pathway, reviewed inventory and service data, and introduced clearer monitoring and follow-up routines.",
    evidence:
      "Cost-control measures saved approximately $1M annually while preserving patient care quality.",
    outcome:
      "A more accountable system for seeing risks early, protecting resources, and reducing avoidable disruption."
  },
  {
    title: "HIV treatment access across 35 hospitals",
    context:
      "A regional HIV program needed stronger treatment access, performance monitoring, and operational efficiency.",
    method:
      "Used coverage analysis, KPIs, real-world evidence, budgeting, and operational improvement routines.",
    evidence:
      "Reached 20,670 patients, improved coverage by 96%, and reduced operational costs by 15%.",
    outcome:
      "A treatment-access strategy that connected performance evidence with everyday management decisions."
  },
  {
    title: "COVID-19 response and vaccine access",
    context:
      "Public health teams needed rapid contact tracing, sample collection, community risk communication, and vaccine access planning.",
    method:
      "Led epidemiological investigations, sample-site clusterization, facility mapping, and community gatekeeper engagement.",
    evidence:
      "Supported more than 12,200 contact investigations and helped improve sample flow and vaccine access planning.",
    outcome:
      "A faster, more targeted response approach for underserved populations."
  },
  {
    title: "PrEP access through community pharmacies",
    context:
      "U.S.-based research explored how community pharmacies can support expanded PrEP access and reimbursement pathways.",
    method:
      "Supported primary research, literature reviews, implementation analysis, and stakeholder-facing summaries.",
    evidence:
      "Contributed to work across approximately 220 community pharmacies and CROI 2025 dissemination.",
    outcome:
      "Evidence to support implementation, payment, scale-up, and sustainability questions."
  },
  {
    title: "Sexual health ambassador evaluation dashboard",
    url: "https://ambassador-evaluation-dashboard.vercel.app/",
    context:
      "A Baltimore City Health Department-funded program needed a clearer way to show activity, outcomes, and learning.",
    method:
      "Transformed multi-source evaluation data into a privacy-conscious public reporting system with visual analytics.",
    evidence:
      "Built a funder-ready evaluation dashboard for planning, reporting, and future costing decisions.",
    outcome:
      "A more visual and useful evaluation product for program improvement and communication."
  }
];

export const platforms: Platform[] = [
  {
    name: "Health Economics & Evaluation Studio",
    description:
      "A future home for evaluation plans, dashboards, cost analysis templates, and decision-ready reporting tools.",
    audience: "Public health teams and nonprofit program leaders",
    impact: "Turns program data into planning, funding, and improvement evidence.",
    url: "#"
  },
  {
    name: "Financial Literacy as Preventive Health",
    description:
      "A user-friendly financial education tools and platform to help everyday individual to plan financially by first understanding their income and expenses using the Free Financial Snapshot. Built Mortgage Amortization Calculator to help home owners save tremendously in interest payment.",
    audience: "Individuals, families, professionals, and community groups",
    impact: "Frames economic stability as part of practical health protection.",
    url: "https://businessdecodellc.com/financial-snapshot",
    links: [
      {
        label: "Free Financial Snapshot",
        url: "https://businessdecodellc.com/financial-snapshot"
      },
      {
        label: "Mortgage Amortization Calculator",
        url: "https://businessdecodellc.com/mortgage-amortization-calculator"
      }
    ]
  },
  {
    name: "Just Life Insurance Education",
    description:
      "A book and education platform explaining legitimate ways life insurance can support protection, planning, and wealth transfer.",
    audience: "Families, homeowners, business owners, and financial learners",
    impact: "Makes life insurance concepts easier to understand and apply responsibly.",
    url: "https://businessdecodellc.com/digital-products"
  },
  {
    name: "Interactive Evaluation Dashboard Gallery",
    description:
      "A showcase for public health dashboards, funder-ready reporting systems, and privacy-conscious public data presentation.",
    audience: "Funders, agencies, evaluators, and program teams",
    impact: "Demonstrates how evaluation can become visual, practical, and useful.",
    url: "https://ambassador-evaluation-dashboard.vercel.app/",
    links: [
      {
        label: "Ambassador-evaluation Dashboard",
        url: "https://ambassador-evaluation-dashboard.vercel.app/"
      }
    ]
  }
];

export const books: Book[] = [
  {
    series: "Series 101",
    title: "How to Use Life Insurance to Protect Your Mortgage",
    description:
      "Protects a family home by connecting mortgage responsibility with practical coverage planning.",
    url: "https://businessdecodellc.com/digital-products"
  },
  {
    series: "Series 102",
    title: "How to Use Life Insurance for College Funding",
    description:
      "Explains how families can think about education funding and long-term protection together.",
    url: "https://businessdecodellc.com/digital-products"
  },
  {
    series: "Series 103",
    title: "How to Use Life Insurance to Raise Capital for Business",
    description:
      "Introduces business owners to protection-minded planning and capital strategy concepts.",
    url: "https://businessdecodellc.com/digital-products"
  },
  {
    series: "Series 104",
    title: "How to Use Life Insurance to Save on Taxes",
    description:
      "Frames tax-aware planning in plain language for responsible financial education.",
    url: "https://businessdecodellc.com/digital-products"
  },
  {
    series: "Series 105",
    title: "How to Use Life Insurance for Lifetime Income",
    description:
      "Explores income planning, protection, and long-term stability through life insurance literacy.",
    url: "https://businessdecodellc.com/digital-products"
  },
  {
    series: "Series 106",
    title: "How to Use Life Insurance to Protect Your Assets",
    description:
      "Shows how asset protection can be discussed as part of family financial resilience.",
    url: "https://businessdecodellc.com/digital-products"
  },
  {
    series: "Series 107",
    title: "How to Create a Million-Dollar Baby",
    description:
      "Presents early planning and generational financial thinking in accessible language.",
    url: "https://businessdecodellc.com/digital-products"
  },
  {
    series: "Series 108",
    title: "How to Transfer Generational Wealth",
    description:
      "Connects family legacy, protection, and wealth transfer education.",
    url: "https://businessdecodellc.com/digital-products"
  },
  {
    series: "Series 109",
    title: "How to Become Your Own Bank",
    description:
      "Explains banking-style concepts and personal capital control through a literacy lens.",
    url: "https://businessdecodellc.com/digital-products"
  },
  {
    series: "Series 110",
    title: "How to Use Life Insurance for Living Benefits",
    description:
      "Highlights how protection can matter during life, not only after death.",
    url: "https://businessdecodellc.com/digital-products"
  }
];

export const toolkit = [
  "Evaluation plans and logic models",
  "Cost analysis and budget-to-outcome reviews",
  "Budget impact and return-on-investment framing",
  "Outcome measurement and KPI dashboard design",
  "Survey and qualitative data analysis",
  "Funder-ready reports and presentations",
  "Program improvement recommendations",
  "Health economics evidence synthesis"
];

export const timeline = [
  {
    years: "2016-2018",
    title: "Analytics, forecasting, and HIV program performance",
    description:
      "Built practical data and forecasting habits through implementation-focused public health work."
  },
  {
    years: "2018-2021",
    title: "Cost control and USAID-funded program improvement",
    description:
      "Focused on distribution systems, workforce adaptability, implementation monitoring, and savings."
  },
  {
    years: "2020-2021",
    title: "COVID-19 response and access planning",
    description:
      "Supported epidemiological investigations, sample-site planning, vaccine access, and community communication."
  },
  {
    years: "2021-2023",
    title: "Regional HIV treatment access and budgeting",
    description:
      "Led multi-hospital treatment access work with KPI monitoring, budgeting, and real-world evidence."
  },
  {
    years: "2023-2025",
    title: "Johns Hopkins research and PrEP implementation",
    description:
      "Supported U.S.-based implementation research, literature reviews, analysis, and stakeholder communication."
  },
  {
    years: "2025-present",
    title: "Research operations, grants, IRB, dashboards, and dissemination",
    description:
      "Manages research operations and builds evaluation products that are useful to funders, teams, and communities."
  }
];
