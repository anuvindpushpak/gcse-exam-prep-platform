import { ProductCatalogItem, TopicDefinition } from "@/types/platform";

export const ELEVEN_PLUS_TOPICS: TopicDefinition[] = [
  {
    id: "topic-11p-num",
    specId: "spec-edexcel-1ma1",
    code: "11P-M1",
    domain: "11+ Maths · Number & Sequences",
    name: "Number Sequences, Fractions & Percentages",
    tier: "FOUNDATION",
    gradeTarget: 5,
    weightPercentage: 18,
    prerequisiteTopicIds: [],
    isFreeSample: true,
    description:
      "Build calm speed on Year 5–6 number patterns, fraction-of-amount problems, and percentage discounts under GL & CEM timing.",
  },
  {
    id: "topic-11p-ratio",
    specId: "spec-edexcel-1ma1",
    code: "11P-M2",
    domain: "11+ Maths · Ratio & Word Problems",
    name: "Ratio Sharing, Algebra Puzzles & Time/Speed",
    tier: "FOUNDATION",
    gradeTarget: 6,
    weightPercentage: 18,
    prerequisiteTopicIds: ["topic-11p-num"],
    isFreeSample: false,
    description:
      "Solve multi-step word problems involving sharing ratios, age/coin puzzles, and timetable/speed reasoning.",
  },
  {
    id: "topic-11p-geom",
    specId: "spec-edexcel-1ma1",
    code: "11P-M3",
    domain: "11+ Maths · Shape & Measure",
    name: "Compound Area, Perimeter, Angles & Coordinates",
    tier: "FOUNDATION",
    gradeTarget: 6,
    weightPercentage: 16,
    prerequisiteTopicIds: ["topic-11p-num"],
    isFreeSample: false,
    description:
      "Master L-shape perimeters and areas, missing angles on straight lines/triangles, and coordinate translations.",
  },
  {
    id: "topic-11p-vr1",
    specId: "spec-edexcel-1ma1",
    code: "11P-VR1",
    domain: "Verbal Reasoning · Vocabulary",
    name: "Synonyms, Antonyms, Odd-One-Out & Cloze Precision",
    tier: "FOUNDATION",
    gradeTarget: 6,
    weightPercentage: 16,
    prerequisiteTopicIds: [],
    isFreeSample: false,
    description:
      "Sharpen CEM & GL vocabulary precision across closest-meaning pairs, opposite pairs, and context-driven word selection.",
  },
  {
    id: "topic-11p-vr2",
    specId: "spec-edexcel-1ma1",
    code: "11P-VR2",
    domain: "Verbal Reasoning · Codes & Logic",
    name: "Letter Codes, Word Analogies & Hidden Four-Letter Words",
    tier: "FOUNDATION",
    gradeTarget: 6,
    weightPercentage: 16,
    prerequisiteTopicIds: ["topic-11p-vr1"],
    isFreeSample: false,
    description:
      "Crack alphabet shift ciphers, compound word formations, and logical deduction puzzles without second-guessing.",
  },
  {
    id: "topic-11p-nvr",
    specId: "spec-edexcel-1ma1",
    code: "11P-NVR",
    domain: "Non-Verbal & Spatial Reasoning",
    name: "Shape Sequences, Rotations, Reflections & Net Logic",
    tier: "FOUNDATION",
    gradeTarget: 6,
    weightPercentage: 16,
    prerequisiteTopicIds: [],
    isFreeSample: false,
    description:
      "Track systematic changes in sides, shading, rotation (90°/180°), and 3D cube-net orientation.",
  },
];

export const ELEVEN_PLUS_PACK_PRODUCT_ITEM: ProductCatalogItem = {
  id: "prod-11plus-entrance-pack",
  slug: "11-plus-grammar-entrance-pack",
  name: "11+ Grammar Entrance Complete Pack (GL & CEM)",
  tagline: "Year 5–6 Maths, Verbal & Non-Verbal Reasoning mastery",
  description:
    "One-time purchase unlocking all 6 11+ Grammar Entrance modules (Maths, Verbal Reasoning & Non-Verbal Reasoning), timed GL & CEM style Mock Papers, Mistake Journal, and transparent Guardian Readiness reports.",
  type: "ONE_TIME_PACK",
  pricePence: 3499,
  priceFormatted: "£34.99",
  billingLabel: "One-time purchase · Full Year 5–6 access",
  entitlementScope: "ELEVEN_PLUS_PACK",
  badge: "Year 5–6 · GL & CEM",
  features: [
    "Free 12-question 11+ Baseline Diagnostic (Maths, VR & NVR)",
    "All 6 Maths, Verbal & Non-Verbal Reasoning Study Guides",
    "Step-Marked Word Problem Drills + Multiple-Choice VR/NVR Logic",
    "Paper 1 (11+ Maths) & Paper 2 (Verbal & Non-Verbal Reasoning) Mocks",
    "Mistake Journal & Spaced Retry for every dropped mark",
    "Linked Parent/Guardian Readiness & Pacing Dashboard",
  ],
};

export const ELEVEN_PLUS_WEEKLY_PRODUCT_ITEM: ProductCatalogItem = {
  id: "prod-weekly-11plus-membership",
  slug: "weekly-11-plus-exam-practice-membership",
  name: "Weekly 11+ Grammar Practice Membership",
  tagline: "Fresh Maths, Verbal & Non-Verbal sprints every Monday",
  description:
    "Ongoing weekly accountability membership generating a fresh 20-minute 11+ Grammar Entrance sprint every Monday across Maths, Verbal Reasoning, and Non-Verbal logic.",
  type: "SUBSCRIPTION",
  pricePence: 799,
  priceFormatted: "£7.99/mo",
  billingLabel: "£7.99 per month · Cancel anytime",
  entitlementScope: "WEEKLY_ELEVEN_PLUS_MEMBERSHIP",
  badge: "New Every Monday",
  features: [
    "Fresh 20-minute Maths, VR & NVR sprint every Monday",
    "Builds calm exam-day pacing without parent-led nagging",
    "Automated Mistake Journal tracking across GL & CEM skills",
    "Parent/Guardian weekly completion & readiness email updates",
  ],
};
