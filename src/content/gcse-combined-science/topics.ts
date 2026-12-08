import { ProductCatalogItem, TopicDefinition } from "@/types/platform";

export const GCSE_SCIENCE_TOPICS: TopicDefinition[] = [
  {
    id: "topic-sci-bio1",
    specId: "spec-edexcel-1ma1",
    code: "B1",
    domain: "Biology · Cell & Microscopy",
    name: "Cell Structure, Magnification & Osmosis Calculations",
    tier: "FOUNDATION",
    gradeTarget: 5,
    weightPercentage: 17,
    prerequisiteTopicIds: [],
    isFreeSample: true,
    description:
      "Master the magnification equation (I = A × M), unit conversions (mm to µm), and percentage change in mass for osmosis required practicals.",
  },
  {
    id: "topic-sci-bio2",
    specId: "spec-edexcel-1ma1",
    code: "B2",
    domain: "Biology · Bioenergetics & Rates",
    name: "Photosynthesis, Enzyme Reaction Rates & Quadrat Sampling",
    tier: "FOUNDATION",
    gradeTarget: 5,
    weightPercentage: 16,
    prerequisiteTopicIds: ["topic-sci-bio1"],
    isFreeSample: false,
    description:
      "Calculate enzyme rate of reaction, inverse-square light intensity, and population estimates from quadrat sampling.",
  },
  {
    id: "topic-sci-chem1",
    specId: "spec-edexcel-1ma1",
    code: "C1",
    domain: "Chemistry · Atomic & Formula Mass",
    name: "Relative Formula Mass (Mr), Moles & Conservation of Mass",
    tier: "FOUNDATION",
    gradeTarget: 5,
    weightPercentage: 17,
    prerequisiteTopicIds: [],
    isFreeSample: false,
    description:
      "Calculate relative formula mass (Mr), convert between mass and moles (n = m / Mr), and balance reacting masses.",
  },
  {
    id: "topic-sci-chem2",
    specId: "spec-edexcel-1ma1",
    code: "C2",
    domain: "Chemistry · Quantitative & Energy",
    name: "Solution Concentration, Bond Energies & Reaction Rates",
    tier: "FOUNDATION",
    gradeTarget: 6,
    weightPercentage: 16,
    prerequisiteTopicIds: ["topic-sci-chem1"],
    isFreeSample: false,
    description:
      "Compute concentration in g/dm³, overall energy change from bond energies, and mean rate of reaction from gas volume.",
  },
  {
    id: "topic-sci-phys1",
    specId: "spec-edexcel-1ma1",
    code: "P1",
    domain: "Physics · Energy & Power",
    name: "Kinetic Energy, Gravitational Potential & Power Equations",
    tier: "FOUNDATION",
    gradeTarget: 5,
    weightPercentage: 17,
    prerequisiteTopicIds: [],
    isFreeSample: false,
    description:
      "Apply Ek = ½mv², Ep = mgh, P = E/t, and efficiency percentage calculations with step-by-step equation substitution.",
  },
  {
    id: "topic-sci-phys2",
    specId: "spec-edexcel-1ma1",
    code: "P2",
    domain: "Physics · Forces & Electricity",
    name: "Speed, Acceleration, Ohm's Law (V = IR) & Waves",
    tier: "FOUNDATION",
    gradeTarget: 6,
    weightPercentage: 17,
    prerequisiteTopicIds: ["topic-sci-phys1"],
    isFreeSample: false,
    description:
      "Solve multi-step physics problems using v = s/t, a = (v - u)/t, V = IR, Q = It, and wave speed v = fλ.",
  },
];

export const SCIENCE_PACK_PRODUCT_ITEM: ProductCatalogItem = {
  id: "prod-gcse-combined-science-pack",
  slug: "gcse-combined-science-trilogy-pack",
  name: "GCSE Combined Science (Trilogy) Pack",
  tagline: "Complete Biology, Chemistry & Physics equation & practical mastery",
  description:
    "One-time purchase giving full access to all 6 Combined Science Trilogy modules (Biology B1–B2, Chemistry C1–C2, Physics P1–P2), step-marked M1 + A1 equation drills, 3 discipline Mock Papers, and the linked Guardian Dashboard.",
  type: "ONE_TIME_PACK",
  pricePence: 4499,
  priceFormatted: "£44.99",
  billingLabel: "One-time purchase · Lifetime exam-season access",
  entitlementScope: "SCIENCE_PACK",
  badge: "Bio · Chem · Phys",
  features: [
    "Free 12-question Combined Science Baseline Diagnostic",
    "All 6 Biology, Chemistry & Physics Study Guides & Formula Sheets",
    "Step-Marked Equation & Required Practical Drills (M1 + A1)",
    "3 Timed Discipline Mock Papers (Biology, Chemistry & Physics)",
    "Mistake Journal & Spaced Retry for every dropped mark",
    "Linked Parent/Guardian Progress & Readiness Dashboard",
  ],
};

export const SCIENCE_WEEKLY_PRODUCT_ITEM: ProductCatalogItem = {
  id: "prod-weekly-science-membership",
  slug: "weekly-gcse-science-exam-practice-membership",
  name: "Weekly GCSE Science Exam Practice Membership",
  tagline: "Fresh Biology, Chemistry & Physics sprints every Monday",
  description:
    "Ongoing weekly accountability membership generating a fresh 20-minute Combined Science Trilogy sprint every Monday across Biology, Chemistry, and Physics.",
  type: "SUBSCRIPTION",
  pricePence: 799,
  priceFormatted: "£7.99",
  billingLabel: "per month · Cancel anytime",
  entitlementScope: "WEEKLY_SCIENCE_MEMBERSHIP",
  badge: "Weekly Science",
  features: [
    "New Combined Science Weekly Sprint generated every Monday",
    "Mixed Biology, Chemistry & Physics equation & practical drills",
    "Instant M1 + A1 step-marked feedback on every question",
    "Take any released weekly sprint anytime while subscribed",
    "Cancel anytime — access stays open until end of paid month",
  ],
};
