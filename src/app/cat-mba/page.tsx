"use client";

import React from "react";
import { CourseProductPageTemplate } from "@/components/commerce/CourseProductPageTemplate";
import { IN_CAT_TOPICS } from "@/content/india/cat-mba";

export default function CatMbaProductPage() {
  return (
    <CourseProductPageTemplate
      config={{
        breadcrumbTag: "India · CAT (IIM & Tier-1 MBA)",
        heroBadge: "QA, DILR & VARC · 95–99+ Percentile",
        titleMain: "CAT MBA",
        titleAccent: "sectional speed & accuracy.",
        heroDescription:
          "Strengthen Quantitative Ability, Data Interpretation & Logical Reasoning, and VARC precision with timed sectional mocks and Mistake Journal retry.",
        diagnosticHref: "/exam/cat-mba-baseline-diagnostic",
        freeSampleTopicId: "topic-in-cat-qa1",
        freeSampleLabel: "Try Free Module QA1",
        packProductId: "prod-in-cat-pack",
        weeklyProductId: "prod-weekly-in-cat-membership",
        packCardTitle: "CAT MBA Complete Pack",
        packPriceLabel: "£44.99",
        packBulletPoints: [
          "Free 12-question CAT Baseline Diagnostic (QA, DILR & VARC)",
          "All 6 QA, DILR & VARC Study Guides & Shortcut Frameworks",
          "Step-marked Arithmetic, Algebra & Geometry drills",
          "Timed QA & DILR/VARC Sectional Mock Examinations",
          "Mistake Journal & Spaced Retry for every dropped mark",
        ],
        weeklyCardTitle: "Weekly CAT Practice Membership",
        weeklyCardDescription:
          "Fresh 20-minute QA, DILR & VARC sprint every Monday.",
        modulesBadge: "CAT Syllabus Coverage",
        modulesHeading: "Six structured QA, DILR & VARC modules.",
        enrolmentBadge: "CAT MBA Enrolment Options",
        enrolmentHeading: "Choose full-syllabus access or weekly Monday sprints.",
        topics: IN_CAT_TOPICS,
        hasPackEntitlement: (e) => Boolean(e.hasInCatPack),
        hasWeeklyEntitlement: (e) => Boolean(e.hasInCatWeeklyMembership),
        faqs: [
          {
            q: "Does this cover all three CAT sections (QA, DILR, VARC)?",
            a: "Yes. Modules QA1–QA3 cover Arithmetic, Algebra/Logs, and Geometry/Numbers; LR1–DI2 cover Seating, Tournaments, and Venn Min-Max; VA1 covers Para-Summary & Odd-One-Out.",
          },
          {
            q: "How does it improve 95–99+ percentile accuracy?",
            a: "By training fast mental shortcuts (km/h to m/s, Vieta root sums, N-1 knockout rules) and capturing errors into your Mistake Journal.",
          },
          {
            q: "What is the difference between £44.99 one-time and £7.99/mo?",
            a: "The £44.99 Complete Pack unlocks all 6 modules and sectional mocks immediately. The £7.99/mo membership delivers a fresh 20-minute sprint every Monday.",
          },
          {
            q: "Can I review missed questions after a timed mock?",
            a: "Yes. Every mock generates a full worked-solution breakdown and queues missed items for spaced retry.",
          },
        ],
      }}
    />
  );
}
