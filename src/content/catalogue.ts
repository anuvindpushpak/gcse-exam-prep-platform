export type RegionId = "UK" | "INDIA" | "USA" | "GLOBAL";

export interface ExamCatalogueEntry {
  id: string;
  region: RegionId;
  countryLabel: string;
  category: string;
  examName: string;
  subject: string;
  level: string;
  valueOutcome: string;
  description: string;
  availabilityStatus: string;
  isAvailable: boolean;
  productHref?: string;
  diagnosticHref?: string;
}

export const REGION_METADATA: Array<{
  id: RegionId;
  label: string;
  summary: string;
  highlightCategories: string[];
}> = [
  {
    id: "UK",
    label: "United Kingdom",
    summary:
      "Board-aligned preparation for GCSE, A-Level, and 11+ selective school entrance.",
    highlightCategories: ["GCSE", "A-Level", "11+ Entrance"],
  },
  {
    id: "INDIA",
    label: "India",
    summary:
      "Structured diagnostic and mock systems for UPSC, GMAT India, CAT, and STEM entrance.",
    highlightCategories: ["UPSC CSE", "GMAT & CAT", "JEE / NEET"],
  },
  {
    id: "USA",
    label: "United States",
    summary:
      "Adaptive quantitative, verbal, and reasoning mastery for US university and MBA admissions.",
    highlightCategories: ["GMAT USA", "Digital SAT", "GRE"],
  },
  {
    id: "GLOBAL",
    label: "Global Admissions",
    summary:
      "International qualifications calibrated to global school and university benchmarks.",
    highlightCategories: ["Cambridge IGCSE", "IELTS Academic"],
  },
];

