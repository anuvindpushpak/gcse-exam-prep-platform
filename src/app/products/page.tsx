"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  FileCheck2,
  Globe2,
  Lock,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { usePlatform } from "@/components/providers/PlatformProvider";
import {
  ExamCatalogueEntry,
  GLOBAL_EXAM_CATALOGUE,
  REGION_METADATA,
  RegionId,
} from "@/content/catalogue";

function ProductsTrustShowcaseContent() {
  const searchParams = useSearchParams();
  const { submitContactEnquiry, openCheckout } = usePlatform();

  const initialRegionParam = searchParams.get("region") as RegionId | null;
  const validParamRegion: RegionId =
    initialRegionParam &&
    ["UK", "INDIA", "USA", "GLOBAL"].includes(initialRegionParam)
      ? initialRegionParam
      : "UK";

  const [selectedRegion, setSelectedRegion] =
    useState<RegionId>(validParamRegion);

  const regionExams = useMemo(
    () => GLOBAL_EXAM_CATALOGUE.filter((e) => e.region === selectedRegion),
    [selectedRegion]
  );

  const [selectedExamId, setSelectedExamId] = useState<string>(
    regionExams[0]?.id || "uk-gcse-maths-foundation"
  );

  const activeExam =
    regionExams.find((e) => e.id === selectedExamId) ||
    regionExams[0] ||
    GLOBAL_EXAM_CATALOGUE[0];

  const handleSelectRegion = (reg: RegionId) => {
    setSelectedRegion(reg);
    const firstInRegion = GLOBAL_EXAM_CATALOGUE.find((e) => e.region === reg);
    if (firstInRegion) {
      setSelectedExamId(firstInRegion.id);
    }
  };

  // Interactive M1 + A1 Method Grading Mini-Demo State
  const [demoWorking, setDemoWorking] = useState("");
  const [demoFinal, setDemoFinal] = useState("");
  const [demoResult, setDemoResult] = useState<{
    marks: number;
    code: string;
    feedback: string;
  } | null>(null);

  const evaluateDemoQuestion = (workingVal: string, finalVal: string) => {
    const cleanFinal = finalVal.replace(/[£\s]/g, "").trim();
    const cleanWork = workingVal.replace(/[£\s]/g, "").trim();
    const hasMethod =
      cleanWork === "20" ||
      cleanWork.includes("180/9") ||
      cleanWork.includes("180÷9") ||
      cleanWork.includes("=20");

    if (cleanFinal === "100") {
      setDemoResult({
        marks: 2,
        code: "M1 A1 (2/2)",
        feedback:
          "Full marks! Correct 1-part method (M1) and accurate larger share £100 (A1).",
      });
    } else if (hasMethod && cleanFinal === "80") {
      setDemoResult({
        marks: 1,
        code: "M1 A0 (1/2)",
        feedback:
          "1 Method Mark awarded (M1): You correctly found 1 part = £20, then calculated the smaller share (£80) instead of the larger share (5 × £20 = £100).",
      });
    } else if (hasMethod) {
      setDemoResult({
        marks: 1,
        code: "M1 A0 (1/2)",
        feedback:
          "1 Method Mark awarded (M1) for finding 1 part = £20. Multiply 5 × £20 for the final A1 accuracy mark.",
      });
    } else {
      setDemoResult({
        marks: 0,
        code: "M0 A0 (0/2)",
        feedback:
          "Hint: Total parts = 4 + 5 = 9. Divide £180 by 9 to earn your M1 method mark.",
      });
    }
  };

  // Waitlist modal state for upcoming products
  const [waitlistExam, setWaitlistExam] = useState<ExamCatalogueEntry | null>(
    null
  );
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistName, setWaitlistName] = useState("");
  const [waitlistSubmitting, setWaitlistSubmitting] = useState(false);
  const [waitlistConfirmedIds, setWaitlistConfirmedIds] = useState<string[]>(
    []
  );

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistExam || !waitlistEmail.trim()) return;
    setWaitlistSubmitting(true);
    try {
      await submitContactEnquiry({
        fullName: waitlistName.trim() || "Waitlist Request",
        email: waitlistEmail.trim(),
        role: `Waitlist · ${waitlistExam.countryLabel} · ${waitlistExam.category}`,
        message: `Early access notification requested for ${waitlistExam.examName} (${waitlistExam.subject} — ${waitlistExam.level}).`,
      });
      setWaitlistConfirmedIds((prev) => [...prev, waitlistExam.id]);
      setWaitlistExam(null);
      setWaitlistEmail("");
      setWaitlistName("");
    } finally {
      setWaitlistSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      {/* Section 1: Three Simple Steps */}
      <section className="mx-auto max-w-6xl px-6 pt-14 pb-16 sm:pt-20 sm:pb-20 space-y-12">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-white px-4 py-1.5 text-xs font-medium text-[#3D3B37] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#0F4C3A]" />
            <span>Products & Global Curriculum Architecture</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#141413] leading-[1.12]">
            Three simple steps from{" "}
            <span className="italic font-normal text-[#0F4C3A]">
              first diagnostic to exam confidence.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[#57554F] leading-relaxed">
            Every Examora preparation system follows the same disciplined,
            friction-free pathway to measurable exam-day readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: "01",
              title: "Take free diagnostic.",
              body: "Complete a short baseline assessment in the Exam Room to pinpoint exact topic strengths and mark gaps.",
            },
            {
              step: "02",
              title: "Practice in exam setup.",
              body: "Solve realistic non-calculator and calculator papers under timed conditions with M1 + A1 method credit.",
            },
            {
              step: "03",
              title: "Track live progress.",
              body: "Monitor readiness scores, clear your Mistake Journal, and share live progress via your Parent Link Code.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-3xl border border-[#E8E4DB] bg-white p-7 shadow-sm space-y-3"
            >
              <div className="font-serif text-2xl font-medium text-[#0F4C3A]">
                {item.step}
              </div>
              <h2 className="text-base font-semibold text-[#141413]">
                {item.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#57554F] leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Product catalog — Trust-Led Showcase */}
      <section className="border-t border-[#E8E4DB] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 space-y-10">
          {/* Clean Standalone Section Header */}
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E8E4DB] bg-[#FAF9F5] px-4 py-1.5 text-xs font-medium text-[#3D3B37]">
              <Globe2 className="h-3.5 w-3.5 text-[#0F4C3A]" />
              <span>Product catalog</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
              Built to earn trust before you subscribe.
            </h2>
            <p className="text-sm sm:text-base text-[#57554F]">
              Choose your region, select a course below, and inspect our
              specification calibration and live step-marked grading before you
              enrol.
            </p>
          </div>

          {/* Clean Stacked Selector: Regions -> Hairline Divider -> Courses */}
          <div className="rounded-3xl border border-[#E8E4DB] bg-[#FAF9F5] p-6 sm:p-7 space-y-5">
            {/* Row 1: Regions */}
            <div className="space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#6E6B64]">
                1. Region
              </div>
              <div className="flex flex-wrap gap-2.5">
                {REGION_METADATA.map((reg) => {
                  const active = selectedRegion === reg.id;
                  return (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => handleSelectRegion(reg.id)}
                      className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${
                        active
                          ? "bg-[#0F4C3A] text-white shadow-sm"
                          : "border border-[#E8E4DB] bg-white text-[#3D3B37] hover:border-[#0F4C3A]"
                      }`}
                    >
                      {reg.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hairline Divider */}
            <div className="border-t border-[#E8E4DB]" />

            {/* Row 2: Courses in Selected Region */}
            <div className="space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#6E6B64]">
                2. Course / Examination
              </div>
              <div className="flex flex-wrap gap-2.5">
                {regionExams.map((exam) => {
                  const active = activeExam.id === exam.id;
                  return (
                    <button
                      key={exam.id}
                      type="button"
                      onClick={() => setSelectedExamId(exam.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                        active
                          ? "bg-[#141413] text-white shadow-sm"
                          : "border border-[#E8E4DB] bg-white text-[#57554F] hover:border-[#141413] hover:text-[#141413]"
                      }`}
                    >
                      {exam.isAvailable && (
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            active ? "bg-emerald-400" : "bg-[#0F4C3A]"
                          }`}
                        />
                      )}
                      <span>
                        {exam.examName} ({exam.level.split("·")[0].trim()})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* LIVE FLAGSHIP TRUST SHOWCASE */}
          {activeExam.isAvailable ? (
            <div className="space-y-8">
              {/* Top Flagship Value + Commercial Anchor Card */}
              <div className="rounded-[2.25rem] border-2 border-[#0F4C3A] bg-[#FAF9F5] p-8 sm:p-10 shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F4C3A] px-3.5 py-1 text-xs font-semibold text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        <span>Available Now</span>
                      </span>
                      <span className="rounded-full border border-[#E8E4DB] bg-white px-3 py-1 text-xs font-medium text-[#3D3B37]">
                        {activeExam.id === "us-gmat-focus"
                          ? "$59.99 one-time · Quant, Verbal & Data Insights"
                          : activeExam.id === "us-digital-sat"
                          ? "$49.99 one-time · Math & Reading / Writing"
                          : activeExam.id === "us-gre-general"
                          ? "$49.99 one-time · Quantitative & Verbal Reasoning"
                          : activeExam.id === "gl-igcse-0580"
                          ? "£44.99 one-time · Core & Extended (Grades A*–C)"
                          : activeExam.id === "in-upsc-cse"
                          ? "₹1,499 one-time · Prelims GS Paper I & CSAT"
                          : activeExam.id === "in-gmat-focus"
                          ? "₹1,999 one-time · Quant, Verbal & Data Insights"
                          : activeExam.id === "in-cat-mba"
                          ? "₹1,499 one-time · QA, DILR & VARC"
                          : activeExam.id === "in-jee-neet-foundation"
                          ? "₹1,999 one-time · Physics, Chemistry, Maths & Bio"
                          : activeExam.id === "uk-11plus-entrance"
                          ? "£34.99 one-time · Maths, Verbal & Non-Verbal Reasoning"
                          : activeExam.id === "uk-alevel-maths"
                          ? "£49.99 one-time · Pure, Mechanics & Statistics"
                          : activeExam.id === "uk-gcse-english-lang"
                          ? "£39.99 one-time · Paper 1 & Paper 2 (AO1–AO6)"
                          : activeExam.id === "uk-gcse-combined-science"
                          ? "£44.99 one-time · Biology, Chemistry & Physics"
                          : activeExam.id === "uk-gcse-maths-higher"
                          ? "£44.99 one-time · Complete Grades 6–9 Higher Tier"
                          : "£39.99 one-time · Less than 1 hour of private tutoring"}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
                      {activeExam.examName} — {activeExam.level.split("·")[0].trim()}
                    </h3>

                    <p className="text-base font-medium text-[#0F4C3A]">
                      {activeExam.valueOutcome}
                    </p>

                    <p className="text-sm text-[#57554F] leading-relaxed">
                      {activeExam.description}
                    </p>
                  </div>

                  <div className="lg:col-span-5 flex flex-col gap-3">
                    <Link
                      href={
                        activeExam.diagnosticHref ||
                        "/exam/diag-edexcel-foundation"
                      }
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0F4C3A] px-6 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
                    >
                      <span>Start Free 12-Question Diagnostic</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <div className="grid grid-cols-2 gap-3">
                      <Link
                        href={activeExam.productHref || "/gcse-maths"}
                        className="inline-flex items-center justify-center rounded-full border border-[#141413] bg-white px-4 py-3 text-xs font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-all"
                      >
                        Full Syllabus & Details
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          openCheckout(
                            activeExam.id === "us-gmat-focus"
                              ? "prod-us-gmat-pack"
                              : activeExam.id === "us-digital-sat"
                              ? "prod-us-sat-pack"
                              : activeExam.id === "us-gre-general"
                              ? "prod-us-gre-pack"
                              : activeExam.id === "gl-igcse-0580"
                              ? "prod-gl-igcse-pack"
                              : activeExam.id === "in-upsc-cse"
                              ? "prod-in-upsc-pack"
                              : activeExam.id === "in-gmat-focus"
                              ? "prod-in-gmat-pack"
                              : activeExam.id === "in-cat-mba"
                              ? "prod-in-cat-pack"
                              : activeExam.id === "in-jee-neet-foundation"
                              ? "prod-in-jee-neet-pack"
                              : activeExam.id === "uk-11plus-entrance"
                              ? "prod-11plus-entrance-pack"
                              : activeExam.id === "uk-alevel-maths"
                              ? "prod-alevel-maths-pack"
                              : activeExam.id === "uk-gcse-english-lang"
                              ? "prod-gcse-english-language-pack"
                              : activeExam.id === "uk-gcse-combined-science"
                              ? "prod-gcse-combined-science-pack"
                              : activeExam.id === "uk-gcse-maths-higher"
                              ? "prod-gcse-maths-higher-pack"
                              : "prod-gcse-maths-grade4-pack"
                          )
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0F4C3A] bg-[#E6F0EC] px-4 py-3 text-xs font-semibold text-[#0F4C3A] hover:bg-[#0F4C3A] hover:text-white transition-all"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>
                          Enrol ·{" "}
                          {activeExam.id === "in-upsc-cse" ||
                          activeExam.id === "in-cat-mba"
                            ? "₹1,499"
                            : activeExam.id === "in-gmat-focus" ||
                              activeExam.id === "in-jee-neet-foundation"
                            ? "₹1,999"
                            : activeExam.id === "us-gmat-focus"
                            ? "$59.99"
                            : activeExam.id === "us-digital-sat" ||
                              activeExam.id === "us-gre-general"
                            ? "$49.99"
                            : activeExam.id === "uk-11plus-entrance"
                            ? "£34.99"
                            : activeExam.id === "uk-alevel-maths"
                            ? "£49.99"
                            : activeExam.id === "uk-gcse-combined-science" ||
                              activeExam.id === "uk-gcse-maths-higher" ||
                              activeExam.id === "gl-igcse-0580"
                            ? "£44.99"
                            : "£39.99"}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Middle Grid: Board Calibration + Live M1/A1 Grading Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left 5 cols: Official Exam Board Calibration */}
                <div className="lg:col-span-5 rounded-3xl border border-[#E8E4DB] bg-[#FAF9F5] p-7 space-y-5">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#0F4C3A]">
                      Exam Board Calibration
                    </span>
                    <h4 className="font-serif text-xl font-medium text-[#141413] mt-1">
                      Tuned to real Grade 4 pass boundaries.
                    </h4>
                  </div>

                  <div className="space-y-3">
                    {[
                      {
                        board: "Pearson Edexcel",
                        code: "1MA1",
                        benchmark: "62%",
                        papers: "Paper 1F (Non-Calc) + 2F & 3F (Calc)",
                      },
                      {
                        board: "AQA",
                        code: "8300",
                        benchmark: "60%",
                        papers: "Paper 1F (Non-Calc) + 2F & 3F (Calc)",
                      },
                      {
                        board: "OCR",
                        code: "J560",
                        benchmark: "58%",
                        papers: "Paper 1 (Calc) + Paper 2 (Non-Calc) + Paper 3",
                      },
                    ].map((spec) => (
                      <div
                        key={spec.code}
                        className="rounded-2xl border border-[#E8E4DB] bg-white p-4 flex items-center justify-between gap-4"
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#141413]">
                            {spec.board}{" "}
                            <span className="font-mono text-xs text-[#0F4C3A]">
                              ({spec.code})
                            </span>
                          </div>
                          <div className="text-[11px] text-[#6E6B64] mt-0.5">
                            {spec.papers}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-serif text-lg font-semibold text-[#0F4C3A]">
                            {spec.benchmark}
                          </div>
                          <div className="text-[10px] text-[#6E6B64]">
                            Grade 4 target
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right 7 cols: Live Interactive M1 + A1 Grading Preview */}
                <div className="lg:col-span-7 rounded-3xl border border-[#E8E4DB] bg-white p-7 sm:p-8 shadow-sm space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E4DB] pb-4">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-[#0F4C3A]">
                        Interactive Proof · Step-Marked Grading
                      </span>
                      <h4 className="font-serif text-xl font-medium text-[#141413] mt-0.5">
                        Try how Examora awards partial M1 method marks.
                      </h4>
                    </div>
                    <span className="rounded-full bg-[#FAF9F5] border border-[#E8E4DB] px-3 py-1 text-xs font-mono font-semibold text-[#3D3B37]">
                      2 Marks (M1 + A1)
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[#FAF9F5] border border-[#E8E4DB] p-4 text-sm font-medium text-[#141413]">
                    Question: Two friends share <strong>£180</strong> in the
                    ratio <strong>4 : 5</strong>. Work out the{" "}
                    <strong>larger share</strong>.
                  </div>

                  {/* Quick Test Presets */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-[#6E6B64]">Quick try:</span>
                    <button
                      type="button"
                      onClick={() => {
                        setDemoWorking("180 / 9 = 20");
                        setDemoFinal("100");
                        evaluateDemoQuestion("180 / 9 = 20", "100");
                      }}
                      className="rounded-full border border-[#E8E4DB] bg-[#FAF9F5] px-3 py-1 font-medium text-[#141413] hover:border-[#0F4C3A]"
                    >
                      Correct (£100)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDemoWorking("180 / 9 = 20");
                        setDemoFinal("80");
                        evaluateDemoQuestion("180 / 9 = 20", "80");
                      }}
                      className="rounded-full border border-[#E8E4DB] bg-[#FAF9F5] px-3 py-1 font-medium text-[#141413] hover:border-[#0F4C3A]"
                    >
                      Simulate Slip (£80 with M1 Method)
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                    <div className="sm:col-span-5">
                      <label className="block text-xs font-semibold text-[#3D3B37] mb-1">
                        Working Step (M1)
                      </label>
                      <input
                        type="text"
                        value={demoWorking}
                        onChange={(e) => setDemoWorking(e.target.value)}
                        placeholder="e.g. 180 / 9 = 20"
                        className="w-full rounded-xl border border-[#D5CFC2] bg-[#FAF9F5] px-3.5 py-2.5 text-sm font-mono text-[#141413] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="block text-xs font-semibold text-[#3D3B37] mb-1">
                        Final Answer (£)
                      </label>
                      <input
                        type="text"
                        value={demoFinal}
                        onChange={(e) => setDemoFinal(e.target.value)}
                        placeholder="e.g. 100"
                        className="w-full rounded-xl border border-[#D5CFC2] bg-[#FAF9F5] px-3.5 py-2.5 text-sm font-mono text-[#141413] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <button
                        type="button"
                        onClick={() =>
                          evaluateDemoQuestion(demoWorking, demoFinal)
                        }
                        className="w-full rounded-full bg-[#141413] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0F4C3A] transition-colors"
                      >
                        Check Marks
                      </button>
                    </div>
                  </div>

                  {demoResult && (
                    <div
                      className={`rounded-2xl border p-4 text-xs space-y-1 ${
                        demoResult.marks === 2
                          ? "border-[#0F4C3A]/30 bg-[#E6F0EC]/70 text-[#141413]"
                          : "border-amber-300 bg-amber-50/70 text-[#141413]"
                      }`}
                    >
                      <div className="font-semibold text-[#0F4C3A]">
                        Awarded: {demoResult.code}
                      </div>
                      <p className="text-[#3D3B37]">{demoResult.feedback}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Trust & Safeguards Strip */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    icon: FileCheck2,
                    title: "Deterministic Symbolic Checking",
                    body: "Every answer and algebraic step is verified mathematically—never guessed by an unverified chatbot.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "14-Day Peace-of-Mind Guarantee",
                    body: "Try the £39.99 pack with zero risk. Full 100% refund within 14 days if it is not right for your child.",
                  },
                  {
                    icon: Lock,
                    title: "UK GDPR & Children's Code",
                    body: "Minimal personal data, zero ads, and parent-linked readiness tracking authorised by your student code.",
                  },
                ].map((trust) => {
                  const Icon = trust.icon;
                  return (
                    <div
                      key={trust.title}
                      className="rounded-3xl border border-[#E8E4DB] bg-[#FAF9F5] p-6 flex items-start gap-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white border border-[#E8E4DB] text-[#0F4C3A]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-sm font-semibold text-[#141413]">
                          {trust.title}
                        </h5>
                        <p className="text-xs text-[#57554F] leading-relaxed">
                          {trust.body}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* UPCOMING EXAM PREVIEW CARD */
            <div className="rounded-[2.25rem] border border-[#E8E4DB] bg-[#FAF9F5] p-8 sm:p-12 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#E8E4DB] bg-white px-3.5 py-1 text-xs font-semibold text-[#57554F]">
                    {activeExam.availabilityStatus}
                  </span>
                  <span className="text-xs font-semibold text-[#0F4C3A]">
                    {activeExam.countryLabel} · {activeExam.category} ·{" "}
                    {activeExam.level}
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
                  {activeExam.examName} — {activeExam.subject}
                </h3>

                <p className="text-base font-medium text-[#0F4C3A]">
                  {activeExam.valueOutcome}
                </p>

                <p className="text-sm text-[#57554F] leading-relaxed">
                  {activeExam.description}
                </p>
              </div>

              <div className="shrink-0">
                {waitlistConfirmedIds.includes(activeExam.id) ? (
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#E6F0EC] px-6 py-3.5 text-xs font-semibold text-[#0F4C3A]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Early Access Requested</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setWaitlistExam(activeExam)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-7 py-4 text-xs font-semibold text-white hover:bg-[#0F4C3A] transition-colors"
                  >
                    <Bell className="h-4 w-4" />
                    <span>Notify Me at Launch</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Waitlist Modal */}
      {waitlistExam && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/45 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl border border-[#E8E4DB] bg-[#FAF9F5] shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#E8E4DB] bg-white px-6 py-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#0F4C3A]">
                  {waitlistExam.countryLabel} · {waitlistExam.category}
                </div>
                <h3 className="font-serif text-lg font-semibold text-[#141413]">
                  {waitlistExam.examName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setWaitlistExam(null)}
                className="rounded-full p-1.5 text-[#6E6B64] hover:bg-[#F3F1EA]"
                aria-label="Close waitlist modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleWaitlistSubmit} className="p-6 space-y-4">
              <p className="text-xs text-[#57554F] leading-relaxed">
                Leave your email below to receive early-adopter access as soon
                as{" "}
                <strong>
                  {waitlistExam.examName} ({waitlistExam.level})
                </strong>{" "}
                launches.
              </p>

              <div>
                <label className="block text-xs font-semibold text-[#3D3B37] mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={waitlistName}
                  onChange={(e) => setWaitlistName(e.target.value)}
                  placeholder="e.g. Aarav / Sarah"
                  className="w-full rounded-xl border border-[#E8E4DB] bg-white px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#0F4C3A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D3B37] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={waitlistEmail}
                  onChange={(e) => setWaitlistEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#E8E4DB] bg-white px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#0F4C3A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={waitlistSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0B382B] disabled:opacity-50 transition-colors"
              >
                <Bell className="h-4 w-4" />
                <span>
                  {waitlistSubmitting
                    ? "Saving Request..."
                    : "Notify Me at Launch"}
                </span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-6 py-20 text-sm text-[#6E6B64]">
          Loading Examora Product Catalog...
        </div>
      }
    >
      <ProductsTrustShowcaseContent />
    </Suspense>
  );
}
