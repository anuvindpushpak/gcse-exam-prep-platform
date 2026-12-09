"use client";

import React from "react";
import { CourseProductPageTemplate } from "@/components/commerce/CourseProductPageTemplate";
import { IN_UPSC_TOPICS } from "@/content/india/upsc-cse";

export default function UpscCseProductPage() {
  return (
    <CourseProductPageTemplate
      config={{
        breadcrumbTag: "India · UPSC Civil Services (CSE)",
        heroBadge: "Prelims GS Paper I & CSAT Paper II",
        titleMain: "UPSC Civil Services",
        titleAccent: "Prelims & CSAT mastery.",
        heroDescription:
          "Eliminate negative-marking traps across Polity, Indian Economy, Modern History, Geography, Science & Tech, and CSAT aptitude with structured diagnostic feedback.",
        diagnosticHref: "/exam/upsc-cse-prelims-baseline-diagnostic",
        freeSampleTopicId: "topic-in-upsc-polity",
        freeSampleLabel: "Try Free Module GS1",
        packProductId: "prod-in-upsc-pack",
        weeklyProductId: "prod-weekly-in-upsc-membership",
        packCardTitle: "UPSC CSE Complete Pack",
        packPriceLabel: "£44.99",
        packBulletPoints: [
          "Free 12-question UPSC Prelims Baseline Diagnostic",
          "All 6 GS Paper I & CSAT Study Guides & Constitutional Notes",
          "Trap-aware elimination drills across Polity, Economy & Geo",
          "Timed GS Paper I & CSAT Paper II Mock Examinations",
          "Mistake Journal & Spaced Retry for every dropped mark",
        ],
        weeklyCardTitle: "Weekly UPSC Practice Membership",
        weeklyCardDescription:
          "Fresh 20-minute GS + CSAT Prelims sprint every Monday.",
        modulesBadge: "UPSC Prelims Syllabus",
        modulesHeading: "Six structured Prelims GS & CSAT modules.",
        enrolmentBadge: "UPSC CSE Enrolment Options",
        enrolmentHeading: "Choose full-syllabus access or weekly Monday sprints.",
        topics: IN_UPSC_TOPICS,
        hasPackEntitlement: (e) => Boolean(e.hasInUpscPack),
        hasWeeklyEntitlement: (e) => Boolean(e.hasInUpscWeeklyMembership),
        faqs: [
          {
            q: "Does this cover both Prelims GS Paper I and CSAT Paper II?",
            a: "Yes. Modules GS1–GS5 cover Polity, Economy, Modern History, Geography/Environment, and Science & Tech, while the CSAT module and Paper II mock cover quantitative aptitude.",
          },
          {
            q: "How does it help reduce negative marking in Prelims?",
            a: "Every question diagnoses common UPSC elimination traps and logs missed items into your Mistake Journal for spaced retry.",
          },
          {
            q: "What is the difference between £44.99 one-time and £7.99/mo?",
            a: "The £44.99 Complete Pack unlocks all 6 modules and both Mock Papers immediately. The £7.99/mo membership delivers a fresh 20-minute sprint every Monday.",
          },
          {
            q: "Can mentors or parents track Prelims readiness?",
            a: "Yes. Every account includes a linked Readiness Dashboard showing accuracy across Polity, Economy, History, Geography, Science, and CSAT.",
          },
        ],
      }}
    />
  );
}
