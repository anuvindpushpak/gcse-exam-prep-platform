"use client";

import React from "react";
import { CourseProductPageTemplate } from "@/components/commerce/CourseProductPageTemplate";
import { GL_IGCSE_TOPICS } from "@/content/global/igcse-0580";

export default function IgcseMathsProductPage() {
  return (
    <CourseProductPageTemplate
      config={{
        breadcrumbTag: "Global Admissions · Cambridge IGCSE (0580)",
        heroBadge: "International Secondary · Core & Extended (Grades A*–C)",
        titleMain: "Cambridge IGCSE",
        titleAccent: "Mathematics (0580).",
        heroDescription:
          "Structured Paper 2 Non-Calculator and Paper 4 Extended mastery across Number, Algebra, Coordinate Geometry, Circle Theorems, Trigonometry, and Vectors.",
        diagnosticHref: "/exam/cambridge-igcse-0580-baseline-diagnostic",
        freeSampleTopicId: "topic-gl-igcse-number",
        freeSampleLabel: "Try Free Module IGM1",
        packProductId: "prod-gl-igcse-pack",
        weeklyProductId: "prod-weekly-gl-igcse-membership",
        packCardTitle: "IGCSE 0580 Complete Pack",
        packPriceLabel: "£44.99",
        packBulletPoints: [
          "Free 12-question IGCSE 0580 Baseline Diagnostic",
          "All 6 Core & Extended Maths Study Guides",
          "500+ Verified Paper 2 & Paper 4 Practice Drills",
          "Timed Paper 2 Non-Calc & Paper 4 Extended Mocks",
          "Mistake Journal & Spaced Retry for every dropped mark",
        ],
        weeklyCardTitle: "Weekly IGCSE 0580 Membership",
        weeklyCardDescription:
          "Fresh 20-minute Cambridge IGCSE 0580 sprint every Monday.",
        modulesBadge: "Cambridge IGCSE 0580 Curriculum",
        modulesHeading: "Six structured Core & Extended Mathematics modules.",
        enrolmentBadge: "IGCSE 0580 Enrolment Options",
        enrolmentHeading: "Choose full-syllabus access or weekly Monday sprints.",
        topics: GL_IGCSE_TOPICS,
        hasPackEntitlement: (e) => Boolean(e.hasGlIgcsePack),
        hasWeeklyEntitlement: (e) => Boolean(e.hasGlIgcseWeeklyMembership),
        faqs: [
          {
            q: "Does this cover both Core and Extended (0580)?",
            a: "Yes. Core foundations are reinforced in every module alongside Extended topics (functions, circle theorems, 3D trigonometry, vectors, and conditional probability) for Grades A*–C.",
          },
          {
            q: "How many unique practice questions are included?",
            a: "Over 500 verified questions across all 6 modules, with zero repeats for weekly subscribers until all 500+ unique items are served.",
          },
          {
            q: "What is the difference between £44.99 one-time and £7.99/mo?",
            a: "The £44.99 Complete Pack unlocks all 6 modules and Paper 2 / Paper 4 Mock Papers at once. The £7.99/mo membership delivers a fresh 20-minute sprint every Monday.",
          },
          {
            q: "Are method marks (M1 + A1) supported?",
            a: "Yes. Multi-step solutions award M1 method marks and A1 accuracy marks with full worked explanations and Mistake Journal review.",
          },
        ],
      }}
    />
  );
}
