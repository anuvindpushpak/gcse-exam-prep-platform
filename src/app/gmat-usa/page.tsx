"use client";

import React from "react";
import { CourseProductPageTemplate } from "@/components/commerce/CourseProductPageTemplate";
import { US_GMAT_TOPICS } from "@/content/usa/gmat-usa";

export default function GmatUsaProductPage() {
  return (
    <CourseProductPageTemplate
      config={{
        breadcrumbTag: "United States · GMAT USA (Focus Edition)",
        heroBadge: "M7 & Top-20 US MBA Admissions · 655–735+",
        titleMain: "GMAT USA",
        titleAccent: "Focus Edition mastery.",
        heroDescription:
          "Targeted error reduction across Quantitative Reasoning, Verbal Critical Reasoning & Reading Comprehension, and Data Insights for M7 and Top-20 US MBA programmes.",
        diagnosticHref: "/exam/gmat-usa-focus-baseline-diagnostic",
        freeSampleTopicId: "topic-us-gmat-quant1",
        freeSampleLabel: "Try Free Module UGM1",
        packProductId: "prod-us-gmat-pack",
        weeklyProductId: "prod-weekly-us-gmat-membership",
        packCardTitle: "GMAT USA Complete Pack",
        packPriceLabel: "$59.99",
        packBulletPoints: [
          "Free 12-question GMAT USA Baseline Diagnostic",
          "All 6 Quant, CR, RC & Data Insights Study Guides",
          "500+ Verified Practice & Data Sufficiency Drills",
          "Timed Quant & Verbal/Data Insights Mock Papers",
          "Mistake Journal & Spaced Retry for every dropped mark",
        ],
        weeklyCardTitle: "Weekly GMAT USA Membership",
        weeklyCardDescription:
          "Fresh 20-minute Quant, CR & Data Sufficiency sprint every Monday.",
        modulesBadge: "GMAT USA Curriculum",
        modulesHeading: "Six structured Quant, Verbal & Data Insights modules.",
        enrolmentBadge: "GMAT USA Enrolment Options",
        enrolmentHeading: "Choose full-syllabus access or weekly Monday sprints.",
        topics: US_GMAT_TOPICS,
        hasPackEntitlement: (e) => Boolean(e.hasUsGmatPack),
        hasWeeklyEntitlement: (e) => Boolean(e.hasUsGmatWeeklyMembership),
        faqs: [
          {
            q: "Is this aligned with the GMAT Focus Edition?",
            a: "Yes. Geometry and Sentence Correction are removed, with full focus on Arithmetic/Algebra Quant, Critical Reasoning, Reading Comprehension, and Data Insights.",
          },
          {
            q: "How many unique practice questions are included?",
            a: "Over 500 verified questions across all 6 modules, with zero repeats for weekly subscribers until all 500+ unique items are served.",
          },
          {
            q: "What is the difference between $59.99 one-time and $9.99/mo?",
            a: "The $59.99 Complete Pack unlocks all 6 modules and Mock Papers at once. The $9.99/mo membership delivers a fresh 20-minute sprint every Monday.",
          },
          {
            q: "Are step-by-step Quant solutions included?",
            a: "Yes. Quantitative problems award M1 + A1 method credit with full worked explanations.",
          },
        ],
      }}
    />
  );
}
