"use client";

import React from "react";
import { CourseProductPageTemplate } from "@/components/commerce/CourseProductPageTemplate";
import { IN_JEE_NEET_TOPICS } from "@/content/india/jee-neet";

export default function JeeNeetProductPage() {
  return (
    <CourseProductPageTemplate
      config={{
        breadcrumbTag: "India · JEE Main & NEET Foundation",
        heroBadge: "Class 11–12 & Dropper · PCM & PCB",
        titleMain: "JEE Main & NEET",
        titleAccent: "concept & numerical mastery.",
        heroDescription:
          "Eliminate negative-marking traps across Physics, Chemistry, JEE Mathematics, and NCERT Biology with symbolic M1 + A1 numerical validation.",
        diagnosticHref: "/exam/jee-neet-foundation-baseline-diagnostic",
        freeSampleTopicId: "topic-in-jn-phys1",
        freeSampleLabel: "Try Free Module JN-P1",
        packProductId: "prod-in-jee-neet-pack",
        weeklyProductId: "prod-weekly-in-jee-neet-membership",
        packCardTitle: "JEE & NEET Complete Pack",
        packPriceLabel: "£49.99",
        packBulletPoints: [
          "Free 12-question JEE & NEET Baseline Diagnostic",
          "All 6 Physics, Chemistry, Maths & Biology Study Guides",
          "Symbolic M1 + A1 Numerical Drills & NCERT Fact Checks",
          "Timed JEE Main (PCM) & NEET (PCB) Mock Examinations",
          "Mistake Journal & Linked Parent Readiness Dashboard",
        ],
        weeklyCardTitle: "Weekly JEE & NEET Membership",
        weeklyCardDescription:
          "Fresh 20-minute PCM & PCB sprint every Monday.",
        modulesBadge: "JEE & NEET Foundation Syllabus",
        modulesHeading: "Six structured Physics, Chemistry, Maths & Bio modules.",
        enrolmentBadge: "JEE & NEET Enrolment Options",
        enrolmentHeading: "Choose full-syllabus access or weekly Monday sprints.",
        topics: IN_JEE_NEET_TOPICS,
        hasPackEntitlement: (e) => Boolean(e.hasInJeeNeetPack),
        hasWeeklyEntitlement: (e) => Boolean(e.hasInJeeNeetWeeklyMembership),
        faqs: [
          {
            q: "Does this support both JEE Main (PCM) and NEET (PCB)?",
            a: "Yes. Physics and Chemistry modules serve both exams, while JN-M1 covers JEE Calculus/Matrices and JN-B1 covers NCERT Genetics/Physiology, with dedicated PCM and PCB Mock Papers.",
          },
          {
            q: "How are numerical physics and chemistry questions marked?",
            a: "Our symbolic engine awards M1 method credit for intermediate steps (such as finding u_y or moles) alongside A1 final numerical accuracy.",
          },
          {
            q: "What is the difference between £49.99 one-time and £7.99/mo?",
            a: "The £49.99 Complete Pack unlocks all 6 modules and both PCM & PCB Mock Papers at once. The £7.99/mo membership delivers a fresh sprint every Monday.",
          },
          {
            q: "How do parents monitor Class 11–12 preparation?",
            a: "Every student account links to a Guardian Dashboard showing subject-wise accuracy, mock scores, and Mistake Journal items.",
          },
        ],
      }}
    />
  );
}
