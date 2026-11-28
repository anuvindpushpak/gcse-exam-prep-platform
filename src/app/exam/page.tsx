"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  FileText,
  Filter,
  Lock,
  Sparkles,
} from "lucide-react";
import { usePlatform } from "@/components/providers/PlatformProvider";

type AccessFilter = "ALL" | "FREE" | "PAID";
type FormatFilter = "ALL" | "DIAGNOSTIC" | "NON_CALCULATOR" | "CALCULATOR";

export default function ExamRoomSelectionPage() {
  const {
    isAuthenticated,
    assessmentTemplates,
    attempts,
    entitlements,
    openCheckout,
    openAuth,
  } = usePlatform();

  const [accessFilter, setAccessFilter] = useState<AccessFilter>("ALL");
  const [formatFilter, setFormatFilter] = useState<FormatFilter>("ALL");

  const hasUnlockedMocks = isAuthenticated && entitlements.hasFullPack;

  const diagnosticTemplate =
    assessmentTemplates.find((t) => t.mode === "DIAGNOSTIC") ||
    assessmentTemplates[0];

  const mockTemplates = assessmentTemplates.filter(
    (t) => t.mode === "MOCK_EXAM"
  );

  const latestDiagnosticAttempt = attempts.find(
    (a) => a.mode === "DIAGNOSTIC"
  );

  // Interactive filter logic for Free vs Paid and Paper Format
  const showFreeTools = accessFilter === "ALL" || accessFilter === "FREE";
  const showPaidPapers = accessFilter === "ALL" || accessFilter === "PAID";

  const showDiagnostic =
    showFreeTools &&
    (formatFilter === "ALL" || formatFilter === "DIAGNOSTIC");

  const showSamplePractice =
    showFreeTools &&
    (formatFilter === "ALL" || formatFilter === "NON_CALCULATOR");

  const filteredMocks = useMemo(() => {
    if (!showPaidPapers) return [];
    return mockTemplates.filter((mock) => {
      if (formatFilter === "ALL") return true;
      if (formatFilter === "DIAGNOSTIC") return false;
      if (formatFilter === "NON_CALCULATOR") {
        return mock.calculatorPolicy === "NON_CALCULATOR";
      }
      return mock.calculatorPolicy !== "NON_CALCULATOR";
    });
  }, [mockTemplates, showPaidPapers, formatFilter]);

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20 space-y-12">
      {/* Header */}
      <div className="max-w-2xl space-y-4">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-white px-4 py-1.5 text-xs font-medium text-[#3D3B37] shadow-sm">
          <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
          <span>Examora · Interactive Examination Room</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413] tracking-tight">
          Choose what you want to test today.
        </h1>

        <p className="text-base text-[#57554F] leading-relaxed">
          Filter between free diagnostic tools and full timed mock papers. The
          countdown timer only begins once you open an assessment and click{" "}
          <strong>Start the Test</strong>.
        </p>
      </div>

      {/* Interactive Filter Toolbar */}
      <div className="rounded-3xl border border-[#E8E4DB] bg-white p-5 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#6E6B64]">
            <Filter className="h-3.5 w-3.5 text-[#0F4C3A]" />
            <span>Access Tier</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "ALL", label: "All Assessments" },
              { id: "FREE", label: "Free Tools Only" },
              { id: "PAID", label: "Paid Mock Papers" },
            ].map((tab) => {
              const active = accessFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAccessFilter(tab.id as AccessFilter)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#0F4C3A] text-white shadow-sm"
                      : "border border-[#E8E4DB] bg-[#FAF9F5] text-[#3D3B37] hover:border-[#0F4C3A]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#6E6B64]">
            <Calculator className="h-3.5 w-3.5 text-[#0F4C3A]" />
            <span>Paper Format</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "ALL", label: "All Formats" },
              { id: "DIAGNOSTIC", label: "Diagnostic" },
              { id: "NON_CALCULATOR", label: "Non-Calculator" },
              { id: "CALCULATOR", label: "Calculator" },
            ].map((tab) => {
              const active = formatFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFormatFilter(tab.id as FormatFilter)}
                  className={`rounded-full px-3.5 py-2 text-xs font-medium transition-all ${
                    active
                      ? "bg-[#141413] text-white"
                      : "border border-[#E8E4DB] bg-[#FAF9F5] text-[#57554F] hover:border-[#141413]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* SECTION A: FREE AVAILABLE TOOLS */}
      {(showDiagnostic || showSamplePractice) && (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#E8E4DB] pb-3">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#0F4C3A]" />
              <h2 className="font-serif text-2xl font-medium text-[#141413]">
                Free Available Tools
              </h2>
            </div>
            <span className="rounded-full bg-[#E6F0EC] px-3 py-1 text-[11px] font-semibold text-[#0F4C3A]">
              No Payment Required
            </span>
          </div>

          {/* Card 1: Baseline Diagnostic Assessment */}
          {showDiagnostic && diagnosticTemplate && (
            <div className="rounded-[2rem] border-2 border-[#0F4C3A] bg-white p-8 sm:p-10 shadow-sm">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-2xl space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-3.5 py-1 text-xs font-semibold text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      <span>FREE ACCESS · Baseline Diagnostic</span>
                    </span>
                    {latestDiagnosticAttempt && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F0EC] px-3 py-1 text-xs font-semibold text-[#0F4C3A]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>
                          Last Score: {latestDiagnosticAttempt.percentageScore}%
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

                  <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-medium text-[#3D3B37]">
                    <span className="inline-flex items-center gap-1.5">
                      <FileText className="h-4 w-4 text-[#0F4C3A]" />
                      <span>
                        {diagnosticTemplate.questionIds.length} Questions ·{" "}
                        {diagnosticTemplate.totalMarks} Marks
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-[#0F4C3A]" />
                      <span>{diagnosticTemplate.timeLimitMinutes} Minutes</span>
                    </span>
                    <span className="text-[#6E6B64]">
                      Step-by-step M1 + A1 method marking
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                  <Link
                    href={`/exam/${diagnosticTemplate.slug}`}
                    className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0F4C3A] px-7 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
                  >
                    <span>Select Diagnostic Test</span>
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

          {/* Card 2: Free Sample Module 01 Drill */}
          {showSamplePractice && (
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
                  Module 01 Interactive Practice & Step-Marked Check
                </h3>
                <p className="text-sm text-[#57554F]">
                  Try our study guide, worked examples, and infinite fresh
                  number generator on Number Operations without signing up.
                </p>
              </div>

              <Link
                href="/topics/topic-num"
                className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#0F4C3A] bg-[#FAF9F5] px-6 py-3 text-xs font-semibold text-[#0F4C3A] hover:bg-[#0F4C3A] hover:text-white transition-colors"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Try Free Module Drill →</span>
              </Link>
            </div>
          )}
        </div>
      )}

      {/* SECTION B: PAID MOCK EXAMINATION PAPERS */}
      {showPaidPapers && (
        <div className="space-y-6 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E8E4DB] pb-4">
            <div>
              <div className="flex items-center gap-2.5">
                <Lock className="h-4 w-4 text-[#6E6B64]" />
                <h2 className="font-serif text-2xl font-medium text-[#141413]">
                  Full GCSE Mock Examination Papers
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#6E6B64] mt-1">
                Included in the GCSE Maths Grade 4 Pack (£39.99 one-time, or
                £0.00 with early-adopter coupon <code className="font-mono text-[#0F4C3A]">EARLY100</code>).
              </p>
            </div>

            {!hasUnlockedMocks && (
              <div className="flex items-center gap-3">
                {!isAuthenticated && (
                  <button
                    type="button"
                    onClick={() => openAuth("SIGN_IN")}
                    className="text-xs font-semibold text-[#3D3B37] underline underline-offset-4 hover:text-[#141413]"
                  >
                    Sign in
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => openCheckout("prod-gcse-maths-grade4-pack")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2C2C2A] transition-colors"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Unlock All Mock Papers · £39.99</span>
                </button>
              </div>
            )}
          </div>

          {filteredMocks.length === 0 ? (
            <div className="rounded-3xl border border-[#E8E4DB] bg-white p-8 text-center text-sm text-[#6E6B64]">
              No paid mock papers match the selected{" "}
              <strong>{formatFilter}</strong> filter. Switch Paper Format to{" "}
              <strong>All Formats</strong> to view Papers 1F, 2F, and 3F.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredMocks.map((mock) => {
                const pastAttempt = attempts.find(
                  (a) => a.templateId === mock.id
                );

                return (
                  <div
                    key={mock.id}
                    className={`rounded-3xl border p-7 flex flex-col justify-between space-y-6 ${
                      hasUnlockedMocks
                        ? "border-[#E8E4DB] bg-white shadow-sm"
                        : "border-[#E8E4DB] bg-white/75"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-semibold uppercase text-[#0F4C3A]">
                          {mock.calculatorPolicy === "NON_CALCULATOR"
                            ? "Non-Calculator"
                            : "Calculator"}
                        </span>
                        {hasUnlockedMocks ? (
                          <span className="rounded-full bg-[#E6F0EC] px-2.5 py-0.5 text-[10px] font-semibold text-[#0F4C3A]">
                            Unlocked
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF9F5] border border-[#E8E4DB] px-2.5 py-0.5 text-[10px] font-semibold text-[#6E6B64]">
                            <Lock className="h-3 w-3" />
                            <span>Paid Pack</span>
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-xl font-medium text-[#141413]">
                        {mock.title}
                      </h3>

                      <p className="text-xs text-[#57554F] leading-relaxed">
                        {mock.subtitle}
                      </p>

                      <div className="text-xs text-[#6E6B64] pt-1">
                        {mock.timeLimitMinutes} mins · {mock.totalMarks} marks
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E8E4DB]">
                      {hasUnlockedMocks ? (
                        <Link
                          href={`/exam/${mock.slug}`}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4C3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0B382B] transition-colors"
                        >
                          <span>
                            {pastAttempt ? "Retake Paper" : "Select Paper"}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            openCheckout("prod-gcse-maths-grade4-pack")
                          }
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#141413] px-5 py-2.5 text-xs font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-colors"
                        >
                          <Lock className="h-3.5 w-3.5" />
                          <span>Unlock with Pack / Coupon</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