export const GLOBAL_EXAM_CATALOGUE: ExamCatalogueEntry[] = [
  // UNITED KINGDOM
  {
    id: "uk-gcse-maths-foundation",
    region: "UK",
    countryLabel: "United Kingdom",
    category: "GCSE",
    examName: "GCSE Mathematics",
    subject: "Mathematics",
    level: "Foundation Tier · Grade 4 Target",
    valueOutcome:
      "Secure a confident Grade 4 pass across Pearson Edexcel, AQA & OCR.",
    description:
      "A complete self-service preparation system combining a syllabus-wide diagnostic assessment, concise topic study guides, step-marked (M1/A1) practice, and full realistic mock examinations.",
    availabilityStatus: "Available Now",
    isAvailable: true,
    productHref: "/gcse-maths",
    diagnosticHref: "/exam/diag-edexcel-foundation",
  },
  {
    id: "uk-gcse-maths-higher",
    region: "UK",
    countryLabel: "United Kingdom",
    category: "GCSE",
    examName: "GCSE Mathematics",
    subject: "Mathematics",
    level: "Higher Tier · Grades 6–9",
    valueOutcome:
      "Reach Grades 6–9 through advanced algebra, trigonometry, bounds & conditional probability.",
    description:
      "Extends our symbolic step-grading engine to higher-tier problem solving, quadratics, exact trigonometry, and full Paper 1H and 2H examination simulations.",
    availabilityStatus: "Available Now",
    isAvailable: true,
    productHref: "/gcse-maths-higher",
    diagnosticHref: "/exam/edexcel-higher-grades-6-9-diagnostic",
  },
  {
    id: "uk-gcse-english-lang",
    region: "UK",
    countryLabel: "United Kingdom",
    category: "GCSE",
    examName: "GCSE English Language",
    subject: "English Language",
    level: "Grades 4–9 · Paper 1 & 2",
    valueOutcome:
      "Master unseen text comprehension, language analysis & transactional writing for Grades 4–9.",
    description:
      "Structured reading and writing pathways calibrated to official AO1–AO6 assessment objectives, with guided paragraph scaffolds and full Paper 1 & Paper 2 simulations.",
    availabilityStatus: "Available Now",
    isAvailable: true,
    productHref: "/gcse-english",
    diagnosticHref: "/exam/gcse-english-language-baseline-diagnostic",
  },
  {
    id: "uk-gcse-combined-science",
    region: "UK",
    countryLabel: "United Kingdom",
    category: "GCSE",
    examName: "GCSE Combined Science (Trilogy)",
    subject: "Biology, Chemistry & Physics",
    level: "Foundation & Higher Tiers",
    valueOutcome:
      "Build exam readiness across Biology, Chemistry & Physics with step-marked quantitative drills.",
    description:
      "Pinpoints cross-topic gaps across Biology, Chemistry, and Physics equations, focusing on Microscopy, Moles, Kinetic Energy, Ohm's Law, and required practical calculations.",
    availabilityStatus: "Available Now",
    isAvailable: true,
    productHref: "/gcse-science",
    diagnosticHref: "/exam/gcse-combined-science-baseline-diagnostic",
  },
  {
    id: "uk-11plus-entrance",
    region: "UK",
    countryLabel: "United Kingdom",
    category: "11+ & Selective Entrance",
    examName: "11+ Grammar Entrance",
    subject: "Maths, Verbal & Non-Verbal Reasoning",
    level: "Year 5–6 · GL & CEM",
    valueOutcome:
      "Develop calm speed and accuracy across Mathematics, Verbal & Non-Verbal Reasoning.",
    description:
      "Structured baseline diagnostics, timed section practice, and transparent guardian readiness reporting designed for selective school entrance examinations.",
    availabilityStatus: "Available Now",
    isAvailable: true,
    productHref: "/eleven-plus",
    diagnosticHref: "/exam/11-plus-grammar-entrance-baseline-diagnostic",
  },
  {
    id: "uk-alevel-maths",
    region: "UK",
    countryLabel: "United Kingdom",
    category: "A-Level",
    examName: "A-Level Mathematics",
    subject: "Pure, Mechanics & Statistics",
    level: "Grades A*–B · Year 12–13",
    valueOutcome:
      "Master calculus, mechanics, and statistical hypothesis testing with step-by-step method credit.",
    description:
      "Built for sixth-form students aiming for top university STEM offers, featuring symbolic integration/differentiation checking and full A-Level mock papers.",
    availabilityStatus: "Available Now",
    isAvailable: true,
    productHref: "/alevel-maths",
    diagnosticHref: "/exam/alevel-mathematics-baseline-diagnostic",
  },

  // INDIA
  {
    id: "in-upsc-cse",
    region: "INDIA",
    countryLabel: "India",
    category: "UPSC & Civil Services",
    examName: "UPSC Civil Services (CSE)",
    subject: "General Studies & CSAT",
    level: "Prelims & Mains Foundation",
    valueOutcome:
      "Pinpoint syllabus gaps across Polity, Economy, History, Geography & CSAT aptitude.",
    description:
      "Disciplined diagnostic testing, PYQ trend mapping, elimination-trap analysis, and timed Prelims GS + CSAT simulations built for serious UPSC aspirants.",
    availabilityStatus: "Available Now",
    isAvailable: true,
    productHref: "/upsc-cse",
    diagnosticHref: "/exam/upsc-cse-prelims-baseline-diagnostic",
  },
  {
    id: "in-gmat-focus",
    region: "INDIA",
    countryLabel: "India",
    category: "GMAT & Management",
    examName: "GMAT India (Focus Edition)",
    subject: "Quant, Verbal & Data Insights",
    level: "655+ / 705+ Target Band",
    valueOutcome:
      "Achieve top global MBA percentiles with adaptive quantitative and data insights mastery.",
    description:
      "Calibrated for Indian applicants targeting ISB, IIM PGPX, and international business schools, with step-level quantitative error diagnosis and pacing analytics.",
    availabilityStatus: "Available Now",
    isAvailable: true,
    productHref: "/gmat-india",
    diagnosticHref: "/exam/gmat-india-focus-baseline-diagnostic",
  },
  {
    id: "in-cat-mba",
    region: "INDIA",
    countryLabel: "India",
    category: "GMAT & Management",
    examName: "CAT (Common Admission Test)",
    subject: "QA, DILR & VARC",
    level: "95–99+ Percentile Target",
    valueOutcome:
      "Build section-wise speed and accuracy across Quantitative Ability and Data Interpretation.",
    description:
      "Topic-by-topic diagnostics, timed sectional sprints, and question-selection strategy tracking tailored for IIM and Tier-1 Indian MBA admissions.",
    availabilityStatus: "Available Now",
    isAvailable: true,
    productHref: "/cat-mba",
    diagnosticHref: "/exam/cat-mba-baseline-diagnostic",
  },
  {
    id: "in-jee-neet-foundation",
    region: "INDIA",
    countryLabel: "India",
    category: "Engineering & Medical",
    examName: "JEE Main & NEET Foundation",
    subject: "Physics, Chemistry & Maths / Bio",
    level: "Class 11–12 & Dropper",
    valueOutcome:
      "Eliminate negative-marking traps and strengthen conceptual problem solving.",
    description:
      "Symbolic numerical validation, formula-derivation checkpoints, and timed NTA-pattern mock simulations with Mistake Journal spaced retry.",
    availabilityStatus: "Available Now",
    isAvailable: true,
    productHref: "/jee-neet",
    diagnosticHref: "/exam/jee-neet-foundation-baseline-diagnostic",
  },

  // UNITED STATES
  {
    id: "us-gmat-focus",
    region: "USA",
    countryLabel: "United States",
    category: "GMAT & Graduate",
    examName: "GMAT USA (Focus Edition)",
    subject: "Quant, Verbal & Data Insights",
    level: "655–735+ MBA Target",
    valueOutcome:
      "Score competitively for M7 and Top-20 US MBA programmes through targeted error reduction.",
    description:
      "Diagnostic skill mapping across Quantitative Reasoning, Verbal Reasoning, and Data Insights, paired with timed adaptive practice blocks.",
    availabilityStatus: "Available Now",
    isAvailable: true,
    productHref: "/gmat-usa",
    diagnosticHref: "/exam/gmat-usa-focus-baseline-diagnostic",
  },
  {
    id: "us-digital-sat",
    region: "USA",
    countryLabel: "United States",
    category: "Undergraduate Admissions",
    examName: "Digital SAT",
    subject: "Math & Reading / Writing",
    level: "1400–1550+ Target Score",
    valueOutcome:
      "Master adaptive Module 1 & Module 2 pacing for competitive US university admissions.",
    description:
      "Full symbolic algebra and geometry verification alongside College Board-aligned timed mock modules and parent readiness summaries.",
    availabilityStatus: "Available Now",
    isAvailable: true,
    productHref: "/digital-sat",
    diagnosticHref: "/exam/digital-sat-baseline-diagnostic",
  },
  {
    id: "us-gre-general",
    region: "USA",
    countryLabel: "United States",
    category: "GMAT & Graduate",
    examName: "GRE General Test",
    subject: "Quantitative & Verbal Reasoning",
    level: "320+ Graduate Target",
    valueOutcome:
      "Strengthen quantitative comparison accuracy and graduate-level analytical precision.",
    description:
      "Structured baseline diagnostics and high-yield quantitative drills designed for MS, MPP, and PhD applicants.",
    availabilityStatus: "Available Now",
    isAvailable: true,
    productHref: "/gre-general",
    diagnosticHref: "/exam/gre-general-baseline-diagnostic",
  },

  // GLOBAL ADMISSIONS
  {
    id: "gl-igcse-0580",
    region: "GLOBAL",
    countryLabel: "Global Admissions",
    category: "International Secondary",
    examName: "Cambridge IGCSE Mathematics (0580)",
    subject: "Mathematics",
    level: "Core & Extended (Grades A*–C)",
    valueOutcome:
      "Achieve top international qualification bands with step-marked Paper 2 & Paper 4 drills.",
    description:
      "Tailored specification pathways for Cambridge IGCSE Mathematics (0580) with full symbolic equivalence marking and guardian progress dashboards.",
    availabilityStatus: "Available Now",
    isAvailable: true,
    productHref: "/igcse-maths",
    diagnosticHref: "/exam/cambridge-igcse-0580-baseline-diagnostic",
  },
];
