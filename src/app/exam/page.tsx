"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { usePlatform } from "@/components/providers/PlatformProvider";

type ExamViewTab = "ALL" | "AVAILABLE" | "LOCKED";

export default function ExamRoomSelectionPage() {
  const {
    isAuthenticated,
    activeUser,
    targetStudent,
    assessmentTemplates,
    attempts,
    entitlements,
    intelligenceProfile,
    openCheckout,
    openAuth,
  } = usePlatform();

  const [activeTab, setActiveTab] = useState<ExamViewTab>("ALL");

  const hasFullPack = isAuthenticated && entitlements.hasFullPack;
  const hasHigherPack = Boolean(isAuthenticated && entitlements.hasHigherPack);
  const hasSciencePack = Boolean(
    isAuthenticated && entitlements.hasSciencePack
  );
  const hasEnglishPack = Boolean(
    isAuthenticated && entitlements.hasEnglishPack
  );
  const hasALevelMathsPack = Boolean(
    isAuthenticated && entitlements.hasALevelMathsPack
  );
  const hasElevenPlusPack = Boolean(
    isAuthenticated && entitlements.hasElevenPlusPack
  );
  const hasInUpscPack = Boolean(isAuthenticated && entitlements.hasInUpscPack);
  const hasInGmatPack = Boolean(isAuthenticated && entitlements.hasInGmatPack);
  const hasInCatPack = Boolean(isAuthenticated && entitlements.hasInCatPack);
  const hasInJeeNeetPack = Boolean(
    isAuthenticated && entitlements.hasInJeeNeetPack
  );
  const hasWeeklyAccess = isAuthenticated && entitlements.hasWeeklyMembership;
  const hasHigherWeeklyAccess = Boolean(
    isAuthenticated && entitlements.hasHigherWeeklyMembership
  );
  const hasScienceWeeklyAccess = Boolean(
    isAuthenticated && entitlements.hasScienceWeeklyMembership
  );
  const hasEnglishWeeklyAccess = Boolean(
    isAuthenticated && entitlements.hasEnglishWeeklyMembership
  );
  const hasALevelMathsWeeklyAccess = Boolean(
    isAuthenticated && entitlements.hasALevelMathsWeeklyMembership
  );
  const hasElevenPlusWeeklyAccess = Boolean(
    isAuthenticated && entitlements.hasElevenPlusWeeklyMembership
  );
  const hasInUpscWeeklyAccess = Boolean(
    isAuthenticated && entitlements.hasInUpscWeeklyMembership
  );
  const hasInGmatWeeklyAccess = Boolean(
    isAuthenticated && entitlements.hasInGmatWeeklyMembership
  );
  const hasInCatWeeklyAccess = Boolean(
    isAuthenticated && entitlements.hasInCatWeeklyMembership
  );
  const hasInJeeNeetWeeklyAccess = Boolean(
    isAuthenticated && entitlements.hasInJeeNeetWeeklyMembership
  );

  const diagnosticTemplate =
    assessmentTemplates.find((t) => t.id === "diag-edexcel-foundation") ||
    assessmentTemplates.find((t) => t.mode === "DIAGNOSTIC") ||
    assessmentTemplates[0];
  const higherDiagnosticTemplate = assessmentTemplates.find(
    (t) => t.id === "diag-edexcel-higher"
  );
  const scienceDiagnosticTemplate = assessmentTemplates.find(
    (t) => t.id === "diag-science-trilogy"
  );
  const englishDiagnosticTemplate = assessmentTemplates.find(
    (t) => t.id === "diag-english-language"
  );
  const alevelDiagnosticTemplate = assessmentTemplates.find(
    (t) => t.id === "diag-alevel-maths"
  );
  const elevenPlusDiagnosticTemplate = assessmentTemplates.find(
    (t) => t.id === "diag-11plus-entrance"
  );
  const indiaDiagnostics = assessmentTemplates.filter((t) =>
    t.id.startsWith("diag-in-")
  );

  const mockTemplates = assessmentTemplates.filter(
    (t) => t.mode === "MOCK_EXAM"
  );

  const lockedMocks = mockTemplates.filter((m) => {
    if (m.requiresEntitlement === "IN_UPSC_PACK") return !hasInUpscPack;
    if (m.requiresEntitlement === "IN_GMAT_PACK") return !hasInGmatPack;
    if (m.requiresEntitlement === "IN_CAT_PACK") return !hasInCatPack;
    if (m.requiresEntitlement === "IN_JEE_NEET_PACK") return !hasInJeeNeetPack;
    if (m.requiresEntitlement === "ELEVEN_PLUS_PACK") {
      return !hasElevenPlusPack;
    }
    if (m.requiresEntitlement === "ALEVEL_MATHS_PACK") {
      return !hasALevelMathsPack;
    }
    if (m.requiresEntitlement === "ENGLISH_PACK") return !hasEnglishPack;
    if (m.requiresEntitlement === "SCIENCE_PACK") return !hasSciencePack;
    if (m.requiresEntitlement === "HIGHER_PACK") return !hasHigherPack;
    return !hasFullPack;
  });

  const weeklyTemplates = assessmentTemplates.filter(
    (t) => t.mode === "WEEKLY_CHALLENGE"
  );

  const latestDiagnosticAttempt = attempts.find(
    (a) => a.mode === "DIAGNOSTIC"
  );

  const readiness = intelligenceProfile?.overallReadinessScore || 0;

  // Build unified list of unlocked vs locked items based on user's actual state
  const showAvailableSection = activeTab === "ALL" || activeTab === "AVAILABLE";
  const showUnlockableSection =
    lockedMocks.length > 0 &&
    (activeTab === "ALL" || activeTab === "LOCKED");

  const unlockedTemplates = useMemo(() => {
    const list = [];
    if (diagnosticTemplate) list.push(diagnosticTemplate);
    for (const m of mockTemplates) {
      if (
        (m.requiresEntitlement === "FULL_PACK" && hasFullPack) ||
        (m.requiresEntitlement === "HIGHER_PACK" && hasHigherPack) ||
        (m.requiresEntitlement === "SCIENCE_PACK" && hasSciencePack) ||
        (m.requiresEntitlement === "ENGLISH_PACK" && hasEnglishPack) ||
        (m.requiresEntitlement === "ALEVEL_MATHS_PACK" && hasALevelMathsPack) ||
        (m.requiresEntitlement === "ELEVEN_PLUS_PACK" && hasElevenPlusPack) ||
        (m.requiresEntitlement === "IN_UPSC_PACK" && hasInUpscPack) ||
        (m.requiresEntitlement === "IN_GMAT_PACK" && hasInGmatPack) ||
        (m.requiresEntitlement === "IN_CAT_PACK" && hasInCatPack) ||
        (m.requiresEntitlement === "IN_JEE_NEET_PACK" && hasInJeeNeetPack)
      ) {
        list.push(m);
      }
    }
    for (const w of weeklyTemplates) {
      if (
        (w.requiresEntitlement === "WEEKLY_MEMBERSHIP" && hasWeeklyAccess) ||
        (w.requiresEntitlement === "WEEKLY_HIGHER_MEMBERSHIP" &&
          hasHigherWeeklyAccess) ||
        (w.requiresEntitlement === "WEEKLY_SCIENCE_MEMBERSHIP" &&
          hasScienceWeeklyAccess) ||
        (w.requiresEntitlement === "WEEKLY_ENGLISH_MEMBERSHIP" &&
          hasEnglishWeeklyAccess) ||
        (w.requiresEntitlement === "WEEKLY_ALEVEL_MATHS_MEMBERSHIP" &&
          hasALevelMathsWeeklyAccess) ||
        (w.requiresEntitlement === "WEEKLY_ELEVEN_PLUS_MEMBERSHIP" &&
          hasElevenPlusWeeklyAccess) ||
        (w.requiresEntitlement === "WEEKLY_IN_UPSC_MEMBERSHIP" &&
          hasInUpscWeeklyAccess) ||
        (w.requiresEntitlement === "WEEKLY_IN_GMAT_MEMBERSHIP" &&
          hasInGmatWeeklyAccess) ||
        (w.requiresEntitlement === "WEEKLY_IN_CAT_MEMBERSHIP" &&
          hasInCatWeeklyAccess) ||
        (w.requiresEntitlement === "WEEKLY_IN_JEE_NEET_MEMBERSHIP" &&
          hasInJeeNeetWeeklyAccess)
      ) {
        list.push(w);
      }
    }
    return list;
  }, [
    diagnosticTemplate,
    mockTemplates,
    weeklyTemplates,
    hasFullPack,
    hasHigherPack,
    hasSciencePack,
    hasEnglishPack,
    hasALevelMathsPack,
    hasElevenPlusPack,
    hasInUpscPack,
    hasInGmatPack,
    hasInCatPack,
    hasInJeeNeetPack,
    hasWeeklyAccess,
    hasHigherWeeklyAccess,
    hasScienceWeeklyAccess,
    hasEnglishWeeklyAccess,
    hasALevelMathsWeeklyAccess,
    hasElevenPlusWeeklyAccess,
    hasInUpscWeeklyAccess,
    hasInGmatWeeklyAccess,
    hasInCatWeeklyAccess,
    hasInJeeNeetWeeklyAccess,
  ]);

  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20 space-y-12">
        {/* Exciting Editorial Exam Hall Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-white px-4 py-1.5 text-xs font-medium text-[#3D3B37] shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0F4C3A] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0F4C3A]" />
              </span>
              <span>Examora · Examination Hall</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#141413] tracking-tight leading-[1.1]">
              Step into realistic{" "}
              <span className="italic font-normal text-[#0F4C3A]">
                exam conditions.
              </span>
            </h1>

            <p className="text-base text-[#57554F] leading-relaxed">
              Every paper awards step-by-step <strong>M1 + A1</strong> method
              credit. Your countdown timer only begins once you enter an
              assessment and click <strong>Start the Test</strong>.
            </p>
          </div>

          {/* Personalized Status Pill for Signed-in vs Visitor */}
          <div className="rounded-3xl border border-[#E8E4DB] bg-white p-5 shadow-sm lg:w-80 shrink-0 space-y-3">
            {isAuthenticated ? (
              <>
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F4C3A]">
                    <UserCheck className="h-3.5 w-3.5" />
                    <span>
                      {targetStudent?.firstName || activeUser?.firstName} ·{" "}
                      {activeUser?.selectedBoard || "Edexcel"}
                    </span>
                  </span>
                  <span className="rounded-full bg-[#E6F0EC] px-2.5 py-0.5 text-[10px] font-semibold text-[#0F4C3A]">
                    {hasFullPack ? "Full Pack Active" : "Free Tier"}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-[#E8E4DB] pt-2.5">
                  <span className="text-xs text-[#6E6B64]">
                    Current Readiness
                  </span>
                  <span className="font-serif text-2xl font-medium text-[#141413]">
                    {attempts.length > 0 ? `${readiness}%` : "Ready to Test"}
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#141413]">
                    Visitor Access
                  </span>
                  <span className="rounded-full bg-[#FAF9F5] border border-[#E8E4DB] px-2.5 py-0.5 text-[10px] font-semibold text-[#0F4C3A]">
                    Free Tools Ready
                  </span>
                </div>
                <p className="text-xs text-[#6E6B64] leading-relaxed">
                  Already enrolled?{" "}
                  <button
                    type="button"
                    onClick={() => openAuth("SIGN_IN")}
                    className="font-semibold text-[#0F4C3A] underline underline-offset-2"
                  >
                    Sign in
                  </button>{" "}
                  to access your unlocked mock papers.
                </p>
              </>
            )}
          </div>
        </div>

        {/* Clean Single-Row View Switcher (Simple, Never Busy) */}
        {!hasFullPack && (
          <div className="flex flex-wrap items-center gap-2 border-b border-[#E8E4DB] pb-4">
            {[
              { id: "ALL", label: "All Assessments" },
              {
                id: "AVAILABLE",
                label: isAuthenticated
                  ? "Available to You Now"
                  : "Free for All Visitors",
              },
              { id: "LOCKED", label: "Paid Mock Papers (Unlockable)" },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as ExamViewTab)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#141413] text-white shadow-sm"
                      : "border border-[#E8E4DB] bg-white text-[#57554F] hover:border-[#141413]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {/* SECTION 1: AVAILABLE TO THE USER RIGHT NOW */}
        {showAvailableSection && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0F4C3A]" />
                <h2 className="font-serif text-2xl font-medium text-[#141413]">
                  {hasFullPack
                    ? "Available to You Now — Full Examination Suite"
                    : isAuthenticated
                    ? "Available to You Now (Free Access)"
                    : "Free for All Visitors"}
                </h2>
              </div>
              {hasFullPack && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F0EC] px-3.5 py-1 text-xs font-semibold text-[#0F4C3A]">
                  <Award className="h-3.5 w-3.5" />
                  <span>All Mock Papers & Sprints Unlocked</span>
                </span>
              )}
            </div>

            {/* Featured Baseline Diagnostic Card */}
            {diagnosticTemplate && (
              <div className="rounded-[2rem] border-2 border-[#0F4C3A] bg-white p-8 sm:p-10 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="max-w-2xl space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-3.5 py-1 text-xs font-semibold text-white">
                        <span>FREE · Start Here</span>
                      </span>
                      {latestDiagnosticAttempt && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F0EC] px-3 py-1 text-xs font-semibold text-[#0F4C3A]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>
                            Completed ·{" "}
                            {latestDiagnosticAttempt.percentageScore}%
                          </span>
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#141413]">
                      {diagnosticTemplate.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#57554F] leading-relaxed">
                      {diagnosticTemplate.subtitle}
                    </p>

                    <div className="flex flex-wrap items-center gap-6 pt-1 text-xs font-medium text-[#3D3B37]">
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="h-4 w-4 text-[#0F4C3A]" />
                        <span>
                          {diagnosticTemplate.questionIds.length} Questions ·{" "}
                          {diagnosticTemplate.totalMarks} Marks
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-[#0F4C3A]" />
                        <span>
                          {diagnosticTemplate.timeLimitMinutes} Minutes
                        </span>
                      </span>
                      <span className="text-[#6E6B64]">
                        Instant on-screen Grade 4 report
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                    <Link
                      href={`/exam/${diagnosticTemplate.slug}`}
                      className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0F4C3A] px-7 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
                    >
                      <span>
                        {latestDiagnosticAttempt
                          ? "Retake Diagnostic"
                          : "Start Diagnostic Test"}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    {latestDiagnosticAttempt && (
                      <Link
                        href={`/exam/${diagnosticTemplate.slug}?review=${latestDiagnosticAttempt.id}`}
                        className="inline-flex items-center justify-center rounded-full border border-[#D5CFC2] bg-[#FAF9F5] px-6 py-3 text-xs font-semibold text-[#3D3B37] hover:border-[#141413] transition-colors"
                      >
                        Review Previous Report
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Higher Tier Baseline Diagnostic (Free for All Visitors) */}
            {higherDiagnosticTemplate && (
              <div className="rounded-3xl border border-[#E8E4DB] bg-white p-7 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="rounded-full bg-[#E6F0EC] px-3 py-0.5 font-semibold text-[#0F4C3A]">
                      FREE · Higher Tier (Grades 6–9)
                    </span>
                    <span className="text-[#6E6B64]">
                      {higherDiagnosticTemplate.questionIds.length} Questions ·{" "}
                      {higherDiagnosticTemplate.timeLimitMinutes} mins
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#141413]">
                    {higherDiagnosticTemplate.title}
                  </h3>
                  <p className="text-sm text-[#57554F]">
                    {higherDiagnosticTemplate.subtitle}
                  </p>
                </div>

                <Link
                  href={`/exam/${higherDiagnosticTemplate.slug}`}
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-xs font-semibold text-white hover:bg-[#0F4C3A] transition-colors"
                >
                  <span>Start Higher Diagnostic</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}

            {/* Combined Science (Trilogy) Baseline Diagnostic (Free for All Visitors) */}
            {scienceDiagnosticTemplate && (
              <div className="rounded-3xl border border-[#E8E4DB] bg-white p-7 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="rounded-full bg-[#E6F0EC] px-3 py-0.5 font-semibold text-[#0F4C3A]">
                      FREE · Combined Science (Trilogy)
                    </span>
                    <span className="text-[#6E6B64]">
                      {scienceDiagnosticTemplate.questionIds.length} Questions ·{" "}
                      {scienceDiagnosticTemplate.timeLimitMinutes} mins
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#141413]">
                    {scienceDiagnosticTemplate.title}
                  </h3>
                  <p className="text-sm text-[#57554F]">
                    {scienceDiagnosticTemplate.subtitle}
                  </p>
                </div>

                <Link
                  href={`/exam/${scienceDiagnosticTemplate.slug}`}
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-xs font-semibold text-white hover:bg-[#0F4C3A] transition-colors"
                >
                  <span>Start Science Diagnostic</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}

            {/* GCSE English Language Baseline Diagnostic (Free for All Visitors) */}
            {englishDiagnosticTemplate && (
              <div className="rounded-3xl border border-[#E8E4DB] bg-white p-7 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="rounded-full bg-[#E6F0EC] px-3 py-0.5 font-semibold text-[#0F4C3A]">
                      FREE · English Language (AO1–AO6)
                    </span>
                    <span className="text-[#6E6B64]">
                      {englishDiagnosticTemplate.questionIds.length} Questions ·{" "}
                      {englishDiagnosticTemplate.timeLimitMinutes} mins
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#141413]">
                    {englishDiagnosticTemplate.title}
                  </h3>
                  <p className="text-sm text-[#57554F]">
                    {englishDiagnosticTemplate.subtitle}
                  </p>
                </div>

                <Link
                  href={`/exam/${englishDiagnosticTemplate.slug}`}
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-xs font-semibold text-white hover:bg-[#0F4C3A] transition-colors"
                >
                  <span>Start English Diagnostic</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}

            {/* A-Level Mathematics Baseline Diagnostic (Free for All Visitors) */}
            {alevelDiagnosticTemplate && (
              <div className="rounded-3xl border border-[#E8E4DB] bg-white p-7 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="rounded-full bg-[#E6F0EC] px-3 py-0.5 font-semibold text-[#0F4C3A]">
                      FREE · A-Level Mathematics (Year 12–13)
                    </span>
                    <span className="text-[#6E6B64]">
                      {alevelDiagnosticTemplate.questionIds.length} Questions ·{" "}
                      {alevelDiagnosticTemplate.timeLimitMinutes} mins
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#141413]">
                    {alevelDiagnosticTemplate.title}
                  </h3>
                  <p className="text-sm text-[#57554F]">
                    {alevelDiagnosticTemplate.subtitle}
                  </p>
                </div>

                <Link
                  href={`/exam/${alevelDiagnosticTemplate.slug}`}
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-xs font-semibold text-white hover:bg-[#0F4C3A] transition-colors"
                >
                  <span>Start A-Level Diagnostic</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}

            {/* 11+ Grammar Entrance Baseline Diagnostic (Free for All Visitors) */}
            {elevenPlusDiagnosticTemplate && (
              <div className="rounded-3xl border border-[#E8E4DB] bg-white p-7 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="rounded-full bg-[#E6F0EC] px-3 py-0.5 font-semibold text-[#0F4C3A]">
                      FREE · 11+ Grammar Entrance (Year 5–6)
                    </span>
                    <span className="text-[#6E6B64]">
                      {elevenPlusDiagnosticTemplate.questionIds.length} Questions ·{" "}
                      {elevenPlusDiagnosticTemplate.timeLimitMinutes} mins
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#141413]">
                    {elevenPlusDiagnosticTemplate.title}
                  </h3>
                  <p className="text-sm text-[#57554F]">
                    {elevenPlusDiagnosticTemplate.subtitle}
                  </p>
                </div>

                <Link
                  href={`/exam/${elevenPlusDiagnosticTemplate.slug}`}
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-xs font-semibold text-white hover:bg-[#0F4C3A] transition-colors"
                >
                  <span>Start 11+ Diagnostic</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}

            {/* India Baseline Diagnostics (Free for All Visitors) */}
            {indiaDiagnostics.map((diag) => (
              <div
                key={diag.id}
                className="rounded-3xl border border-[#E8E4DB] bg-white p-7 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="rounded-full bg-[#E6F0EC] px-3 py-0.5 font-semibold text-[#0F4C3A]">
                      FREE · India Entrance
                    </span>
                    <span className="text-[#6E6B64]">
                      {diag.questionIds.length} Questions ·{" "}
                      {diag.timeLimitMinutes} mins
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#141413]">
                    {diag.title}
                  </h3>
                  <p className="text-sm text-[#57554F]">{diag.subtitle}</p>
                </div>

                <Link
                  href={`/exam/${diag.slug}`}
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-xs font-semibold text-white hover:bg-[#0F4C3A] transition-colors"
                >
                  <span>Start Diagnostic</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}

            {/* If Signed In with Any Pack or Weekly Membership, Show Unlocked Mocks & Sprints Grid Right Here */}
            {(hasFullPack ||
              hasHigherPack ||
              hasSciencePack ||
              hasEnglishPack ||
              hasALevelMathsPack ||
              hasElevenPlusPack ||
              hasInUpscPack ||
              hasInGmatPack ||
              hasInCatPack ||
              hasInJeeNeetPack ||
              hasWeeklyAccess ||
              hasHigherWeeklyAccess ||
              hasScienceWeeklyAccess ||
              hasEnglishWeeklyAccess ||
              hasALevelMathsWeeklyAccess ||
              hasElevenPlusWeeklyAccess ||
              hasInUpscWeeklyAccess ||
              hasInGmatWeeklyAccess ||
              hasInCatWeeklyAccess ||
              hasInJeeNeetWeeklyAccess) &&
              unlockedTemplates.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {unlockedTemplates
                  .filter((t) => t.id !== diagnosticTemplate?.id)
                  .map((paper) => {
                    const pastAttempt = attempts
                      .filter((a) => a.templateId === paper.id)
                      .slice(-1)[0];

                    return (
                      <div
                        key={paper.id}
                        className="rounded-3xl border border-[#E8E4DB] bg-white p-7 flex flex-col justify-between space-y-6 shadow-sm hover:border-[#0F4C3A] transition-all"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-xs">
                            <span className="inline-flex items-center gap-1 font-mono font-semibold uppercase text-[#0F4C3A]">
                              <Calculator className="h-3.5 w-3.5" />
                              <span>
                                {paper.calculatorPolicy === "NON_CALCULATOR"
                                  ? "Non-Calculator"
                                  : "Calculator"}
                              </span>
                            </span>
                            {pastAttempt ? (
                              <span className="rounded-full bg-[#E6F0EC] px-2.5 py-0.5 text-[10px] font-semibold text-[#0F4C3A]">
                                Best: {pastAttempt.percentageScore}%
                              </span>
                            ) : (
                              <span className="rounded-full bg-[#FAF9F5] border border-[#E8E4DB] px-2.5 py-0.5 text-[10px] font-medium text-[#57554F]">
                                Ready
                              </span>
                            )}
                          </div>

                          <h3 className="font-serif text-xl font-medium text-[#141413]">
                            {paper.title}
                          </h3>

                          <p className="text-xs text-[#57554F] leading-relaxed">
                            {paper.subtitle}
                          </p>

                          <div className="text-xs text-[#6E6B64]">
                            {paper.timeLimitMinutes} mins · {paper.totalMarks}{" "}
                            marks
                          </div>
                        </div>

                        <div className="pt-4 border-t border-[#E8E4DB] flex items-center justify-between gap-2">
                          <Link
                            href={`/exam/${paper.slug}`}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4C3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0B382B] transition-colors"
                          >
                            <span>
                              {pastAttempt ? "Retake Paper" : "Sit Paper"}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}

            {/* Free Sample Module 01 Drill (Always Available to Everyone) */}
            <div className="rounded-3xl border border-[#E8E4DB] bg-white p-7 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2.5 text-xs">
                  <span className="rounded-full bg-[#E6F0EC] px-3 py-0.5 font-semibold text-[#0F4C3A]">
                    FREE SAMPLE · Module 01
                  </span>
                  <span className="text-[#6E6B64]">
                    Number Operations & Prime Factors
                  </span>
                </div>
                <h3 className="font-serif text-xl font-medium text-[#141413]">
                  Topic 01 Interactive Study & Step-Marked Practice
                </h3>
                <p className="text-sm text-[#57554F]">
                  Practise unlimited fresh number variations with instant M1 +
                  A1 method feedback—no account or payment required.
                </p>
              </div>

              <Link
                href="/topics/topic-num"
                className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#0F4C3A] bg-[#FAF9F5] px-6 py-3 text-xs font-semibold text-[#0F4C3A] hover:bg-[#0F4C3A] hover:text-white transition-colors"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Open Free Module Drill →</span>
              </Link>
            </div>
          </div>
        )}

        {/* SECTION 2: PAID MODULES AVAILABLE TO UNLOCK (Shown for Unsigned & Free-Tier Users) */}
        {showUnlockableSection && (
          <div className="space-y-6 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E8E4DB] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-[#6E6B64]" />
                  <h2 className="font-serif text-2xl font-medium text-[#141413]">
                    Full Mock Examination Suite (Unlockable)
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[#6E6B64] mt-1">
                  Unlock all 3 timed Mock Papers + all 6 syllabus drills for{" "}
                  <strong>£39.99 one-time</strong> (or £0.00 with early-adopter
                  code <code className="font-mono text-[#0F4C3A]">EARLY100</code>).
                </p>
              </div>

              <button
                type="button"
                onClick={() => openCheckout("prod-gcse-maths-grade4-pack")}
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-xs font-semibold text-white hover:bg-[#0F4C3A] transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Unlock Full Suite · £39.99</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {lockedMocks.map((mock) => {
                const isHigherMock = mock.requiresEntitlement === "HIGHER_PACK";
                const isScienceMock =
                  mock.requiresEntitlement === "SCIENCE_PACK";
                const isEnglishMock =
                  mock.requiresEntitlement === "ENGLISH_PACK";
                const isALevelMock =
                  mock.requiresEntitlement === "ALEVEL_MATHS_PACK";
                const isElevenPlusMock =
                  mock.requiresEntitlement === "ELEVEN_PLUS_PACK";
                const isInUpscMock =
                  mock.requiresEntitlement === "IN_UPSC_PACK";
                const isInGmatMock =
                  mock.requiresEntitlement === "IN_GMAT_PACK";
                const isInCatMock =
                  mock.requiresEntitlement === "IN_CAT_PACK";
                const isInJnMock =
                  mock.requiresEntitlement === "IN_JEE_NEET_PACK";
                return (
                  <div
                    key={mock.id}
                    className="rounded-3xl border border-[#E8E4DB] bg-white/80 p-7 flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-semibold uppercase text-[#0F4C3A]">
                          {mock.calculatorPolicy === "NON_CALCULATOR"
                            ? "Non-Calculator"
                            : "Calculator"}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF9F5] border border-[#E8E4DB] px-2.5 py-0.5 text-[10px] font-semibold text-[#6E6B64]">
                          <Lock className="h-3 w-3" />
                          <span>
                            {isInUpscMock
                              ? "UPSC CSE"
                              : isInGmatMock
                              ? "GMAT India"
                              : isInCatMock
                              ? "CAT MBA"
                              : isInJnMock
                              ? "JEE & NEET"
                              : isElevenPlusMock
                              ? "11+ Entrance"
                              : isALevelMock
                              ? "A-Level Maths"
                              : isEnglishMock
                              ? "English Language"
                              : isScienceMock
                              ? "Combined Science"
                              : isHigherMock
                              ? "Higher Pack"
                              : "Grade 4 Pack"}
                          </span>
                        </span>
                      </div>

                      <h3 className="font-serif text-xl font-medium text-[#141413]">
                        {mock.title}
                      </h3>

                      <p className="text-xs text-[#57554F] leading-relaxed">
                        {mock.subtitle}
                      </p>

                      <div className="text-xs text-[#6E6B64]">
                        {mock.timeLimitMinutes} mins · {mock.totalMarks} marks
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E8E4DB]">
                      <button
                        type="button"
                        onClick={() =>
                          openCheckout(
                            isInUpscMock
                              ? "prod-in-upsc-pack"
                              : isInGmatMock
                              ? "prod-in-gmat-pack"
                              : isInCatMock
                              ? "prod-in-cat-pack"
                              : isInJnMock
                              ? "prod-in-jee-neet-pack"
                              : isElevenPlusMock
                              ? "prod-11plus-entrance-pack"
                              : isALevelMock
                              ? "prod-alevel-maths-pack"
                              : isEnglishMock
                              ? "prod-gcse-english-language-pack"
                              : isScienceMock
                              ? "prod-gcse-combined-science-pack"
                              : isHigherMock
                              ? "prod-gcse-maths-higher-pack"
                              : "prod-gcse-maths-grade4-pack"
                          )
                        }
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#141413] bg-white px-5 py-2.5 text-xs font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-colors"
                      >
                        <Lock className="h-3.5 w-3.5" />
                        <span>Unlock to Sit Paper</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
