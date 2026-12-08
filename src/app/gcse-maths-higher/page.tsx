"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Lock,
  Sparkles,
} from "lucide-react";
import { usePlatform } from "@/components/providers/PlatformProvider";
import { ParentStudentFaqSection } from "@/components/commerce/ParentStudentFaqSection";

export default function GcseMathsHigherProductPage() {
  const {
    isAuthenticated,
    topics,
    products,
    entitlements,
    openCheckout,
    openAuth,
  } = usePlatform();

  const higherTopics = topics.filter(
    (t) => t.tier === "HIGHER" && !t.id.startsWith("topic-al-")
  );
  const higherProducts = products.filter(
    (p) =>
      p.id === "prod-gcse-maths-higher-pack" ||
      p.id === "prod-weekly-maths-higher-membership"
  );
  const hasUnlockedHigher = Boolean(
    isAuthenticated && entitlements.hasHigherPack
  );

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
            <span>Back to Product Catalog</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="font-mono uppercase tracking-wider text-[#0F4C3A] font-semibold">
              Higher Tier · Grades 6–9 Target
            </span>
            {hasUnlockedHigher ? (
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

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-6 pt-10 pb-20 sm:pt-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-white px-4 py-1.5 text-xs font-medium text-[#3D3B37] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
              <span>Pearson Edexcel (1MA1H) · AQA (8300H) · OCR (J560H)</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-medium tracking-tight text-[#141413] leading-[1.12]">
              GCSE Mathematics{" "}
              <span className="italic font-normal text-[#0F4C3A]">
                Higher Tier (Grades 6–9).
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#57554F] leading-relaxed max-w-2xl">
              Designed for ambitious Higher Tier students targeting Grades 6 to
              9. Pinpoint gaps across quadratics, surds, trigonometry, proportion,
              and histograms with deterministic M1 + A1 method marking.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
              {hasUnlockedHigher ? (
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0F4C3A] px-8 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
                >
                  <span>Continue in Student Hub</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => openCheckout("prod-gcse-maths-higher-pack")}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0F4C3A] px-8 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Enrol in Higher Pack · £44.99</span>
                </button>
              )}

              <Link
                href="/exam/edexcel-higher-grades-6-9-diagnostic"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#141413] bg-white px-7 py-4 text-sm font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-all"
              >
                <span>Take Free Higher Diagnostic</span>
              </Link>
            </div>
          </div>

          {/* Right Summary Card */}
          {/* Right Product Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-[2rem] border border-[#E8E4DB] bg-white p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-[#E8E4DB] pb-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#0F4C3A]">
                    What You Receive
                  </span>
                  <h2 className="font-serif text-2xl font-medium text-[#141413] mt-1">
                    Higher Tier Complete Pack
                  </h2>
                </div>
                <div className="text-right">
                  <div className="font-serif text-3xl font-semibold text-[#141413]">
                    £44.99
                  </div>
                  <div className="text-[11px] text-[#6E6B64]">
                    One-time payment
                  </div>
                </div>
              </div>

              <ul className="space-y-3.5 text-sm text-[#3D3B37]">
                {[
                  "Free 12-question Higher Tier Baseline Diagnostic",
                  "All 6 Higher Tier syllabus study guides (Surds to Histograms)",
                  "Symbolic M1 + A1 step-by-step method marking",
                  "Higher Mock Papers (Paper 1H Non-Calc & Paper 2H Calc)",
                  "Mistake Journal & Spaced Retry for every dropped mark",
                  "Linked Guardian Dashboard for parent progress tracking",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-[#0F4C3A] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                {hasUnlockedHigher ? (
                  <Link
                    href="/dashboard"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E6F0EC] px-6 py-4 text-sm font-semibold text-[#0F4C3A]"
                  >
                    <span>Active on Your Account — Go to Student Hub →</span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => openCheckout("prod-gcse-maths-higher-pack")}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Unlock Higher Tier Pack · £44.99</span>
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-[#E8E4DB] bg-white/80 p-6 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#0F4C3A]">
                  Weekly Higher Tier Maths Membership · £7.99/mo
                </div>
                <p className="text-xs text-[#6E6B64]">
                  Fresh 25-minute Grades 6–9 Higher sprint every Monday.
                </p>
              </div>
              {isAuthenticated && entitlements.hasHigherWeeklyMembership ? (
                <span className="shrink-0 rounded-full bg-[#E6F0EC] px-3 py-1.5 text-xs font-semibold text-[#0F4C3A]">
                  Active
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    openCheckout("prod-weekly-maths-higher-membership")
                  }
                  className="shrink-0 rounded-full border border-[#0F4C3A] px-4 py-2 text-xs font-semibold text-[#0F4C3A] hover:bg-[#0F4C3A] hover:text-white transition-colors"
                >
                  Join · £7.99/mo
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Six Higher Syllabus Modules */}
      <section className="border-t border-[#E8E4DB] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 space-y-12">
          <div className="max-w-xl space-y-3">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-[#FAF9F5] px-4 py-1.5 text-xs font-medium text-[#3D3B37]">
              <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
              <span>Higher Tier Curriculum</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
              Six Higher Tier modules (Grades 6–9).
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {higherTopics.map((topic, index) => {
              const isUnlocked = topic.isFreeSample || hasUnlockedHigher;
              return (
                <Link
                  key={topic.id}
                  href={`/topics/${topic.id}`}
                  className="group flex flex-col justify-between rounded-3xl border border-[#E8E4DB] bg-[#FAF9F5]/60 p-8 hover:border-[#0F4C3A] hover:bg-white hover:shadow-md transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-[#6E6B64]">
                      <span className="font-mono font-medium uppercase tracking-wider">
                        0{index + 1} · {topic.domain}
                      </span>
                      <span>{topic.weightPercentage}% of exam</span>
                    </div>

                    <h3 className="font-serif text-xl font-medium text-[#141413] group-hover:text-[#0F4C3A] transition-colors">
                      {topic.name}
                    </h3>

                    <p className="text-sm text-[#57554F] leading-relaxed">
                      {topic.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#E8E4DB]/80 flex items-center justify-between text-xs font-semibold">
                    {isUnlocked ? (
                      <>
                        <span className="text-[#0F4C3A] inline-flex items-center gap-1.5">
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>
                            {topic.isFreeSample && !hasUnlockedHigher
                              ? "Preview Free Sample Module"
                              : "Open Study Guide & Practice"}
                          </span>
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#0F4C3A] transition-transform group-hover:translate-x-1" />
                      </>
                    ) : (
                      <>
                        <span className="text-[#6E6B64] inline-flex items-center gap-1.5">
                          <Lock className="h-3.5 w-3.5" />
                          <span>Included in Higher Pack</span>
                        </span>
                        <span className="text-[#0F4C3A]">Unlock →</span>
                      </>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enrolment & Higher Weekly Membership Options */}
      <section className="border-t border-[#E8E4DB] bg-[#FAF9F5] py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-white px-4 py-1.5 text-xs font-medium text-[#3D3B37]">
              <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
              <span>Higher Tier Enrolment Options</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
              Choose full-syllabus access or weekly Monday sprints.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {higherProducts.map((prod) => {
              const isOwned =
                isAuthenticated &&
                ((prod.id === "prod-gcse-maths-higher-pack" &&
                  entitlements.hasHigherPack) ||
                  (prod.id === "prod-weekly-maths-higher-membership" &&
                    entitlements.hasHigherWeeklyMembership));
              const isPrimary = prod.type === "ONE_TIME_PACK";

              return (
                <div
                  key={prod.id}
                  className={`rounded-3xl p-8 sm:p-10 flex flex-col justify-between border transition-all ${
                    isPrimary
                      ? "border-2 border-[#0F4C3A] bg-white shadow-sm"
                      : "border border-[#E8E4DB] bg-white"
                  }`}
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold uppercase tracking-widest text-[#0F4C3A]">
                        {prod.badge || prod.type}
                      </span>
                      <span className="text-[#6E6B64]">{prod.billingLabel}</span>
                    </div>

                    <div>
                      <h3 className="font-serif text-2xl font-medium text-[#141413]">
                        {prod.name}
                      </h3>
                      <div className="mt-3 flex items-baseline gap-2">
                        <span className="font-serif text-4xl font-medium text-[#141413]">
                          {prod.priceFormatted}
                        </span>
                        <span className="text-xs text-[#6E6B64]">
                          {prod.type === "ONE_TIME_PACK"
                            ? "one-time payment"
                            : "per month"}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-[#57554F] leading-relaxed">
                      {prod.description}
                    </p>

                    <ul className="space-y-3 border-t border-[#E8E4DB] pt-6">
                      {prod.features.map((feat, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-[#3D3B37]"
                        >
                          <Check className="h-4 w-4 text-[#0F4C3A] shrink-0 mt-1" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-10 pt-6 border-t border-[#E8E4DB]">
                    {isOwned ? (
                      <Link
                        href="/dashboard"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E6F0EC] px-6 py-3.5 text-sm font-semibold text-[#0F4C3A]"
                      >
                        <span>Active on your account — Open Student Hub</span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openCheckout(prod.id)}
                        className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${
                          isPrimary
                            ? "bg-[#0F4C3A] text-white hover:bg-[#0B382B]"
                            : "border border-[#141413] bg-white text-[#141413] hover:bg-[#141413] hover:text-white"
                        }`}
                      >
                        <Sparkles className="h-4 w-4" />
                        <span>
                          Enrol in {prod.name} · {prod.priceFormatted}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ParentStudentFaqSection
        backgroundClassName="bg-white"
        faqs={[
          {
            q: "Which GCSE Higher Tier exam boards are supported?",
            a: "Aligned to Pearson Edexcel (1MA1H), AQA (8300H), and OCR (J560H) Higher Tier specifications, targeting Grades 6–9 across algebra, surds, exact trigonometry, and conditional probability.",
          },
          {
            q: "How does symbolic M1 + A1 method marking work?",
            a: "Examora evaluates intermediate algebraic steps and exact forms (like surds and π expressions) so students earn M1 method marks even if a final step slips.",
          },
          {
            q: "What is the difference between the £44.99 pack and £7.99/mo?",
            a: "The £44.99 pack unlocks all 6 Higher modules and full Paper 1H & 2H mocks immediately. The £7.99/mo membership delivers a fresh 25-minute Higher sprint every Monday.",
          },
          {
            q: "How do parents track Higher Tier readiness?",
            a: "The linked Guardian Dashboard highlights topic mastery, grade trajectory (Grades 6–9), and Mistake Journal items needing spaced retry.",
          },
        ]}
      />
    </div>
  );
}
