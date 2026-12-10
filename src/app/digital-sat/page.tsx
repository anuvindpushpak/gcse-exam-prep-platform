"use client";

import React from "react";
import { CourseProductPageTemplate } from "@/components/commerce/CourseProductPageTemplate";
import { US_SAT_TOPICS } from "@/content/usa/digital-sat";

export default function DigitalSatProductPage() {
  return (
    <CourseProductPageTemplate
      config={{
        breadcrumbTag: "United States · Digital SAT (1400–1550+)",
        heroBadge: "College Board Aligned · Math & Reading / Writing",
        titleMain: "Digital SAT",
        titleAccent: "1400–1550+ precision.",
        heroDescription:
          "Master Digital SAT Algebra, Advanced Math, Geometry/Trigonometry, Data Analysis, and Reading & Writing conventions with symbolic step-marking and timed mock modules.",
        diagnosticHref: "/exam/digital-sat-baseline-diagnostic",
        freeSampleTopicId: "topic-us-sat-alg",
        freeSampleLabel: "Try Free Module SAT-M1",
        packProductId: "prod-us-sat-pack",
        weeklyProductId: "prod-weekly-us-sat-membership",
        packCardTitle: "Digital SAT Complete Pack",
        packPriceLabel: "$49.99",
        packBulletPoints: [
          "Free 12-question Digital SAT Baseline Diagnostic",
          "All 6 Math & Reading/Writing Study Guides",
          "500+ Verified Algebra, Geometry & R/W Practice Drills",
          "Timed Math & Reading/Writing Mock Modules",
          "Mistake Journal & Linked Parent Readiness Dashboard",
        ],
        weeklyCardTitle: "Weekly Digital SAT Membership",
        weeklyCardDescription:
          "Fresh 20-minute Math & R/W sprint every Monday.",
        modulesBadge: "Digital SAT Curriculum",
        modulesHeading: "Six structured Math & Reading/Writing modules.",
        enrolmentBadge: "Digital SAT Enrolment Options",
        enrolmentHeading: "Choose full-syllabus access or weekly Monday sprints.",
        topics: US_SAT_TOPICS,
        hasPackEntitlement: (e) => Boolean(e.hasUsSatPack),
        hasWeeklyEntitlement: (e) => Boolean(e.hasUsSatWeeklyMembership),
        faqs: [
          {
            q: "Does this cover both Digital SAT Math and Reading & Writing?",
            a: "Yes. Modules SAT-M1 through SAT-M4 cover Algebra, Advanced Math, Geometry/Trig, and Data, while SAT-RW1 and SAT-RW2 cover Words in Context, Evidence, and Standard English Conventions.",
          },
          {
            q: "How many unique questions are in the Digital SAT bank?",
            a: "Over 500 verified questions, and weekly subscribers never see a repeated question before 500 unique items are served.",
          },
          {
            q: "What is the difference between $49.99 one-time and $9.99/mo?",
            a: "The $49.99 Complete Pack unlocks all 6 modules and Mock Modules immediately. The $9.99/mo membership delivers a fresh sprint every Monday.",
          },
          {
            q: "Can parents track Digital SAT readiness?",
            a: "Yes. Every account links to a Guardian Dashboard showing topic mastery and Mistake Journal retry items.",
          },
        ],
      }}
    />
  );
}
