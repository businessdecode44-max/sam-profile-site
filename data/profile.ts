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
  credentials: "MBBS, MPH, MBA",
  location: "Baltimore, Maryland",
  email: "samuelonwubiko22@gmail.com",
  phone: "443-527-7545",
  linkedin: "https://www.linkedin.com/in/samuel-onwubiko",
  hero:
    "Better evidence. Stronger health systems.",
  bio:
    "I bring medical training, public health expertise, and business experience to research, program evaluation, and grant development across the United States and Africa. My focus: turning evidence into better funding decisions and healthier communities.",
  cv: "/downloads/Dr_Samuel_I_Onwubiko_CV.pdf?v=2026-10-21",
  portfolio: "/downloads/Dr_Samuel_I_Onwubiko_Health_Economics_Evaluation_Portfolio.pdf"
};

export const tracks: Track[] = [
  {
    id: "public-health",
    label: "Public Health Partner",
    headline: "Research that informs. Evaluation that improves. Funding that moves work forward.",
    summary:
      "For public health agencies, nonprofits, healthcare organizations, and funders seeking research, grant development, and evaluation grounded in community needs and measurable outcomes.",
    outcomes: [
      "Three competitive grants secured in one year, supporting nearly $500,000 in funding",
      "Research and grant operations at Johns Hopkins University School of Medicine",
      "Evaluation leadership across HIV/STI prevention, HPV vaccination, obesity prevention, and PrEP access"
    ],
    services: [
      "Grant writing and proposal development",
      "Monitoring, evaluation, and impact assessment",
      "Cost-effectiveness and budget impact analysis",
      "Mixed-methods research and evidence synthesis",
      "Performance dashboards and funder reporting"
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

export const impactStats = [
  { value: "3", label: "competitive grants in one year" },
  { value: "~$500K", label: "research & public health funding supported" },
  { value: "~$1M", label: "annual distribution cost savings" },
  { value: "35", label: "hospitals in HIV treatment program" }
];

export const communityOutcomes = [
  { value: "1,957", label: "community participants", target: "196% of target" },
  { value: "27", label: "educational sessions", target: "450% of target" },
  { value: "130", label: "PrEP referrals", target: "130% of target" }
];

export const evidence = [
  {
    label: "Competitive grant acquisition",
    category: "Funding",
    proof: "Secured three competitive grants within one year at RND Associates Global, supporting nearly $500,000 in research and public health funding."
  },
  {
    label: "Evaluation systems in practice",
    category: "Digital delivery",
    proof: "Designed and deployed an interactive evaluation dashboard and the EvalVision reporting platform to track program performance, outcomes, and implementation gaps."
  },
  {
    label: "Research and grant operations",
    category: "Research",
    proof: "Coordinates IRB compliance, grant submissions, funder reporting, renewals, evidence synthesis, and scientific publications at Johns Hopkins University School of Medicine."
  },
  {
    label: "Cancer screening and HPV vaccination",
    category: "Health equity",
    proof: "Advanced qualitative colorectal cancer screening research among Black immigrants and refugees and supported HPV vaccination implementation and evaluation at Morgan State University."
  },
  {
    label: "Approximately $1M saved annually",
    category: "Health economics",
    proof: "Implemented pharmaceutical distribution cost controls across two states under a USAID-funded program while maintaining patient care standards."
  },
  {
    label: "20,670 patients across 35 hospitals",
    category: "Health systems",
    proof: "Directed regional HIV treatment access strategies, increasing service coverage by 96% and contributing to a 15% reduction in operational costs."
  },
  {
    label: "80% shorter patient wait times",
    category: "Public health response",
    proof: "Led COVID-19 investigations involving more than 12,200 contacts and redesigned sample collection operations to reduce patient wait times."
  },
  {
    label: "Approximately 220 pharmacies",
    category: "Implementation science",
    proof: "Supported PrEP access research at Johns Hopkins, contributing implementation, reimbursement, and market-access evidence from community pharmacies."
  }
];

export const caseStudies: CaseStudy[] = [
  {
    title: "From funding opportunities to competitive awards",
    context: "Community health research and implementation programs needed funding aligned with their goals and partnerships.",
    method: "Assessed funding opportunities, developed strategic proposals, and coordinated partnerships at RND Associates Global.",
    evidence: "Secured three competitive grants within one year, supporting nearly $500,000 in research and public health funding.",
    outcome: "Funding to support community health research and public health implementation."
  },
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
    title: "COVID-19 response and faster sample collection",
    context:
      "Public health teams needed rapid contact investigations and more efficient sample collection operations.",
    method:
      "Led epidemiological investigations and redesigned sample collection operations.",
    evidence:
      "Investigated more than 12,200 COVID-19 contacts and reduced patient wait times by 80%.",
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
      "Evaluated a sexual health initiative reaching 1,957 community participants, delivering 27 educational sessions, and recording 130 PrEP referrals.",
    outcome:
      "A more visual and useful evaluation product for program improvement and communication."
  }
];

export const platforms: Platform[] = [
  {
    name: "EvalVision Public Health Reporting Platform",
    description:
      "A web-based reporting platform presenting evaluation outcomes, program achievements, implementation gaps, and performance evidence.",
    audience: "Funders, public health teams, and program leaders",
    impact: "Connects program delivery with clear, accessible evaluation evidence.",
    url: "https://ambassadors-to-promote-sexual-healt.vercel.app/"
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
    name: "Baltimore Sexual Health Ambassador Dashboard",
    description:
      "An interactive dashboard tracking public health indicators, community engagement, PrEP referrals, and progress against funded program targets.",
    audience: "Funders, agencies, evaluators, and program teams",
    impact: "Demonstrates how evaluation can become visual, practical, and useful.",
    url: "https://ambassador-evaluation-dashboard.vercel.app/",
    links: [
      {
        label: "Explore the evaluation dashboard",
        url: "https://ambassador-evaluation-dashboard.vercel.app/"
      }
    ]
  },
  {
    name: "RND Sexual Health Quarter 1 Evaluation Report",
    description: "A digital quarterly reporting resource presenting sexual health program activities, monitoring findings, and evaluation results.",
    audience: "Program teams, community partners, and funders",
    impact: "Makes quarterly program evidence easier to review and communicate.",
    url: "https://rnd-sexual-health-quarter-1-report.vercel.app/"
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
  "Monitoring, evaluation, and impact assessment",
  "Cost-effectiveness and cost-benefit analysis",
  "Budget impact, resource allocation, and ROI",
  "Grant writing and proposal development",
  "Mixed-methods research and evidence synthesis",
  "IRB compliance and grant lifecycle management",
  "KPI development and outcome measurement",
  "Stata, Excel, and Microsoft Access",
  "Tableau and interactive reporting platforms",
  "Digital surveys and research tools"
];

export const timeline = [
  {
    years: "Oct 2025 - present",
    title: "Research and grant operations",
    organization: "Johns Hopkins University School of Medicine",
    description: "Coordinates research across multiple awards, including IRB compliance, submissions, renewals, and publications. Supports colorectal cancer screening research and HPV vaccination implementation and evaluation."
  },
  {
    years: "Jul 2025 - present",
    title: "Director of Research and Business Development",
    organization: "RND Associates Global",
    description: "Secured three competitive grants in one year, supporting nearly $500,000 in funding. Leads monitoring, evaluation, and impact assessment across obesity prevention, HPV vaccination, STI/HIV prevention, and PrEP access initiatives."
  },
  {
    years: "Sep 2023 - May 2025",
    title: "MBA Graduate - Research Assistant",
    organization: "Johns Hopkins University",
    description: "Supported PrEP implementation research across approximately 220 community pharmacies, analyzed epidemiological datasets, and communicated findings through evidence summaries and visualizations."
  },
  {
    years: "Aug 2018 - Jun 2023",
    title: "Regional Program Lead / Senior Program Officer",
    organization: "Achieving Health Nigeria Initiative",
    description: "Directed HIV treatment access across 35 hospitals, reaching 20,670 patients. Led COVID-19 contact investigations and pharmaceutical cost controls generating approximately $1 million in annual savings."
  }
];

export const education = [
  { year: "2025", degree: "Master of Business Administration", short: "MBA", institution: "Johns Hopkins University, Carey Business School" },
  { year: "2018", degree: "Master of Public Health", short: "MPH", institution: "University of Central Nicaragua", focus: "Health Economics and Outcome Evaluation" },
  { year: "2011", degree: "Bachelor of Medicine, Bachelor of Surgery", short: "MBBS", institution: "Abia State University" }
];

export const professionalDevelopment = [
  "Diploma in Monitoring and Evaluation",
  "CAPM - Project Management Institute",
  "CITI Biomedical Human Subjects Research",
  "Global Health Monitoring and Evaluation",
  "Project Management and Public Health Program Implementation",
  "AWS re/Start Training"
];
