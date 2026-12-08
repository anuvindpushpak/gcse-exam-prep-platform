"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Feather,
  FileText,
  Lock,
  Sparkles,
  Users,
} from "lucide-react";
import { usePlatform } from "@/components/providers/PlatformProvider";
import { CategoryEnrolmentSection } from "@/components/commerce/CategoryEnrolmentSection";
import { ParentStudentFaqSection } from "@/components/commerce/ParentStudentFaqSection";
import { GCSE_ENGLISH_TOPICS } from "@/content/gcse-english-language/topics";

export default function GcseEnglishProductPage() {
  const { isAuthenticated, products, entitlements, openCheckout, openAuth } =
    usePlatform();
  const hasEnglishPack = Boolean(isAuthenticated && entitlements.hasEnglishPack);
  const hasWeeklyEnglish = Boolean(
    isAuthenticated && entitlements.hasEnglishWeeklyMembership
  );
  const englishProducts = products.filter(
    (p) =>
      p.id === "prod-gcse-english-language-pack" ||
      p.id === "prod-weekly-english-membership"
  );
  const ownedEnglishProductIds = [
    ...(hasEnglishPack ? ["prod-gcse-english-language-pack"] : []),
    ...(hasWeeklyEnglish ? ["prod-weekly-english-membership"] : []),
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
              GCSE English Language · AO1–AO6
            </span>
            {hasEnglishPack ? (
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
              <Feather className="h-3.5 w-3.5" />
              <span>AQA, Edexcel & OCR · AO1–AO6 Mastery</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight leading-[1.1]">
              GCSE English Language{" "}
              <span className="italic font-normal text-[#0F4C3A]">
                for Grades 4–9.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#57554F] leading-relaxed max-w-2xl">
              Move beyond vague feature-spotting. Practise unseen fiction and
              non-fiction analysis, structural shifts, critical evaluation, and
              AO6 punctuation precision with instant examiner-calibrated
              rationales.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/exam/gcse-english-language-baseline-diagnostic"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0F4C3A] px-7 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
              >
                <span>Start Free 12-Question Diagnostic</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/topics/topic-eng-read1"
                className="inline-flex items-center gap-2 rounded-full border border-[#141413] bg-white px-6 py-4 text-sm font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-all"
              >
                <BookOpen className="h-4 w-4" />
                <span>Try Free Module E1</span>
              </Link>
            </div>
          </div>

          {/* Pricing & Instant Enrolment Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-[2rem] border border-[#E8E4DB] bg-white p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#E6F0EC] px-3 py-1 text-xs font-semibold text-[#0F4C3A]">
                  Complete English Pack
                </span>
                <span className="font-serif text-3xl font-medium text-[#141413]">
                  £39.99
                </span>
              </div>

              <p className="text-sm text-[#57554F] leading-relaxed">
                One-time purchase unlocking all 6 AO1–AO6 modules, Paper 1 &
                Paper 2 timed mock exams, Mistake Journal spaced retry, and the
                linked Guardian Dashboard.
              </p>

              <ul className="space-y-2.5 text-xs text-[#3D3B37]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0F4C3A] shrink-0" />
                  <span>All 6 AO1–AO6 Study Guides & Analysis Frameworks</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0F4C3A] shrink-0" />
                  <span>Paper 1 (Fiction) & Paper 2 (Viewpoints) Mock Exams</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0F4C3A] shrink-0" />
                  <span>Examiner Trap Diagnostics & Mistake Journal</span>
                </li>
              </ul>

              {hasEnglishPack ? (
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
                  onClick={() =>
                    openCheckout("prod-gcse-english-language-pack")
                  }
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#141413] px-6 py-3.5 text-xs font-semibold text-white hover:bg-[#0F4C3A] transition-colors"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Unlock English Language Pack · £39.99</span>
                </button>
              )}
            </div>

            {/* Weekly Membership Option */}
            <div className="rounded-3xl border border-[#E8E4DB] bg-white/80 p-6 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#0F4C3A]">
                  Weekly English Practice Membership · £7.99/mo
                </div>
                <p className="text-xs text-[#6E6B64]">
                  Fresh 20-minute unseen extract & AO6 sprint every Monday.
                </p>
              </div>
              {hasWeeklyEnglish ? (
                <span className="shrink-0 rounded-full bg-[#E6F0EC] px-3 py-1.5 text-xs font-semibold text-[#0F4C3A]">
                  Active
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    openCheckout("prod-weekly-english-membership")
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
              Structured AO1–AO6 Curriculum
            </span>
            <h2 className="font-serif text-3xl font-medium text-[#141413]">
              Every reading & writing skill, broken down clearly.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GCSE_ENGLISH_TOPICS.map((topic) => {
              const unlocked = topic.isFreeSample || hasEnglishPack;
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
              Paper 1 & Paper 2 Mocks
            </h3>
            <p className="text-xs text-[#57554F] leading-relaxed">
              Separate timed simulations for Explorations in Creative Reading
              and Writers&apos; Viewpoints &amp; Perspectives.
            </p>
          </div>
          <div className="space-y-2">
            <Feather className="h-5 w-5 text-[#0F4C3A]" />
            <h3 className="font-serif text-lg font-medium">
              AO1–AO6 Trap Feedback
            </h3>
            <p className="text-xs text-[#57554F] leading-relaxed">
              Every question diagnoses common pitfalls like feature-spotting,
              comma splices, or confusing AO1 with AO2.
            </p>
          </div>
          <div className="space-y-2">
            <Users className="h-5 w-5 text-[#0F4C3A]" />
            <h3 className="font-serif text-lg font-medium">
              Guardian Readiness Link
            </h3>
            <p className="text-xs text-[#57554F] leading-relaxed">
              Parents see calm progress across reading inference, structural
              analysis, comparison, and technical accuracy.
            </p>
          </div>
        </section>
      </div>

      <CategoryEnrolmentSection
        badgeLabel="English Language Enrolment Options"
        heading="Choose full-syllabus access or weekly Monday sprints."
        products={englishProducts}
        ownedProductIds={ownedEnglishProductIds}
        onSelectProduct={openCheckout}
      />

      <ParentStudentFaqSection
        backgroundClassName="bg-white"
        faqs={[
          {
            q: "Which GCSE English Language boards are covered?",
            a: "Aligned to AQA (8700), Pearson Edexcel (1EN0), and OCR (J351) assessment objectives AO1–AO6 across Paper 1 (Fiction) and Paper 2 (Writers' Viewpoints).",
          },
          {
            q: "How does Examora mark English reading and SPaG skills?",
            a: "Every question tests examiner-calibrated distinctions (inference vs feature-spotting, structural shifts vs language, comma splices, and AO3 comparison) with instant diagnostic feedback.",
          },
          {
            q: "What is the difference between the £39.99 pack and £7.99/mo?",
            a: "The £39.99 pack unlocks all 6 AO1–AO6 modules and Paper 1 & 2 Mock Exams at once. The £7.99/mo membership delivers a fresh 20-minute unseen sprint every Monday.",
          },
          {
            q: "How do parents monitor English progress?",
            a: "The linked Guardian Dashboard tracks readiness across reading comprehension, evaluation, comparison, and AO6 technical accuracy.",
          },
        ]}
      />
    </div>
  );
}
