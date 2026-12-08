"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  FileText,
  Lock,
  Sparkles,
  Users,
} from "lucide-react";
import { usePlatform } from "@/components/providers/PlatformProvider";
import { CategoryEnrolmentSection } from "@/components/commerce/CategoryEnrolmentSection";
import { ParentStudentFaqSection } from "@/components/commerce/ParentStudentFaqSection";
import { ALEVEL_MATHS_TOPICS } from "@/content/alevel-maths/topics";

export default function ALevelMathsProductPage() {
  const { isAuthenticated, products, entitlements, openCheckout, openAuth } =
    usePlatform();
  const hasALevelPack = Boolean(
    isAuthenticated && entitlements.hasALevelMathsPack
  );
  const hasWeeklyALevel = Boolean(
    isAuthenticated && entitlements.hasALevelMathsWeeklyMembership
  );
  const alevelProducts = products.filter(
    (p) =>
      p.id === "prod-alevel-maths-pack" ||
      p.id === "prod-weekly-alevel-maths-membership"
  );
  const ownedALevelProductIds = [
    ...(hasALevelPack ? ["prod-alevel-maths-pack"] : []),
    ...(hasWeeklyALevel ? ["prod-weekly-alevel-maths-membership"] : []),
  ];

  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      {/* Breadcrumb Bar */}
      <div className="mx-auto max-w-6xl px-6 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E4DB] pb-4 text-xs text-[#6E6B64]">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 font-medium text-[#3D3B37] hover:text-[#0F4C3A] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Products</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="font-mono uppercase tracking-wider text-[#0F4C3A] font-semibold">
              A-Level Mathematics · Pure, Mechanics &amp; Statistics
            </span>
            {hasALevelPack ? (
              <Link
                href="/dashboard"
                className="font-semibold text-[#0F4C3A] underline underline-offset-4"
              >
                Open Your Student Hub →
              </Link>
            ) : !isAuthenticated ? (
              <button
                type="button"
                onClick={() => openAuth("SIGN_IN")}
                className="font-semibold text-[#141413] underline underline-offset-4 hover:text-[#0F4C3A]"
              >
                Already enrolled? Sign in →
              </button>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24 space-y-20">
        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E8E4DB] bg-white px-4 py-1.5 text-xs font-medium text-[#0F4C3A]">
              <Compass className="h-3.5 w-3.5" />
              <span>Edexcel, AQA & OCR · Year 12–13 · Grades A*–B</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight leading-[1.1]">
              A-Level Mathematics{" "}
              <span className="italic font-normal text-[#0F4C3A]">
                Pure, Mechanics &amp; Statistics.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#57554F] leading-relaxed max-w-2xl">
              Built for sixth-form students targeting competitive university
              STEM offers. Practise calculus, radians, series, SUVAT mechanics,
              and Normal/Binomial statistics with symbolic M1 + A1 step marking.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/exam/alevel-mathematics-baseline-diagnostic"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0F4C3A] px-7 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
              >
                <span>Start Free 12-Question Diagnostic</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/topics/topic-al-pure1"
                className="inline-flex items-center gap-2 rounded-full border border-[#141413] bg-white px-6 py-4 text-sm font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-all"
              >
                <BookOpen className="h-4 w-4" />
                <span>Try Free Module AL1</span>
              </Link>
            </div>
          </div>

          {/* Pricing Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-[2rem] border border-[#E8E4DB] bg-white p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#E6F0EC] px-3 py-1 text-xs font-semibold text-[#0F4C3A]">
                  Complete A-Level Pack
                </span>
                <span className="font-serif text-3xl font-medium text-[#141413]">
                  £49.99
                </span>
              </div>

              <p className="text-sm text-[#57554F] leading-relaxed">
                One-time purchase unlocking all 6 A-Level Mathematics modules,
                Paper 1 (Pure) &amp; Paper 2 (Statistics &amp; Mechanics) timed
                mock exams, Mistake Journal, and Guardian Readiness tracking.
              </p>

              <ul className="space-y-2.5 text-xs text-[#3D3B37]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0F4C3A] shrink-0" />
                  <span>All 6 Pure, Mechanics &amp; Statistics Study Guides</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0F4C3A] shrink-0" />
                  <span>Symbolic M1 + A1 Calculus, SUVAT &amp; Stats Drills</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0F4C3A] shrink-0" />
                  <span>Paper 1 (Pure) &amp; Paper 2 (Applied) Mock Exams</span>
                </li>
              </ul>

              {hasALevelPack ? (
                <Link
                  href="/dashboard"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E6F0EC] px-6 py-3.5 text-xs font-semibold text-[#0F4C3A]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Pack Active · Open Student Hub</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => openCheckout("prod-alevel-maths-pack")}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#141413] px-6 py-3.5 text-xs font-semibold text-white hover:bg-[#0F4C3A] transition-colors"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Unlock A-Level Maths Pack · £49.99</span>
                </button>
              )}
            </div>

            {/* Weekly Membership */}
            <div className="rounded-3xl border border-[#E8E4DB] bg-white/80 p-6 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#0F4C3A]">
                  Weekly A-Level Practice Membership · £7.99/mo
                </div>
                <p className="text-xs text-[#6E6B64]">
                  Fresh 25-minute Pure, Mechanics &amp; Stats sprint every Monday.
                </p>
              </div>
              {hasWeeklyALevel ? (
                <span className="shrink-0 rounded-full bg-[#E6F0EC] px-3 py-1.5 text-xs font-semibold text-[#0F4C3A]">
                  Active
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    openCheckout("prod-weekly-alevel-maths-membership")
                  }
                  className="shrink-0 rounded-full border border-[#0F4C3A] px-4 py-2 text-xs font-semibold text-[#0F4C3A] hover:bg-[#0F4C3A] hover:text-white transition-colors"
                >
                  Join · £7.99/mo
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 6 Syllabus Modules */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0F4C3A]">
              Pure · Mechanics · Statistics
            </span>
            <h2 className="font-serif text-3xl font-medium text-[#141413]">
              Structured Year 12–13 preparation for top STEM offers.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALEVEL_MATHS_TOPICS.map((topic) => {
              const unlocked = topic.isFreeSample || hasALevelPack;
              return (
                <div
                  key={topic.id}
                  className="rounded-3xl border border-[#E8E4DB] bg-white p-7 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-[#0F4C3A]">
                        {topic.code} · {topic.domain}
                      </span>
                      {unlocked ? (
                        <span className="rounded-full bg-[#E6F0EC] px-2.5 py-0.5 text-[10px] font-semibold text-[#0F4C3A]">
                          {topic.isFreeSample ? "Free Sample" : "Unlocked"}
                        </span>
                      ) : (
                        <Lock className="h-3.5 w-3.5 text-[#6E6B64]" />
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-medium text-[#141413]">
                      {topic.name}
                    </h3>
                    <p className="text-xs text-[#57554F] leading-relaxed">
                      {topic.description}
                    </p>
                  </div>

                  <Link
                    href={`/topics/${topic.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C3A] hover:underline"
                  >
                    <span>
                      {unlocked
                        ? "Open Study Guide & Drill"
                        : "Preview Study Guide"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Summary */}
        <section className="rounded-[2rem] border border-[#E8E4DB] bg-white p-8 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <FileText className="h-5 w-5 text-[#0F4C3A]" />
            <h3 className="font-serif text-lg font-medium">
              Pure &amp; Applied Mocks
            </h3>
            <p className="text-xs text-[#57554F] leading-relaxed">
              Separate timed Paper 1 (Pure) and Paper 2 (Statistics &amp;
              Mechanics) exam simulations.
            </p>
          </div>
          <div className="space-y-2">
            <Compass className="h-5 w-5 text-[#0F4C3A]" />
            <h3 className="font-serif text-lg font-medium">
              Symbolic M1 + A1 Grading
            </h3>
            <p className="text-xs text-[#57554F] leading-relaxed">
              Every integration, discriminant, SUVAT, and Z-score problem awards
              step-by-step method marks.
            </p>
          </div>
          <div className="space-y-2">
            <Users className="h-5 w-5 text-[#0F4C3A]" />
            <h3 className="font-serif text-lg font-medium">
              Guardian Readiness Link
            </h3>
            <p className="text-xs text-[#57554F] leading-relaxed">
              Transparent sixth-form progress tracking across Pure, Mechanics,
              and Statistics.
            </p>
          </div>
        </section>
      </div>

      <CategoryEnrolmentSection
        badgeLabel="A-Level Mathematics Enrolment Options"
        heading="Choose full-syllabus access or weekly Monday sprints."
        products={alevelProducts}
        ownedProductIds={ownedALevelProductIds}
        onSelectProduct={openCheckout}
      />

      <ParentStudentFaqSection
        backgroundClassName="bg-white"
        faqs={[
          {
            q: "Does this cover Pure, Mechanics, and Statistics?",
            a: "Yes. All three A-Level Mathematics strands are covered across 6 modules (Algebra, Calculus, Radians, Series, SUVAT Mechanics, and Normal/Binomial Statistics) plus Pure & Applied Mock Papers.",
          },
          {
            q: "How does symbolic M1 + A1 grading help at A-Level?",
            a: "Students earn M1 method credit for intermediate calculus, discriminant, and SUVAT steps even if a final arithmetic slip occurs—mirroring Edexcel, AQA, and OCR mark schemes.",
          },
          {
            q: "What is the difference between £49.99 one-time and £7.99/mo?",
            a: "The £49.99 pack unlocks all 6 A-Level modules and Paper 1 & 2 Mocks immediately. The £7.99/mo membership generates a fresh 25-minute Pure & Applied sprint every Monday.",
          },
          {
            q: "Can parents or guardians track sixth-form progress?",
            a: "Yes. The linked Guardian Dashboard provides calm visibility into readiness across Pure, Mechanics, and Statistics without needing to check homework manually.",
          },
        ]}
      />
    </div>
  );
}
