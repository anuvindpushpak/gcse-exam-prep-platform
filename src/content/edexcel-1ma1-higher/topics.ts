import { ProductCatalogItem, TopicDefinition } from "@/types/platform";

export const EDEXCEL_HIGHER_TOPICS: TopicDefinition[] = [
  {
    id: "topic-higher-num",
    specId: "spec-edexcel-1ma1",
    code: "N2",
    domain: "Number (Higher)",
    name: "Fractional & Negative Indices, Surds & Error Bounds",
    tier: "HIGHER",
    gradeTarget: 7,
    weightPercentage: 15,
    prerequisiteTopicIds: [],
    isFreeSample: true,
    description:
      "Evaluate fractional and negative powers, simplify and rationalise surds, and calculate upper and lower bounds in multi-step compound calculations.",
  },
  {
    id: "topic-higher-alg",
    specId: "spec-edexcel-1ma1",
    code: "A2",
    domain: "Algebra (Higher)",
    name: "Quadratics, Simultaneous Equations & Algebraic Proof",
    tier: "HIGHER",
    gradeTarget: 8,
    weightPercentage: 30,
    prerequisiteTopicIds: ["topic-higher-num"],
    isFreeSample: false,
    description:
      "Factorise quadratics (including a > 1), apply the quadratic formula, complete the square, solve linear and quadratic simultaneous equations, and rearrange complex formulae.",
  },
  {
    id: "topic-higher-ratio",
    specId: "spec-edexcel-1ma1",
    code: "R2",
    domain: "Proportion & Rates (Higher)",
    name: "Direct & Inverse Proportion, Growth & Decay",
    tier: "HIGHER",
    gradeTarget: 7,
    weightPercentage: 20,
    prerequisiteTopicIds: ["topic-higher-num"],
    isFreeSample: false,
    description:
      "Formulate equations for direct and inverse proportion (y ∝ x², y ∝ 1/√x), solve iterative compound growth/depreciation problems, and interpret gradients of curves.",
  },
  {
    id: "topic-higher-geom",
    specId: "spec-edexcel-1ma1",
    code: "G2",
    domain: "Geometry & Trig (Higher)",
    name: "Trigonometry, Sine/Cosine Rules, Circle Theorems & Vectors",
    tier: "HIGHER",
    gradeTarget: 8,
    weightPercentage: 20,
    prerequisiteTopicIds: ["topic-higher-alg"],
    isFreeSample: false,
    description:
      "Apply SOHCAHTOA, exact trigonometric values, Sine and Cosine rules, circle theorems with geometric proof, and vector geometry.",
  },
  {
    id: "topic-higher-prob",
    specId: "spec-edexcel-1ma1",
    code: "P2",
    domain: "Probability (Higher)",
    name: "Conditional Probability, Tree Diagrams & Algebraic Venn",
    tier: "HIGHER",
    gradeTarget: 7,
    weightPercentage: 8,
    prerequisiteTopicIds: ["topic-higher-alg"],
    isFreeSample: false,
    description:
      "Solve non-replacement conditional probability problems, construct probability trees with algebraic unknowns, and apply set notation.",
  },
  {
    id: "topic-higher-stat",
    specId: "spec-edexcel-1ma1",
    code: "S2",
    domain: "Statistics (Higher)",
    name: "Histograms, Cumulative Frequency & Box Plots",
    tier: "HIGHER",
    gradeTarget: 7,
    weightPercentage: 7,
    prerequisiteTopicIds: ["topic-higher-num"],
    isFreeSample: false,
    description:
      "Calculate frequency density for unequal-width histograms, estimate medians and interquartile ranges from cumulative frequency curves, and compare distributions.",
  },
];

export const HIGHER_PRODUCT_ITEM: ProductCatalogItem = {
  id: "prod-gcse-maths-higher-pack",
  slug: "gcse-maths-higher-grades-6-9-pack",
  name: "GCSE Maths Higher Tier (Grades 6–9) Pack",
  tagline: "Complete Higher Tier preparation to target Grades 6–9",
  description:
    "One-time purchase giving full access to all 6 Higher Tier topic modules (Quadratics, Surds, Trigonometry, Circle Theorems, Proportion, Histograms), symbolic M1 + A1 step marking, 3 Higher Mock Papers (1H, 2H, 3H), and the linked Guardian Dashboard.",
  type: "ONE_TIME_PACK",
  pricePence: 4499,
  priceFormatted: "£44.99",
  billingLabel: "One-time purchase · Lifetime exam-season access",
  entitlementScope: "HIGHER_PACK",
  badge: "Grades 6–9 Target",
  features: [
    "Higher Tier Baseline Diagnostic (Grades 5–9 calibration)",
    "All 6 Higher Tier Topic Study Guides & Formulae",
    "Symbolic Step-Marked Practice (Quadratics, Surds, Trig, Vectors)",
    "3 Full-Length Higher Mock Examinations (Papers 1H, 2H & 3H)",
    "Mistake Journal & Spaced Retry for every dropped mark",
    "Linked Parent/Guardian Progress & Readiness Dashboard",
  ],
};

export const HIGHER_WEEKLY_PRODUCT_ITEM: ProductCatalogItem = {
  id: "prod-weekly-maths-higher-membership",
  slug: "weekly-gcse-maths-higher-exam-practice-membership",
  name: "Weekly GCSE Maths Higher Exam Practice Membership",
  tagline: "Fresh Higher Tier weekly sprints generated every Monday for Grades 6–9",
  description:
    "Ongoing weekly accountability membership delivering newly generated 20-minute Higher Tier exam sprints every Monday across Surds, Quadratics, Trigonometry, Proportion, and Probability.",
  type: "SUBSCRIPTION",
  pricePence: 799,
  priceFormatted: "£7.99",
  billingLabel: "per month · Cancel anytime",
  entitlementScope: "WEEKLY_HIGHER_MEMBERSHIP",
  badge: "Grades 6–9 Weekly",
  features: [
    "New Higher Tier Weekly Exam Sprint generated every Monday",
    "Alternating Non-Calculator (1H) & Calculator (2H) 20-minute sprints",
    "Symbolic M1 + A1 step-marked feedback on every question",
    "Take any released weekly sprint anytime while subscribed",
    "Cancel anytime — access remains open until the end of your paid month",
  ],
};
