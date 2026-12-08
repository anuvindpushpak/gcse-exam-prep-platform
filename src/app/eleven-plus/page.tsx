"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  Lock,
  Sparkles,
  Users,
} from "lucide-react";
import { usePlatform } from "@/components/providers/PlatformProvider";
import { CategoryEnrolmentSection } from "@/components/commerce/CategoryEnrolmentSection";
import { ParentStudentFaqSection } from "@/components/commerce/ParentStudentFaqSection";
import { ELEVEN_PLUS_TOPICS } from "@/content/eleven-plus/topics";

export default function ElevenPlusProductPage() {
  const { isAuthenticated, products, entitlements, openCheckout, openAuth } =
    usePlatform();
  const hasElevenPlusPack = Boolean(
    isAuthenticated && entitlements.hasElevenPlusPack
  );
  const hasWeeklyElevenPlus = Boolean(
    isAuthenticated && entitlements.hasElevenPlusWeeklyMembership
  );
  const elevenPlusProducts = products.filter(
    (p) =>
      p.id === "prod-11plus-entrance-pack" ||
      p.id === "prod-weekly-11plus-membership"
  );
  const ownedElevenPlusProductIds = [
    ...(hasElevenPlusPack ? ["prod-11plus-entrance-pack"] : []),
    ...(hasWeeklyElevenPlus ? ["prod-weekly-11plus-membership"] : []),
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
              11+ Grammar Entrance · Year 5–6
            </span>
            {hasElevenPlusPack ? (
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
              <Award className="h-3.5 w-3.5" />
              <span>Year 5–6 · GL &amp; CEM Selective Entrance</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight leading-[1.1]">
              11+ Grammar Entrance{" "}
              <span className="italic font-normal text-[#0F4C3A]">
                calm speed &amp; accuracy.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#57554F] leading-relaxed max-w-2xl">
              Structured preparation across 11+ Mathematics, Verbal Reasoning,
              and Non-Verbal Reasoning — built to develop confident exam-day
              pacing without burnout, with clear Guardian Readiness updates.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/exam/11-plus-grammar-entrance-baseline-diagnostic"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0F4C3A] px-7 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
              >
                <span>Start Free 12-Question Diagnostic</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/topics/topic-11p-num"
                className="inline-flex items-center gap-2 rounded-full border border-[#141413] bg-white px-6 py-4 text-sm font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-all"
              >
                <BookOpen className="h-4 w-4" />
                <span>Try Free Module 11P-M1</span>
              </Link>
            </div>
          </div>

          {/* Pricing Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-[2rem] border border-[#E8E4DB] bg-white p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#E6F0EC] px-3 py-1 text-xs font-semibold text-[#0F4C3A]">
                  Complete 11+ Pack
                </span>
                <span className="font-serif text-3xl font-medium text-[#141413]">
                  £34.99
                </span>
              </div>

              <p className="text-sm text-[#57554F] leading-relaxed">
                One-time purchase unlocking all 6 Maths, Verbal &amp; Non-Verbal
                Reasoning modules, Paper 1 &amp; Paper 2 timed mocks, Mistake
                Journal, and Guardian Readiness tracking.
              </p>

              <ul className="space-y-2.5 text-xs text-[#3D3B37]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0F4C3A] shrink-0" />
                  <span>All 6 Maths, VR &amp; NVR Study Guides &amp; Tips</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0F4C3A] shrink-0" />
                  <span>Paper 1 (Maths) &amp; Paper 2 (VR &amp; NVR) Mocks</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0F4C3A] shrink-0" />
                  <span>Mistake Journal &amp; Parent Readiness Dashboard</span>
                </li>
              </ul>

              {hasElevenPlusPack ? (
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
                  onClick={() => openCheckout("prod-11plus-entrance-pack")}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#141413] px-6 py-3.5 text-xs font-semibold text-white hover:bg-[#0F4C3A] transition-colors"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Unlock 11+ Complete Pack · £34.99</span>
                </button>
              )}
            </div>

            {/* Weekly Membership */}
            <div className="rounded-3xl border border-[#E8E4DB] bg-white/80 p-6 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#0F4C3A]">
                  Weekly 11+ Practice Membership · £7.99/mo
                </div>
                <p className="text-xs text-[#6E6B64]">
                  Fresh 20-minute Maths, VR &amp; NVR sprint every Monday.
                </p>
              </div>
              {hasWeeklyElevenPlus ? (
                <span className="shrink-0 rounded-full bg-[#E6F0EC] px-3 py-1.5 text-xs font-semibold text-[#0F4C3A]">
                  Active
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => openCheckout("prod-weekly-11plus-membership")}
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
              Maths · Verbal · Non-Verbal Reasoning
            </span>
            <h2 className="font-serif text-3xl font-medium text-[#141413]">
              Calm, structured Year 5–6 selective entrance preparation.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ELEVEN_PLUS_TOPICS.map((topic) => {
              const unlocked = topic.isFreeSample || hasElevenPlusPack;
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
              GL &amp; CEM Style Mocks
            </h3>
            <p className="text-xs text-[#57554F] leading-relaxed">
              Separate timed simulations for 11+ Mathematics and Verbal /
              Non-Verbal Reasoning.
            </p>
          </div>
          <div className="space-y-2">
            <Award className="h-5 w-5 text-[#0F4C3A]" />
            <h3 className="font-serif text-lg font-medium">
              Trap-Aware Feedback
            </h3>
            <p className="text-xs text-[#57554F] leading-relaxed">
              Spots common 11+ pitfalls like reverse percentages, minute-to-hour
              conversion, and cube-net wrapping.
            </p>
          </div>
          <div className="space-y-2">
            <Users className="h-5 w-5 text-[#0F4C3A]" />
            <h3 className="font-serif text-lg font-medium">
              Transparent Parent Hub
            </h3>
            <p className="text-xs text-[#57554F] leading-relaxed">
              Clear readiness tracking across Maths, Verbal, and Spatial
              reasoning without parent-led guesswork.
            </p>
          </div>
        </section>
      </div>

      <CategoryEnrolmentSection
        badgeLabel="11+ Grammar Entrance Enrolment Options"
        heading="Choose full-syllabus access or weekly Monday sprints."
        products={elevenPlusProducts}
        ownedProductIds={ownedElevenPlusProductIds}
        onSelectProduct={openCheckout}
      />

      <ParentStudentFaqSection
        backgroundClassName="bg-white"
        faqs={[
          {
            q: "Is this suitable for both GL Assessment and CEM 11+ exams?",
            a: "Yes. All 6 modules and both Mock Papers cover the core Year 5–6 GL and CEM skills across 11+ Mathematics, Verbal Reasoning, and Non-Verbal/Spatial Reasoning.",
          },
          {
            q: "How does it avoid overwhelming Year 5–6 children?",
            a: "Short, calm 20-minute sprints and clear step-by-step explanations build confidence and exam-day pacing without high-pressure cramming.",
          },
          {
            q: "What is the difference between £34.99 one-time and £7.99/mo?",
            a: "The £34.99 pack unlocks all 6 Maths, VR & NVR modules and both Mock Papers at once. The £7.99/mo membership delivers a fresh 20-minute mixed sprint every Monday.",
          },
          {
            q: "How do parents see where their child needs practice?",
            a: "Every student account links to a plain-English Guardian Dashboard highlighting accuracy, pacing, and Mistake Journal items across Maths, VR, and NVR.",
          },
        ]}
      />
    </div>
  );
}
