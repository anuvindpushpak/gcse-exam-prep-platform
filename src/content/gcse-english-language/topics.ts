import { ProductCatalogItem, TopicDefinition } from "@/types/platform";

export const GCSE_ENGLISH_TOPICS: TopicDefinition[] = [
  {
    id: "topic-eng-read1",
    specId: "spec-edexcel-1ma1",
    code: "E1",
    domain: "Paper 1 · AO1 & Inference",
    name: "Explicit & Implicit Meaning, Retrieval & Synthesis",
    tier: "FOUNDATION",
    gradeTarget: 5,
    weightPercentage: 17,
    prerequisiteTopicIds: [],
    isFreeSample: true,
    description:
      "Master AO1 information retrieval, reading between the lines for implicit attitude, and concise comparative synthesis across two unseen extracts.",
  },
  {
    id: "topic-eng-lang1",
    specId: "spec-edexcel-1ma1",
    code: "E2",
    domain: "Paper 1 & 2 · AO2 Language",
    name: "Language Analysis: Imagery, Word Choice & Effect",
    tier: "FOUNDATION",
    gradeTarget: 6,
    weightPercentage: 18,
    prerequisiteTopicIds: ["topic-eng-read1"],
    isFreeSample: false,
    description:
      "Move beyond feature-spotting to analyse how semantic fields, sibilance, verbs, and figurative imagery shape tone and reader response.",
  },
  {
    id: "topic-eng-struct",
    specId: "spec-edexcel-1ma1",
    code: "E3",
    domain: "Paper 1 · AO2 Structure",
    name: "Structural Shifts, Pacing, Focus & Openings/Endings",
    tier: "FOUNDATION",
    gradeTarget: 6,
    weightPercentage: 16,
    prerequisiteTopicIds: ["topic-eng-read1"],
    isFreeSample: false,
    description:
      "Track shifts in narrative focus, perspective, pace, cyclical framing, and juxtaposition across whole unseen fiction extracts.",
  },
  {
    id: "topic-eng-eval",
    specId: "spec-edexcel-1ma1",
    code: "E4",
    domain: "Paper 1 & 2 · AO3 & AO4",
    name: "Critical Evaluation & Comparing Writers' Perspectives",
    tier: "FOUNDATION",
    gradeTarget: 7,
    weightPercentage: 17,
    prerequisiteTopicIds: ["topic-eng-lang1"],
    isFreeSample: false,
    description:
      "Evaluate evaluative statements with judicious textual evidence (AO4) and compare writers' viewpoints and tone across 19th- and 21st-century non-fiction (AO3).",
  },
  {
    id: "topic-eng-trans",
    specId: "spec-edexcel-1ma1",
    code: "E5",
    domain: "Writing · AO5 Craft & Tone",
    name: "Descriptive & Transactional Writing: Structure & Rhetoric",
    tier: "FOUNDATION",
    gradeTarget: 7,
    weightPercentage: 16,
    prerequisiteTopicIds: ["topic-eng-struct"],
    isFreeSample: false,
    description:
      "Craft compelling openings, sustained metaphors, counter-arguments, and audience-calibrated register for Paper 1 Q5 and Paper 2 Q5.",
  },
  {
    id: "topic-eng-spag",
    specId: "spec-edexcel-1ma1",
    code: "E6",
    domain: "Writing · AO6 Technical Accuracy",
    name: "Sentence Variety, Punctuation Precision & Vocabulary",
    tier: "FOUNDATION",
    gradeTarget: 6,
    weightPercentage: 16,
    prerequisiteTopicIds: [],
    isFreeSample: false,
    description:
      "Eliminate comma splices, deploy semicolons, colons, and embedded clauses accurately, and upgrade flat vocabulary for top-band AO6 marks.",
  },
];

export const ENGLISH_PACK_PRODUCT_ITEM: ProductCatalogItem = {
  id: "prod-gcse-english-language-pack",
  slug: "gcse-english-language-pack",
  name: "GCSE English Language Preparation Pack",
  tagline: "Complete AO1–AO6 reading analysis & writing mastery (Grades 4–9)",
  description:
    "One-time purchase giving full access to all 6 English Language modules (AO1–AO6), unseen extract drills with examiner-calibrated rationales, Paper 1 & Paper 2 Mock Examinations, and the linked Guardian Dashboard.",
  type: "ONE_TIME_PACK",
  pricePence: 3999,
  priceFormatted: "£39.99",
  billingLabel: "One-time purchase · Lifetime exam-season access",
  entitlementScope: "ENGLISH_PACK",
  badge: "AO1–AO6 · Paper 1 & 2",
  features: [
    "Free 12-question GCSE English Language Baseline Diagnostic",
    "All 6 AO1–AO6 Study Guides, Frameworks & Sentence Scaffolds",
    "Unseen Fiction & Non-Fiction Reading & SPaG Practice Drills",
    "Full Paper 1 (Creative Reading) & Paper 2 (Viewpoints) Mock Exams",
    "Mistake Journal & Spaced Retry for every dropped AO mark",
    "Linked Parent/Guardian Progress & Readiness Dashboard",
  ],
};

export const ENGLISH_WEEKLY_PRODUCT_ITEM: ProductCatalogItem = {
  id: "prod-weekly-english-membership",
  slug: "weekly-gcse-english-exam-practice-membership",
  name: "Weekly GCSE English Exam Practice Membership",
  tagline: "Fresh unseen extract & AO1–AO6 sprints every Monday",
  description:
    "Ongoing weekly accountability membership generating a fresh 20-minute GCSE English Language sprint every Monday covering unseen reading analysis, comparison, and technical accuracy.",
  type: "SUBSCRIPTION",
  pricePence: 799,
  priceFormatted: "£7.99/mo",
  billingLabel: "£7.99 per month · Cancel anytime",
  entitlementScope: "WEEKLY_ENGLISH_MEMBERSHIP",
  badge: "New Every Monday",
  features: [
    "Fresh 20-minute unseen extract & AO1–AO6 sprint every Monday",
    "Examiner-calibrated feedback separating inference vs feature-spotting",
    "Automated Mistake Journal tracking across Paper 1 & Paper 2 skills",
    "Parent/Guardian weekly completion & readiness email updates",
  ],
};
