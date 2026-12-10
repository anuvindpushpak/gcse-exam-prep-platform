"use client";

import React from "react";
import { CourseProductPageTemplate } from "@/components/commerce/CourseProductPageTemplate";
import { US_GRE_TOPICS } from "@/content/usa/gre-general";

export default function GreGeneralProductPage() {
  return (
    <CourseProductPageTemplate
      config={{
        breadcrumbTag: "United States · GRE General Test (320+)",
        heroBadge: "MS, MPP & PhD Graduate Admissions",
        titleMain: "GRE General Test",
        titleAccent: "320+ analytical precision.",
        heroDescription:
          "Strengthen Quantitative Comparison, Algebra, Data Spread, Text Completion, Sentence Equivalence, and Scholarly Reading Comprehension for competitive US graduate admissions.",
        diagnosticHref: "/exam/gre-general-baseline-diagnostic",
        freeSampleTopicId: "topic-us-gre-qc",
        freeSampleLabel: "Try Free Module GRE-Q1",
        packProductId: "prod-us-gre-pack",
        weeklyProductId: "prod-weekly-us-gre-membership",
        packCardTitle: "GRE General Complete Pack",
        packPriceLabel: "£44.99",
        packBulletPoints: [
          "Free 12-question GRE General Baseline Diagnostic",
          "All 6 Quantitative & Verbal Study Guides",
          "500+ Verified QC, Algebra, TC & SE Drills",
          "Timed Quantitative & Verbal Mock Sections",
          "Mistake Journal & Spaced Retry for every dropped mark",
        ],
        weeklyCardTitle: "Weekly GRE Practice Membership",
        weeklyCardDescription:
          "Fresh 20-minute Quant & Verbal sprint every Monday.",
        modulesBadge: "GRE General Curriculum",
        modulesHeading: "Six structured Quantitative & Verbal modules.",
        enrolmentBadge: "GRE General Enrolment Options",
        enrolmentHeading: "Choose full-syllabus access or weekly Monday sprints.",
        topics: US_GRE_TOPICS,
        hasPackEntitlement: (e) => Boolean(e.hasUsGrePack),
        hasWeeklyEntitlement: (e) => Boolean(e.hasUsGreWeeklyMembership),
        faqs: [
          {
            q: "Does this cover GRE Quantitative Comparison and Verbal?",
            a: "Yes. Modules GRE-Q1–Q3 cover Quantitative Comparison, Algebra, Geometry & Standard Deviation, while GRE-V1–V3 cover Text Completion, Sentence Equivalence, and Reading Comprehension.",
          },
          {
            q: "How many unique GRE questions are included?",
            a: "Over 500 verified questions, with non-repeating weekly Monday sprints until all 500+ items are completed.",
          },
          {
            q: "What is the difference between £44.99 one-time and £7.99/mo?",
            a: "The £44.99 Complete Pack unlocks all 6 modules and Mock Sections immediately. The £7.99/mo membership delivers a fresh sprint every Monday.",
          },
          {
            q: "Can I review missed questions after a timed section?",
            a: "Yes. Every submission generates full worked rationales and queues missed questions in your Mistake Journal.",
          },
        ],
      }}
    />
  );
}
