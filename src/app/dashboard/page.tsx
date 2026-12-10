"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Lock,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { usePlatform } from "@/components/providers/PlatformProvider";
import { gradeQuestionResponse } from "@/lib/engine/grader";

export default function StudentDashboardPage() {
  const {
    isAuthenticated,
    activeUser,
    targetStudent,
    specifications,
    topics,
    questions,
    assessmentTemplates,
    nextMondayDropDate,
    attempts,
    entitlements,
    intelligenceProfile,
    openCheckout,
    openAuth,
    simulateDiagnostic,
    simulateNextMondaySprint,
    cancelWeeklySubscription,
  } = usePlatform();

  const [simulating, setSimulating] = useState(false);
  const [simulatingMonday, setSimulatingMonday] = useState(false);
  const [cancellingWeekly, setCancellingWeekly] = useState(false);
  const [activeSection, setActiveSection] = useState<
    "PATHWAY" | "MASTERY" | "EXAMS" | "MISTAKES"
  >("PATHWAY");
  const [retryInputs, setRetryInputs] = useState<
    Record<string, { working: string; final: string }>
  >({});
  const [retryGrades, setRetryGrades] = useState<
    Record<string, ReturnType<typeof gradeQuestionResponse>>
  >({});

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20 text-center space-y-6">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#E8E4DB] bg-white text-[#0F4C3A]">
          <Lock className="h-5 w-5" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
          Sign in to access your Student Hub.
        </h1>
        <p className="text-base text-[#57554F] leading-relaxed">
          Your personalised Grade 4 study pathway, syllabus mastery matrix, and
          mock examination history are available to registered students. Sign in
          below or enrol in the GCSE Mathematics Grade 4 Preparation Pack.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => openAuth("SIGN_IN")}
            className="rounded-full bg-[#141413] px-7 py-3.5 text-xs font-semibold text-white hover:bg-[#2C2C2A] transition-colors"
          >
            Sign In to Your Account
          </button>
          <button
            type="button"
            onClick={() => openCheckout("prod-gcse-maths-grade4-pack")}
            className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-7 py-3.5 text-xs font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Enrol in Grade 4 Pack · £39.99</span>
          </button>
        </div>
      </div>
    );
  }

  const handleSimulateDiagnostic = async () => {
    setSimulating(true);
    try {
      await simulateDiagnostic();
    } finally {
      setSimulating(false);
    }
  };

  const mockExams = assessmentTemplates.filter((t) => t.mode === "MOCK_EXAM");
  const weeklyChallenges = assessmentTemplates.filter(
    (t) => t.mode === "WEEKLY_CHALLENGE"
  );

  const selectedBoardCode =
    targetStudent?.selectedBoard || activeUser?.selectedBoard || "EDEXCEL";
  const activeSpec =
    specifications.find((s) => s.boardCode === selectedBoardCode) ||
    specifications[0];
  const passBenchmark = activeSpec?.grade4PassPercentage || 62;

  const readiness = intelligenceProfile?.overallReadinessScore || 0;

  // Extract unique missed or partially credited questions across all attempts for the Mistake Bank
  const mistakeItems = React.useMemo(() => {
    const map = new Map<
      string,
      {
        questionId: string;
        attemptTitle: string;
        previousWorking?: string;
        previousAnswer: string;
        marksAwarded: number;
        maxMarks: number;
        feedbackSummary: string;
      }
    >();

    for (const att of attempts) {
      for (const resp of Object.values(att.responses || {})) {
        if (resp.grading && resp.grading.marksAwarded < resp.grading.maxMarks) {
          const stepsJoined = Object.values(resp.studentSteps || {})
            .filter(Boolean)
            .join("; ");
          map.set(resp.questionId, {
            questionId: resp.questionId,
            attemptTitle: att.templateTitle,
            previousWorking: stepsJoined || undefined,
            previousAnswer: resp.studentFinalAnswer,
            marksAwarded: resp.grading.marksAwarded,
            maxMarks: resp.grading.maxMarks,
            feedbackSummary: resp.grading.overallFeedback,
          });
        }
      }
    }
    return Array.from(map.values());
  }, [attempts]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16 space-y-12">
      {/* Calm Editorial Welcome & Readiness Card */}
      <section className="rounded-3xl border border-[#E8E4DB] bg-white p-8 sm:p-10 shadow-sm space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0F4C3A]">
                {activeSpec
                  ? `${activeSpec.name} (${activeSpec.specCode})`
                  : `${selectedBoardCode} GCSE Mathematics`}{" "}
                · Foundation Tier
              </span>
              {targetStudent?.parentInviteCode && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E4DB] bg-[#FAF9F5] px-3 py-0.5 text-[11px] font-medium text-[#57554F]">
                  <span>Parent Link Code:</span>
                  <strong className="font-mono text-[#0F4C3A]">
                    {targetStudent.parentInviteCode}
                  </strong>
                </span>
              )}
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
              Good afternoon,{" "}
              {targetStudent?.firstName || activeUser?.firstName || "Student"}.
            </h1>
            <p className="text-base text-[#57554F] leading-relaxed">
              {attempts.length === 0
                ? "Your preparation profile is ready. Begin with the 12-question Baseline Diagnostic Assessment so we can map your strengths and build your personalised Grade 4 study sequence."
                : `You have completed ${attempts.length} assessment session(s). Your current readiness is ${readiness}% against the ${passBenchmark}% ${activeSpec?.boardCode || "GCSE"} Grade 4 pass benchmark.`}
            </p>
          </div>

          {attempts.length === 0 ? (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/exam/diag-edexcel-foundation"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0B382B] transition-colors"
              >
                <span>Start Free Diagnostic</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              {activeUser?.id === "user-student-leo" && (
                <button
                  type="button"
                  onClick={handleSimulateDiagnostic}
                  disabled={simulating}
                  className="rounded-full border border-[#D5CFC2] bg-[#FAF9F5] px-5 py-3.5 text-xs font-semibold text-[#3D3B37] hover:border-[#141413]"
                >
                  {simulating
                    ? "Generating..."
                    : "Simulate Diagnostic (48% Sample)"}
                </button>
              )}
            </div>
          ) : activeUser?.id === "user-student-leo" ? (
            <button
              type="button"
              onClick={handleSimulateDiagnostic}
              disabled={simulating}
              className="self-start lg:self-end text-xs font-medium text-[#6E6B64] hover:text-[#141413] underline underline-offset-4"
            >
              Refresh sample diagnostic data
            </button>
          ) : null}
        </div>

        {/* Visual Grade 4 Readiness Thermometer */}
        <div className="border-t border-[#E8E4DB] pt-8 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <div>
              <span className="font-semibold text-[#141413]">
                Progress to Grade 4 Standard Pass
              </span>
              <span className="ml-2 text-xs text-[#6E6B64]">
                ({intelligenceProfile?.estimatedCurrentGrade || "Pending Diagnostic"})
              </span>
            </div>
            <div className="text-xs font-medium text-[#57554F]">
              Current: <strong className="text-[#141413]">{readiness}%</strong>{" "}
              · {activeSpec?.boardCode || "Board"} Grade 4 Benchmark:{" "}
              <strong className="text-[#0F4C3A]">{passBenchmark}%</strong>
            </div>
          </div>

          <div className="relative h-3 w-full rounded-full bg-[#F4F2EC] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#0F4C3A] transition-all duration-500"
              style={{ width: `${Math.max(2, readiness)}%` }}
            />
            {/* Board-Specific Benchmark Marker */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-[#141413]"
              style={{ left: `${passBenchmark}%` }}
              title={`${passBenchmark}% Grade 4 Pass Threshold`}
            />
          </div>

          {/* 4 Quiet Metric Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4">
            <div>
              <div className="text-xs text-[#6E6B64]">Distance to Grade 4</div>
              <div className="font-serif text-2xl font-medium text-[#141413] mt-1">
                {attempts.length === 0
                  ? "—"
                  : intelligenceProfile?.marksAwayFromGrade4 === 0
                  ? "On Target"
                  : `${intelligenceProfile?.marksAwayFromGrade4} marks`}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#6E6B64]">
                Method Credit Captured
              </div>
              <div className="font-serif text-2xl font-medium text-[#0F4C3A] mt-1">
                {intelligenceProfile?.methodMarkCaptureRate ?? 0}%
              </div>
            </div>
            <div>
              <div className="text-xs text-[#6E6B64]">
                Non-Calculator Accuracy
              </div>
              <div className="font-serif text-2xl font-medium text-[#141413] mt-1">
                {intelligenceProfile?.nonCalculatorAccuracy ?? 0}%
              </div>
            </div>
            <div>
              <div className="text-xs text-[#6E6B64]">Calculator Accuracy</div>
              <div className="font-serif text-2xl font-medium text-[#141413] mt-1">
                {intelligenceProfile?.calculatorAccuracy ?? 0}%
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Light-Mode Upgrade Banner (Only when on Free Tier) */}
      {!entitlements.hasFullPack && (
        <section className="rounded-3xl border border-[#0F4C3A]/25 bg-[#E6F0EC]/60 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#0F4C3A]">
              Complete Preparation Access
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#141413]">
              Unlock all 6 Foundation topic question banks and 3 Mock
              Examinations.
            </h2>
            <p className="text-sm text-[#3D3B37]">
              One-time payment of £39.99 · Includes full question-by-question
              remediation and linked Parent Progress Dashboard.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openCheckout("prod-gcse-maths-grade4-pack")}
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-3.5 text-xs font-semibold text-white hover:bg-[#0B382B] transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Unlock Grade 4 Pack · £39.99</span>
          </button>
        </section>
      )}

      {/* Clean Editorial Section Switcher (Progressive Disclosure) */}
      <div className="border-b border-[#E8E4DB] flex flex-wrap items-center gap-8">
        {[
          { id: "PATHWAY", label: "1. Recommended Pathway" },
          { id: "MASTERY", label: "2. Syllabus Mastery (6 Domains)" },
          {
            id: "EXAMS",
            label: `3. Mock Exams & History (${attempts.length})`,
          },
          {
            id: "MISTAKES",
            label: `4. Mistake Journal & Retry (${mistakeItems.length})`,
          },
        ].map((tab) => {
          const active = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setActiveSection(
                  tab.id as "PATHWAY" | "MASTERY" | "EXAMS" | "MISTAKES"
                )
              }
              className={`pb-4 text-sm transition-colors ${
                active
                  ? "border-b-2 border-[#0F4C3A] font-semibold text-[#0F4C3A]"
                  : "font-medium text-[#6E6B64] hover:text-[#141413]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* VIEW 1: RECOMMENDED PATHWAY */}
      {activeSection === "PATHWAY" && (
        <section className="space-y-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-medium text-[#141413]">
              Your Next Steps, Ranked by Mark Impact
            </h2>
            <p className="text-sm text-[#57554F] mt-1">
              Focus on one step at a time. Each recommendation is weighted by
              how frequently the topic appears on the Foundation examination.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {intelligenceProfile?.recommendations.map((rec, idx) => {
              const isLocked =
                rec.requiresEntitlement === "FULL_PACK" &&
                !entitlements.hasFullPack;

              return (
                <div
                  key={rec.id}
                  className="flex flex-col justify-between rounded-3xl border border-[#E8E4DB] bg-white p-8 shadow-sm"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold uppercase tracking-wider text-[#0F4C3A]">
                        Step 0{idx + 1} · {rec.topicCode}
                      </span>
                      <span className="rounded-full bg-[#F4F2EC] px-3 py-1 font-medium text-[#3D3B37]">
                        +{rec.potentialMarkGain} potential marks
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-medium text-[#141413]">
                      {rec.headline}
                    </h3>

                    <p className="text-sm text-[#57554F] leading-relaxed">
                      {rec.reasonSummary}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#E8E4DB] flex items-center justify-between">
                    {isLocked ? (
                      <button
                        type="button"
                        onClick={() =>
                          openCheckout("prod-gcse-maths-grade4-pack")
                        }
                        className="inline-flex items-center gap-2 rounded-full border border-[#141413] px-5 py-2.5 text-xs font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-colors"
                      >
                        <Lock className="h-3.5 w-3.5" />
                        <span>{rec.ctaLabel}</span>
                      </button>
                    ) : (
                      <Link
                        href={rec.ctaHref}
                        className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0B382B] transition-colors"
                      >
                        <span>{rec.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                    <span className="text-xs text-[#6E6B64]">
                      {rec.topicName}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* VIEW 2: SYLLABUS MASTERY MATRIX */}
      {activeSection === "MASTERY" && (
        <section className="space-y-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-medium text-[#141413]">
              Topic Mastery Across All 6 Syllabus Domains
            </h2>
            <p className="text-sm text-[#57554F] mt-1">
              A score of 65% or higher in a domain indicates secure Grade 4
              proficiency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {intelligenceProfile?.topicMastery.map((tm) => {
              const topicDef = topics.find((t) => t.id === tm.topicId);
              const isUnlocked =
                topicDef?.isFreeSample || entitlements.hasFullPack;

              const statusLabel = {
                NOT_STARTED: "Not Assessed",
                NEEDS_FOCUS: "Priority Focus",
                DEVELOPING: "Developing",
                SECURE_GRADE_4: "Grade 4 Secure",
              }[tm.status];

              return (
                <div
                  key={tm.topicId}
                  className="rounded-3xl border border-[#E8E4DB] bg-white p-7 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-[#6E6B64]">
                        {tm.topicCode} · {tm.weightPercentage}% Weight
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-medium ${
                          tm.status === "SECURE_GRADE_4"
                            ? "bg-[#E6F0EC] text-[#0F4C3A]"
                            : tm.status === "NEEDS_FOCUS"
                            ? "bg-amber-50 text-amber-900"
                            : "bg-[#F4F2EC] text-[#57554F]"
                        }`}
                      >
                        {statusLabel}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-xl font-medium text-[#141413]">
                        {tm.domain}
                      </h3>
                      <p className="text-xs text-[#6E6B64] mt-1">
                        {tm.topicName}
                      </p>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-[#3D3B37]">
                          Mastery: {tm.masteryScore}%
                        </span>
                        <span className="text-[#6E6B64]">
                          {tm.marksEarned}/{tm.marksPossible || "—"} marks
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#F4F2EC] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#0F4C3A]"
                          style={{ width: `${Math.max(3, tm.masteryScore)}%` }}
                        />
                      </div>
                    </div>

                    {tm.commonErrors.length > 0 && (
                      <p className="text-xs text-amber-900 bg-amber-50/70 rounded-xl px-3 py-2">
                        Review: {tm.commonErrors.join(", ")}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#E8E4DB] flex items-center justify-between text-xs font-semibold">
                    <Link
                      href={`/topics/${tm.topicId}`}
                      className="text-[#0F4C3A] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Study Guide & Practice</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {!isUnlocked && (
                      <Lock className="h-3.5 w-3.5 text-[#969289]" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* VIEW 3: MOCK EXAMINATIONS & COMPLETED HISTORY */}
      {activeSection === "EXAMS" && (
        <section className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* 3 Full Mock Examinations */}
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-serif text-2xl font-medium text-[#141413]">
                Full-Length Mock Examinations
              </h2>
              <div className="space-y-4">
                {mockExams.map((mock) => {
                  const isInUpscMock =
                    mock.requiresEntitlement === "IN_UPSC_PACK";
                  const isInGmatMock =
                    mock.requiresEntitlement === "IN_GMAT_PACK";
                  const isInCatMock =
                    mock.requiresEntitlement === "IN_CAT_PACK";
                  const isInJnMock =
                    mock.requiresEntitlement === "IN_JEE_NEET_PACK";
                  const isUsGmatMock =
                    mock.requiresEntitlement === "US_GMAT_PACK";
                  const isUsSatMock =
                    mock.requiresEntitlement === "US_SAT_PACK";
                  const isUsGreMock =
                    mock.requiresEntitlement === "US_GRE_PACK";
                  const isGlIgcseMock =
                    mock.requiresEntitlement === "GL_IGCSE_PACK";
                  const isElevenPlusMock =
                    mock.requiresEntitlement === "ELEVEN_PLUS_PACK";
                  const isALevelMock =
                    mock.requiresEntitlement === "ALEVEL_MATHS_PACK";
                  const isEnglishMock =
                    mock.requiresEntitlement === "ENGLISH_PACK";
                  const isScienceMock =
                    mock.requiresEntitlement === "SCIENCE_PACK";
                  const isHigherMock =
                    mock.requiresEntitlement === "HIGHER_PACK";
                  const isLocked = isUsGmatMock
                    ? !entitlements.hasUsGmatPack
                    : isUsSatMock
                    ? !entitlements.hasUsSatPack
                    : isUsGreMock
                    ? !entitlements.hasUsGrePack
                    : isGlIgcseMock
                    ? !entitlements.hasGlIgcsePack
                    : isInUpscMock
                    ? !entitlements.hasInUpscPack
                    : isInGmatMock
                    ? !entitlements.hasInGmatPack
                    : isInCatMock
                    ? !entitlements.hasInCatPack
                    : isInJnMock
                    ? !entitlements.hasInJeeNeetPack
                    : isElevenPlusMock
                    ? !entitlements.hasElevenPlusPack
                    : isALevelMock
                    ? !entitlements.hasALevelMathsPack
                    : isEnglishMock
                    ? !entitlements.hasEnglishPack
                    : isScienceMock
                    ? !entitlements.hasSciencePack
                    : isHigherMock
                    ? !entitlements.hasHigherPack
                    : !entitlements.hasFullPack;
                  const completedAttempt = attempts
                    .filter((a) => a.templateId === mock.id)
                    .slice(-1)[0];

                  return (
                    <div
                      key={mock.id}
                      className="rounded-3xl border border-[#E8E4DB] bg-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#6E6B64]">
                          <span className="font-mono font-semibold text-[#0F4C3A]">
                            {isUsGmatMock
                              ? `GMAT USA PAPER ${mock.paperNumber}`
                              : isUsSatMock
                              ? `DIGITAL SAT MODULE ${mock.paperNumber}`
                              : isUsGreMock
                              ? `GRE SECTION ${mock.paperNumber}`
                              : isInUpscMock
                              ? `UPSC PAPER ${mock.paperNumber} · PRELIMS`
                              : isInGmatMock
                              ? `GMAT FOCUS PAPER ${mock.paperNumber}`
                              : isInCatMock
                              ? `CAT SECTION ${mock.paperNumber}`
                              : isInJnMock
                              ? `JEE / NEET PAPER ${mock.paperNumber}`
                              : isElevenPlusMock
                              ? `11+ PAPER ${mock.paperNumber} · GL & CEM`
                              : isALevelMock
                              ? `A-LEVEL PAPER ${mock.paperNumber} · PURE & APPLIED`
                              : isEnglishMock
                              ? `ENGLISH PAPER ${mock.paperNumber} · READING & CRAFT`
                              : isScienceMock
                              ? `SCIENCE PAPER ${mock.paperNumber} · CALCULATOR`
                              : mock.calculatorPolicy === "NON_CALCULATOR"
                              ? `PAPER 1${isHigherMock ? "H" : "F"} · NON-CALCULATOR`
                              : `PAPER ${mock.paperNumber}${isHigherMock ? "H" : "F"} · CALCULATOR`}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {mock.timeLimitMinutes} mins · {mock.totalMarks}{" "}
                            marks
                          </span>
                          {completedAttempt && (
                            <span className="rounded-full bg-[#E6F0EC] px-2.5 py-0.5 font-semibold text-[#0F4C3A]">
                              Last: {completedAttempt.percentageScore}%
                            </span>
                          )}
                        </div>
                        <h3 className="font-serif text-xl font-medium text-[#141413]">
                          {mock.title}
                        </h3>
                        <p className="text-sm text-[#57554F]">{mock.subtitle}</p>
                      </div>

                      <div className="shrink-0">
                        {isLocked ? (
                          <button
                            type="button"
                            onClick={() =>
                              openCheckout(
                                isUsGmatMock
                                  ? "prod-us-gmat-pack"
                                  : isUsSatMock
                                  ? "prod-us-sat-pack"
                                  : isUsGreMock
                                  ? "prod-us-gre-pack"
                                  : isGlIgcseMock
                                  ? "prod-gl-igcse-pack"
                                  : isInUpscMock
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
                            className="inline-flex items-center gap-2 rounded-full border border-[#D5CFC2] px-5 py-2.5 text-xs font-semibold text-[#3D3B37] hover:border-[#141413]"
                          >
                            <Lock className="h-3.5 w-3.5" />
                            <span>Unlock Pack</span>
                          </button>
                        ) : (
                          <Link
                            href={`/exam/${mock.id}`}
                            className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0B382B]"
                          >
                            <span>
                              {completedAttempt ? "Retake Paper" : "Sit Paper"}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Weekly Sprints */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="font-serif text-2xl font-medium text-[#141413]">
                    Weekly Practice Sprints
                  </h2>
                  {entitlements.weeklySubscriptionStatus === "ACTIVE" &&
                  entitlements.weeklyPeriodEnd ? (
                    <p className="text-[11px] text-[#6E6B64] mt-0.5">
                      Active Membership · New sprint every Monday · Next
                      billing:{" "}
                      <strong className="text-[#0F4C3A]">
                        {new Date(
                          entitlements.weeklyPeriodEnd
                        ).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </strong>
                    </p>
                  ) : entitlements.weeklySubscriptionStatus ===
                      "CANCELLED_IN_GRACE" && entitlements.weeklyPeriodEnd ? (
                    <p className="text-[11px] text-amber-800 mt-0.5 font-medium">
                      Membership Cancelled · Access remains open until end of
                      paid month:{" "}
                      <strong>
                        {new Date(
                          entitlements.weeklyPeriodEnd
                        ).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </strong>
                    </p>
                  ) : nextMondayDropDate ? (
                    <p className="text-[11px] text-[#6E6B64] mt-0.5">
                      New exam auto-generated every Monday · Next drop:{" "}
                      <strong className="text-[#0F4C3A]">
                        {new Date(
                          `${nextMondayDropDate}T09:00:00Z`
                        ).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </strong>
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {entitlements.weeklySubscriptionStatus === "ACTIVE" && (
                    <button
                      type="button"
                      disabled={cancellingWeekly}
                      onClick={async () => {
                        setCancellingWeekly(true);
                        try {
                          await cancelWeeklySubscription();
                        } finally {
                          setCancellingWeekly(false);
                        }
                      }}
                      className="rounded-full border border-[#E8E4DB] bg-white px-3 py-1.5 text-[11px] font-medium text-[#6E6B64] hover:border-amber-400 hover:text-amber-900 transition-colors"
                    >
                      {cancellingWeekly ? "Cancelling..." : "Cancel Membership"}
                    </button>
                  )}
                  {(activeUser?.id === "user-student-leo" ||
                    activeUser?.role === "ADMIN") &&
                    entitlements.weeklySubscriptionStatus === "ACTIVE" && (
                      <button
                        type="button"
                        disabled={simulatingMonday}
                        onClick={async () => {
                          setSimulatingMonday(true);
                          try {
                            await simulateNextMondaySprint();
                          } finally {
                            setSimulatingMonday(false);
                          }
                        }}
                        className="rounded-full border border-[#D5CFC2] bg-[#FAF9F5] px-3 py-1.5 text-[11px] font-semibold text-[#3D3B37] hover:border-[#0F4C3A]"
                      >
                        {simulatingMonday
                          ? "Generating..."
                          : "+ Simulate Monday Drop"}
                      </button>
                    )}
                </div>
              </div>
              <div className="space-y-4">
                {weeklyChallenges.map((wc) => {
                  const isHigherSprint =
                    wc.requiresEntitlement === "WEEKLY_HIGHER_MEMBERSHIP";
                  const isScienceSprint =
                    wc.requiresEntitlement === "WEEKLY_SCIENCE_MEMBERSHIP";
                  const isEnglishSprint =
                    wc.requiresEntitlement === "WEEKLY_ENGLISH_MEMBERSHIP";
                  const isALevelSprint =
                    wc.requiresEntitlement === "WEEKLY_ALEVEL_MATHS_MEMBERSHIP";
                  const isElevenPlusSprint =
                    wc.requiresEntitlement === "WEEKLY_ELEVEN_PLUS_MEMBERSHIP";
                  const isInUpscSprint =
                    wc.requiresEntitlement === "WEEKLY_IN_UPSC_MEMBERSHIP";
                  const isInGmatSprint =
                    wc.requiresEntitlement === "WEEKLY_IN_GMAT_MEMBERSHIP";
                  const isInCatSprint =
                    wc.requiresEntitlement === "WEEKLY_IN_CAT_MEMBERSHIP";
                  const isInJnSprint =
                    wc.requiresEntitlement === "WEEKLY_IN_JEE_NEET_MEMBERSHIP";
                  const isUsGmatSprint =
                    wc.requiresEntitlement === "WEEKLY_US_GMAT_MEMBERSHIP";
                  const isUsSatSprint =
                    wc.requiresEntitlement === "WEEKLY_US_SAT_MEMBERSHIP";
                  const isUsGreSprint =
                    wc.requiresEntitlement === "WEEKLY_US_GRE_MEMBERSHIP";
                  const isGlIgcseSprint =
                    wc.requiresEntitlement === "WEEKLY_GL_IGCSE_MEMBERSHIP";
                  const isLocked = isUsGmatSprint
                    ? !entitlements.hasUsGmatWeeklyMembership
                    : isUsSatSprint
                    ? !entitlements.hasUsSatWeeklyMembership
                    : isUsGreSprint
                    ? !entitlements.hasUsGreWeeklyMembership
                    : isGlIgcseSprint
                    ? !entitlements.hasGlIgcseWeeklyMembership
                    : isInUpscSprint
                    ? !entitlements.hasInUpscWeeklyMembership
                    : isInGmatSprint
                    ? !entitlements.hasInGmatWeeklyMembership
                    : isInCatSprint
                    ? !entitlements.hasInCatWeeklyMembership
                    : isInJnSprint
                    ? !entitlements.hasInJeeNeetWeeklyMembership
                    : isElevenPlusSprint
                    ? !entitlements.hasElevenPlusWeeklyMembership
                    : isALevelSprint
                    ? !entitlements.hasALevelMathsWeeklyMembership
                    : isEnglishSprint
                    ? !entitlements.hasEnglishWeeklyMembership
                    : isScienceSprint
                    ? !entitlements.hasScienceWeeklyMembership
                    : isHigherSprint
                    ? !entitlements.hasHigherWeeklyMembership
                    : !entitlements.hasWeeklyMembership;
                  const sprintAttempt = attempts
                    .filter((a) => a.templateId === wc.id)
                    .slice(-1)[0];
                  return (
                    <div
                      key={wc.id}
                      className="rounded-3xl border border-[#E8E4DB] bg-white p-6 space-y-3"
                    >
                      <div className="flex items-center justify-between text-xs text-[#6E6B64]">
                        <span className="font-medium text-[#0F4C3A]">
                          {wc.releaseWeekLabel}
                        </span>
                        <div className="flex items-center gap-2">
                          <span>
                            {wc.timeLimitMinutes} mins · {wc.totalMarks} marks
                          </span>
                          {sprintAttempt && (
                            <span className="rounded-full bg-[#E6F0EC] px-2 py-0.5 text-[10px] font-semibold text-[#0F4C3A]">
                              {sprintAttempt.percentageScore}%
                            </span>
                          )}
                        </div>
                      </div>
                      <h3 className="font-serif text-lg font-medium text-[#141413]">
                        {wc.title}
                      </h3>
                      <p className="text-xs text-[#57554F] leading-relaxed">
                        {wc.subtitle}
                      </p>
                      <div className="pt-2">
                        {isLocked ? (
                          <button
                            type="button"
                            onClick={() =>
                              openCheckout(
                                isUsGmatSprint
                                  ? "prod-weekly-us-gmat-membership"
                                  : isUsSatSprint
                                  ? "prod-weekly-us-sat-membership"
                                  : isUsGreSprint
                                  ? "prod-weekly-us-gre-membership"
                                  : isGlIgcseSprint
                                  ? "prod-weekly-gl-igcse-membership"
                                  : isInUpscSprint
                                  ? "prod-weekly-in-upsc-membership"
                                  : isInGmatSprint
                                  ? "prod-weekly-in-gmat-membership"
                                  : isInCatSprint
                                  ? "prod-weekly-in-cat-membership"
                                  : isInJnSprint
                                  ? "prod-weekly-in-jee-neet-membership"
                                  : isElevenPlusSprint
                                  ? "prod-weekly-11plus-membership"
                                  : isALevelSprint
                                  ? "prod-weekly-alevel-maths-membership"
                                  : isEnglishSprint
                                  ? "prod-weekly-english-membership"
                                  : isScienceSprint
                                  ? "prod-weekly-science-membership"
                                  : isHigherSprint
                                  ? "prod-weekly-maths-higher-membership"
                                  : "prod-weekly-maths-membership"
                              )
                            }
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C3A] hover:underline"
                          >
                            <Lock className="h-3.5 w-3.5" />
                            <span>
                              {isUsGmatSprint
                                ? "Unlock Weekly GMAT USA Membership · £7.99/mo"
                                : isUsSatSprint
                                ? "Unlock Weekly Digital SAT Membership · £7.99/mo"
                                : isUsGreSprint
                                ? "Unlock Weekly GRE Membership · £7.99/mo"
                                : isInUpscSprint
                                ? "Unlock Weekly UPSC Membership · £7.99/mo"
                                : isInGmatSprint
                                ? "Unlock Weekly GMAT Membership · £7.99/mo"
                                : isInCatSprint
                                ? "Unlock Weekly CAT Membership · £7.99/mo"
                                : isInJnSprint
                                ? "Unlock Weekly JEE & NEET Membership · £7.99/mo"
                                : isElevenPlusSprint
                                ? "Unlock Weekly 11+ Membership · £7.99/mo"
                                : isALevelSprint
                                ? "Unlock Weekly A-Level Membership · £7.99/mo"
                                : isEnglishSprint
                                ? "Unlock Weekly English Membership · £7.99/mo"
                                : isScienceSprint
                                ? "Unlock Weekly Science Membership · £7.99/mo"
                                : isHigherSprint
                                ? "Unlock Higher Weekly Membership · £7.99/mo"
                                : "Unlock Weekly Membership · £7.99/mo"}
                            </span>
                          </button>
                        ) : (
                          <Link
                            href={`/exam/${wc.id}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C3A] hover:underline"
                          >
                            <span>
                              {sprintAttempt ? "Retake Sprint" : "Begin Sprint"}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Completed Assessment History */}
          {attempts.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-medium text-[#141413]">
                Completed Assessment Archive
              </h3>
              <div className="overflow-hidden rounded-3xl border border-[#E8E4DB] bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E4DB] bg-[#FAF9F5] text-xs uppercase tracking-wider text-[#6E6B64]">
                      <th className="py-4 px-6 font-medium">Assessment</th>
                      <th className="py-4 px-6 font-medium">Marks</th>
                      <th className="py-4 px-6 font-medium">Score</th>
                      <th className="py-4 px-6 font-medium">Indicative Grade</th>
                      <th className="py-4 px-6 font-medium text-right">
                        Report
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E4DB]">
                    {[...attempts].reverse().map((att) => (
                      <tr key={att.id} className="hover:bg-[#FAF9F5]/60">
                        <td className="py-4 px-6 font-medium text-[#141413]">
                          {att.templateTitle}
                        </td>
                        <td className="py-4 px-6 text-[#57554F]">
                          {att.earnedMarks} / {att.totalMarks}
                        </td>
                        <td className="py-4 px-6 font-semibold text-[#0F4C3A]">
                          {att.percentageScore}%
                        </td>
                        <td className="py-4 px-6 text-[#57554F]">
                          {att.estimatedGrade}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <Link
                            href={`/exam/${att.templateId}?review=${att.id}`}
                            className="font-semibold text-[#0F4C3A] hover:underline"
                          >
                            Review →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      )}

      {/* VIEW 4: MISTAKE JOURNAL & SPACED RETRY */}
      {activeSection === "MISTAKES" && (
        <section className="space-y-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-medium text-[#141413]">
              Mistake Journal & Spaced Retry
            </h2>
            <p className="text-sm text-[#57554F] mt-1">
              Every question where you dropped method or accuracy marks across
              your assessments is collected here. Retry them step-by-step to
              convert lost marks into Grade 4 security.
            </p>
          </div>

          {mistakeItems.length === 0 ? (
            <div className="rounded-3xl border border-[#E8E4DB] bg-white p-10 text-center space-y-4">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#E6F0EC] text-[#0F4C3A]">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-xl font-medium text-[#141413]">
                {attempts.length === 0
                  ? "No assessment attempts recorded yet."
                  : "Zero unresolved mistakes in your journal."}
              </h3>
              <p className="text-sm text-[#57554F] max-w-md mx-auto">
                {attempts.length === 0
                  ? "Complete the 12-question Baseline Diagnostic Assessment first so we can log any dropped marks here for targeted retry."
                  : "You achieved full marks on all recorded assessment questions."}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {mistakeItems.map((item) => {
                const q = questions.find((qu) => qu.id === item.questionId);
                if (!q) return null;
                const topic = topics.find((t) => t.id === q.topicId);
                const retryInput = retryInputs[q.id] || {
                  working: "",
                  final: "",
                };
                const retryResult = retryGrades[q.id];

                return (
                  <div
                    key={item.questionId}
                    className="rounded-3xl border border-[#E8E4DB] bg-white p-7 sm:p-8 shadow-sm space-y-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E4DB] pb-4 text-xs">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono font-semibold text-[#0F4C3A]">
                          {topic?.code || "GCSE"} · {topic?.name || "Topic"}
                        </span>
                        <span className="text-[#6E6B64]">
                          From: {item.attemptTitle}
                        </span>
                      </div>
                      <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 font-semibold text-amber-900">
                        Previous Score: {item.marksAwarded} / {item.maxMarks}{" "}
                        marks
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-serif text-lg sm:text-xl font-medium text-[#141413]">
                        {q.stemMarkdown}
                      </h3>
                      <div className="rounded-2xl bg-[#FAF9F5] border border-[#E8E4DB] p-4 text-xs text-[#57554F] space-y-1.5">
                        <div>
                          <strong className="text-[#141413]">
                            Your Previous Answer:
                          </strong>{" "}
                          <span className="font-mono">
                            {item.previousAnswer || "(Blank)"}
                          </span>
                          {item.previousWorking ? (
                            <span className="text-[#6E6B64]">
                              {" "}
                              · Working: {item.previousWorking}
                            </span>
                          ) : null}
                        </div>
                        <div>
                          <strong className="text-[#141413]">
                            Examiner Diagnosis:
                          </strong>{" "}
                          {item.feedbackSummary}
                        </div>
                      </div>
                    </div>

                    {/* Inline Spaced Retry Box */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-2 items-end">
                      <div className="md:col-span-6">
                        <label className="block text-xs font-semibold text-[#141413] mb-1.5">
                          Retry Method / Working (M1 Credit)
                        </label>
                        <input
                          type="text"
                          value={retryInput.working}
                          onChange={(e) =>
                            setRetryInputs((prev) => ({
                              ...prev,
                              [q.id]: {
                                ...retryInput,
                                working: e.target.value,
                              },
                            }))
                          }
                          placeholder="Show your calculation step..."
                          className="w-full rounded-xl border border-[#D5CFC2] bg-[#FAF9F5] px-3.5 py-2.5 text-sm font-mono text-[#141413] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div className="md:col-span-3">
                        <label className="block text-xs font-semibold text-[#141413] mb-1.5">
                          Final Answer (A1)
                        </label>
                        <div className="flex items-center gap-2">
                          {q.answerPrefix && (
                            <span className="text-sm font-mono text-[#57554F]">
                              {q.answerPrefix}
                            </span>
                          )}
                          <input
                            type="text"
                            value={retryInput.final}
                            onChange={(e) =>
                              setRetryInputs((prev) => ({
                                ...prev,
                                [q.id]: {
                                  ...retryInput,
                                  final: e.target.value,
                                },
                              }))
                            }
                            placeholder="Answer"
                            className="w-full rounded-xl border border-[#D5CFC2] bg-[#FAF9F5] px-3.5 py-2.5 text-sm font-mono text-[#141413] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
                          />
                          {q.answerUnit && (
                            <span className="text-sm font-mono text-[#57554F]">
                              {q.answerUnit}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="md:col-span-3 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const firstStepId =
                              q.markScheme.workingSteps[0]?.id;
                            const stepMap: Record<string, string> = firstStepId
                              ? { [firstStepId]: retryInput.working }
                              : {};
                            const res = gradeQuestionResponse(
                              q,
                              retryInput.final,
                              stepMap
                            );
                            setRetryGrades((prev) => ({
                              ...prev,
                              [q.id]: res,
                            }));
                          }}
                          className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0F4C3A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0B382B] transition-colors"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>Check Retry</span>
                        </button>
                      </div>
                    </div>

                    {retryResult && (
                      <div
                        className={`rounded-2xl border p-4 text-xs space-y-2 ${
                          retryResult.isFullyCorrect
                            ? "border-[#0F4C3A]/30 bg-[#E6F0EC]/60 text-[#141413]"
                            : "border-amber-300 bg-amber-50/70 text-[#141413]"
                        }`}
                      >
                        <div className="flex items-center justify-between font-semibold">
                          <span className="text-[#0F4C3A]">
                            Retry Score: {retryResult.marksAwarded} /{" "}
                            {retryResult.maxMarks} marks
                          </span>
                          <Link
                            href={`/topics/${q.topicId}`}
                            className="underline underline-offset-4 text-[#0F4C3A]"
                          >
                            Open Topic Study Guide →
                          </Link>
                        </div>
                        <p className="text-[#3D3B37]">
                          {retryResult.overallFeedback}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
