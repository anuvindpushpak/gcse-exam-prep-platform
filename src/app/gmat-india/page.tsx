"use client";

import React from "react";
import { CourseProductPageTemplate } from "@/components/commerce/CourseProductPageTemplate";
import { IN_GMAT_TOPICS } from "@/content/india/gmat-india";

export default function GmatIndiaProductPage() {
  return (
    <CourseProductPageTemplate
      config={{
        breadcrumbTag: "India · GMAT Focus Edition (655–705+)",
        heroBadge: "ISB, IIM PGPX & Global MBA Admissions",
        titleMain: "GMAT India",
        titleAccent: "Focus Edition mastery.",
        heroDescription:
          "Calibrated for Indian MBA applicants targeting 655+ and 705+ scores across Quantitative Reasoning, Verbal Reasoning, and Data Insights.",
        diagnosticHref: "/exam/gmat-india-focus-baseline-diagnostic",
        freeSampleTopicId: "topic-in-gmat-quant1",
        freeSampleLabel: "Try Free Module GM1",
        packProductId: "prod-in-gmat-pack",
        weeklyProductId: "prod-weekly-in-gmat-membership",
        packCardTitle: "GMAT Focus Complete Pack",
        packPriceLabel: "£49.99",
        packBulletPoints: [
          "Free 12-question GMAT Focus Baseline Diagnostic",
          "All 6 Quant, Critical Reasoning, RC & Data Insights Guides",
          "Step-marked Quant & Data Sufficiency pacing drills",
          "Timed Quant & Verbal/Data Insights Mock Examinations",
          "Mistake Journal & Spaced Retry for every dropped mark",
        ],
        weeklyCardTitle: "Weekly GMAT Practice Membership",
        weeklyCardDescription:
          "Fresh 20-minute Quant, CR & Data Sufficiency sprint every Monday.",
        modulesBadge: "GMAT Focus Curriculum",
        modulesHeading: "Six structured Quant, Verbal & Data Insights modules.",
        enrolmentBadge: "GMAT India Enrolment Options",
        enrolmentHeading: "Choose full-syllabus access or weekly Monday sprints.",
        topics: IN_GMAT_TOPICS,
        hasPackEntitlement: (e) => Boolean(e.hasInGmatPack),
        hasWeeklyEntitlement: (e) => Boolean(e.hasInGmatWeeklyMembership),
        faqs: [
          {
            q: "Is this updated for the GMAT Focus Edition?",
            a: "Yes. Geometry and Sentence Correction are excluded, with full focus on Arithmetic/Algebra Quant, Critical Reasoning, Reading Comprehension, and Data Insights (including Data Sufficiency).",
          },
          {
            q: "How does it help Indian applicants reach 655–705+?",
            a: "By pinpointing subtle traps—such as linear percentage addition, Data Sufficiency negative roots, and CR assumption gaps—and scheduling them in your Mistake Journal.",
          },
          {
            q: "What is the difference between £49.99 one-time and £7.99/mo?",
            a: "The £49.99 Complete Pack unlocks all 6 modules and both Mock Papers at once. The £7.99/mo membership generates a fresh 20-minute sprint every Monday.",
          },
          {
            q: "Are step-by-step Quant solutions included?",
            a: "Yes. Quantitative problems award M1 + A1 method credit and show complete worked steps.",
          },
        ],
      }}
    />
  );
}
