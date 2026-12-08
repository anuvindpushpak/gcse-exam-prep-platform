import { ProductCatalogItem, TopicDefinition } from "@/types/platform";

export const ALEVEL_MATHS_TOPICS: TopicDefinition[] = [
  {
    id: "topic-al-pure1",
    specId: "spec-edexcel-1ma1",
    code: "AL1",
    domain: "Pure · Algebra & Exponentials",
    name: "Discriminant, Factor Theorem & Logarithmic Equations",
    tier: "HIGHER",
    gradeTarget: 8,
    weightPercentage: 18,
    prerequisiteTopicIds: [],
    isFreeSample: true,
    description:
      "Master discriminant root conditions (b² - 4ac), factor theorem polynomial division, and solving exponential/logarithmic equations.",
  },
  {
    id: "topic-al-calc",
    specId: "spec-edexcel-1ma1",
    code: "AL2",
    domain: "Pure · Calculus",
    name: "Differentiation, Stationary Points & Definite Integration",
    tier: "HIGHER",
    gradeTarget: 9,
    weightPercentage: 22,
    prerequisiteTopicIds: ["topic-al-pure1"],
    isFreeSample: false,
    description:
      "Differentiate polynomials and chain/product forms, classify turning points, and evaluate definite integrals for area under a curve.",
  },
  {
    id: "topic-al-trig",
    specId: "spec-edexcel-1ma1",
    code: "AL3",
    domain: "Pure · Trigonometry & Radians",
    name: "Radians, Arc/Sector Formulae & Trigonometric Identities",
    tier: "HIGHER",
    gradeTarget: 8,
    weightPercentage: 16,
    prerequisiteTopicIds: ["topic-al-pure1"],
    isFreeSample: false,
    description:
      "Use radian measure (l = rθ, A = ½r²θ), solve sin²θ + cos²θ = 1 equations, and apply R-addition harmonic forms.",
  },
  {
    id: "topic-al-pure2",
    specId: "spec-edexcel-1ma1",
    code: "AL4",
    domain: "Pure · Series & Binomial",
    name: "Arithmetic/Geometric Series & Binomial Expansion",
    tier: "HIGHER",
    gradeTarget: 8,
    weightPercentage: 14,
    prerequisiteTopicIds: ["topic-al-pure1"],
    isFreeSample: false,
    description:
      "Compute nth terms and sums of arithmetic and geometric progressions, sum to infinity, and binomial expansion coefficients.",
  },
  {
    id: "topic-al-mech",
    specId: "spec-edexcel-1ma1",
    code: "AL5",
    domain: "Applied · Mechanics",
    name: "Constant Acceleration (SUVAT), Projectiles & Newton's Laws",
    tier: "HIGHER",
    gradeTarget: 8,
    weightPercentage: 15,
    prerequisiteTopicIds: ["topic-al-calc"],
    isFreeSample: false,
    description:
      "Apply SUVAT kinematics equations, F = ma connected-particle systems, friction on inclined planes, and variable acceleration.",
  },
  {
    id: "topic-al-stats",
    specId: "spec-edexcel-1ma1",
    code: "AL6",
    domain: "Applied · Statistics",
    name: "Binomial Distribution, Normal Standardisation & Hypothesis Testing",
    tier: "HIGHER",
    gradeTarget: 9,
    weightPercentage: 15,
    prerequisiteTopicIds: [],
    isFreeSample: false,
    description:
      "Calculate Binomial probabilities, standardise Normal distributions (Z = (X - μ)/σ), and conduct one- and two-tailed hypothesis tests.",
  },
];

export const ALEVEL_MATHS_PACK_PRODUCT_ITEM: ProductCatalogItem = {
  id: "prod-alevel-maths-pack",
  slug: "alevel-mathematics-complete-pack",
  name: "A-Level Mathematics Complete Pack (Pure, Mechanics & Statistics)",
  tagline: "Full Year 12–13 A*–B mastery with symbolic M1 + A1 step marking",
  description:
    "One-time purchase unlocking all 6 A-Level Mathematics modules (Pure AL1–AL4, Mechanics AL5, Statistics AL6), symbolic step-marked practice, Pure & Applied Mock Examinations, and Guardian Readiness tracking.",
  type: "ONE_TIME_PACK",
  pricePence: 4999,
  priceFormatted: "£49.99",
  billingLabel: "One-time purchase · Lifetime exam-season access",
  entitlementScope: "ALEVEL_MATHS_PACK",
  badge: "A-Level · Year 12–13",
  features: [
    "Free 12-question A-Level Mathematics Baseline Diagnostic",
    "All 6 Pure, Mechanics & Statistics Study Guides & Formulae",
    "Symbolic M1 + A1 Step-Marked Calculus, Series, SUVAT & Stats Drills",
    "Timed Paper 1 (Pure) & Paper 2 (Statistics & Mechanics) Mock Exams",
    "Mistake Journal & Spaced Retry for every dropped method mark",
    "Linked Parent/Guardian Progress & Readiness Dashboard",
  ],
};

export const ALEVEL_MATHS_WEEKLY_PRODUCT_ITEM: ProductCatalogItem = {
  id: "prod-weekly-alevel-maths-membership",
  slug: "weekly-alevel-maths-exam-practice-membership",
  name: "Weekly A-Level Maths Exam Practice Membership",
  tagline: "Fresh Pure, Mechanics & Statistics sprints every Monday",
  description:
    "Ongoing weekly accountability membership generating a fresh 25-minute A-Level Mathematics sprint every Monday across Calculus, Trigonometry, Mechanics, and Statistics.",
  type: "SUBSCRIPTION",
  pricePence: 999,
  priceFormatted: "£9.99/mo",
  billingLabel: "£9.99 per month · Cancel anytime",
  entitlementScope: "WEEKLY_ALEVEL_MATHS_MEMBERSHIP",
  badge: "New Every Monday",
  features: [
    "Fresh 25-minute Pure, Mechanics & Statistics sprint every Monday",
    "Instant symbolic M1 + A1 step-marking and misconception diagnostics",
    "Automated Mistake Journal tracking for A*–B university preparation",
    "Parent/Guardian weekly completion & readiness updates",
  ],
};
