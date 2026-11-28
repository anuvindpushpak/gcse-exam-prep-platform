"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  GitBranch,
  Globe2,
  Lock,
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

function ProductsMindMapContent() {
  const searchParams = useSearchParams();
  const { submitContactEnquiry } = usePlatform();

  const initialRegionParam = searchParams.get("region") as RegionId | null;
  const [selectedRegion, setSelectedRegion] = useState<RegionId>(
    initialRegionParam &&
      ["UK", "INDIA", "USA", "GLOBAL"].includes(initialRegionParam)
      ? initialRegionParam
      : "UK"
  );

  const regionCategories = useMemo(() => {
    const items = GLOBAL_EXAM_CATALOGUE.filter(
      (e) => e.region === selectedRegion
    );
    return Array.from(new Set(items.map((e) => e.category)));
  }, [selectedRegion]);

  const [selectedCategory, setSelectedCategory] = useState<string>(
    regionCategories[0] || "GCSE"
  );

  useEffect(() => {
    if (!regionCategories.includes(selectedCategory)) {
      setSelectedCategory(regionCategories[0] || "");
    }
  }, [regionCategories, selectedCategory]);

  const categoryExams = useMemo(() => {
    return GLOBAL_EXAM_CATALOGUE.filter(
      (e) => e.region === selectedRegion && e.category === selectedCategory
    );
  }, [selectedRegion, selectedCategory]);

  const [selectedExamId, setSelectedExamId] = useState<string>(
    categoryExams[0]?.id || "uk-gcse-maths-foundation"
  );

  useEffect(() => {
    if (!categoryExams.some((e) => e.id === selectedExamId)) {
      setSelectedExamId(categoryExams[0]?.id || "");
    }
  }, [categoryExams, selectedExamId]);

  const activeExam =
    categoryExams.find((e) => e.id === selectedExamId) ||
    categoryExams[0] ||
    GLOBAL_EXAM_CATALOGUE[0];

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

  const liveProducts = GLOBAL_EXAM_CATALOGUE.filter((e) => e.isAvailable);
  const upcomingProducts = GLOBAL_EXAM_CATALOGUE.filter((e) => !e.isAvailable);

  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      {/* Section 1: Easy Steps to Value */}
      <section className="mx-auto max-w-6xl px-6 pt-14 pb-16 sm:pt-20 sm:pb-20 space-y-12">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-white px-4 py-1.5 text-xs font-medium text-[#3D3B37] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#0F4C3A]" />
            <span>Products & Global Curriculum Architecture</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#141413] leading-[1.12]">
            Four simple steps from{" "}
            <span className="italic font-normal text-[#0F4C3A]">
              first diagnostic to exam confidence.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[#57554F] leading-relaxed">
            Whether you are preparing for UK GCSEs, Indian competitive exams, or
            US graduate admissions, every Examora product follows the same
            friction-free path to measurable results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: "01",
              title: "Select Country & Exam",
              body: "Use the interactive mind map below to pinpoint your country, exam category, subject, and target tier.",
            },
            {
              step: "02",
              title: "Take Free Diagnostic",
              body: "Complete a short baseline test in the Exam Room to uncover exact topic strengths and mark gaps.",
            },
            {
              step: "03",
              title: "Practise Step-by-Step",
              body: "Study concise guides and solve infinite fresh number variations with M1 + A1 method credit.",
            },
            {
              step: "04",
              title: "Track Readiness Live",
              body: "Sit timed mock exams, clear your Mistake Journal, and share live progress via your Parent Link Code.",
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

      {/* Section 2: Interactive Category–Product Mind Map */}
      <section className="border-y border-[#E8E4DB] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E8E4DB] bg-[#FAF9F5] px-4 py-1.5 text-xs font-medium text-[#3D3B37]">
                <GitBranch className="h-3.5 w-3.5 text-[#0F4C3A]" />
                <span>Interactive Product Mind Map</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
                Navigate Countries, Categories & Levels.
              </h2>
              <p className="text-sm sm:text-base text-[#57554F]">
                Click any node across the four tiers below to trace the pathway
                from region to subject level and inspect availability.
              </p>
            </div>
          </div>

          {/* Interactive 4-Column Connected Mind Map Canvas */}
          <div className="rounded-[2rem] border border-[#E8E4DB] bg-[#FAF9F5] p-6 sm:p-8 shadow-sm space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Column 1: Root + Country Nodes (3 cols) */}
              <div className="lg:col-span-3 space-y-3">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#6E6B64]">
                  1. Country / Region
                </div>
                <div className="space-y-2.5">
                  {REGION_METADATA.map((reg) => {
                    const active = selectedRegion === reg.id;
                    const hasLive = GLOBAL_EXAM_CATALOGUE.some(
                      (e) => e.region === reg.id && e.isAvailable
                    );
                    return (
                      <button
                        key={reg.id}
                        type="button"
                        onClick={() => setSelectedRegion(reg.id)}
                        className={`w-full flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-xs font-semibold transition-all ${
                          active
                            ? "border-[#0F4C3A] bg-[#0F4C3A] text-white shadow-sm"
                            : "border-[#E8E4DB] bg-white text-[#141413] hover:border-[#0F4C3A]"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <Globe2 className="h-3.5 w-3.5 opacity-80" />
                          <span>{reg.label}</span>
                        </span>
                        {hasLive && (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] ${
                              active
                                ? "bg-white text-[#0F4C3A]"
                                : "bg-[#E6F0EC] text-[#0F4C3A]"
                            }`}
                          >
                            Live
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Column 2: Exam Category Nodes (3 cols) */}
              <div className="lg:col-span-3 space-y-3">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#6E6B64]">
                  2. Exam Category
                </div>
                <div className="space-y-2.5 border-l-2 border-[#0F4C3A]/25 pl-4">
                  {regionCategories.map((cat) => {
                    const active = selectedCategory === cat;
                    const hasLive = GLOBAL_EXAM_CATALOGUE.some(
                      (e) =>
                        e.region === selectedRegion &&
                        e.category === cat &&
                        e.isAvailable
                    );
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-xs font-semibold transition-all ${
                          active
                            ? "border-[#141413] bg-[#141413] text-white shadow-sm"
                            : "border-[#E8E4DB] bg-white text-[#3D3B37] hover:border-[#141413]"
                        }`}
                      >
                        <span>{cat}</span>
                        {hasLive && (
                          <span
                            className={`h-2 w-2 rounded-full ${
                              active ? "bg-emerald-400" : "bg-[#0F4C3A]"
                            }`}
                            title="Contains live product"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Column 3: Subject & Level Nodes (3 cols) */}
              <div className="lg:col-span-3 space-y-3">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#6E6B64]">
                  3. Subject & Level
                </div>
                <div className="space-y-2.5 border-l-2 border-[#0F4C3A]/25 pl-4">
                  {categoryExams.map((exam) => {
                    const active = activeExam?.id === exam.id;
                    return (
                      <button
                        key={exam.id}
                        type="button"
                        onClick={() => setSelectedExamId(exam.id)}
                        className={`w-full rounded-2xl border p-3.5 text-left transition-all ${
                          active
                            ? "border-[#0F4C3A] bg-[#E6F0EC] ring-1 ring-[#0F4C3A]"
                            : "border-[#E8E4DB] bg-white hover:border-[#0F4C3A]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#141413]">
                            {exam.examName}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              exam.isAvailable
                                ? "bg-[#0F4C3A] text-white"
                                : "bg-[#FAF9F5] border border-[#E8E4DB] text-[#6E6B64]"
                            }`}
                          >
                            {exam.isAvailable ? "Live" : "Soon"}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#57554F] mt-1">
                          {exam.subject} · {exam.level}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Column 4: Live Programme Inspector Card (3 cols) */}
              <div className="lg:col-span-3 space-y-3">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#6E6B64]">
                  4. Selected Product
                </div>
                {activeExam && (
                  <div
                    className={`rounded-3xl border p-6 space-y-5 shadow-sm ${
                      activeExam.isAvailable
                        ? "border-2 border-[#0F4C3A] bg-white"
                        : "border-[#E8E4DB] bg-white"
                    }`}
                  >
                    <div className="space-y-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                          activeExam.isAvailable
                            ? "bg-[#0F4C3A] text-white"
                            : "bg-[#FAF9F5] border border-[#E8E4DB] text-[#57554F]"
                        }`}
                      >
                        {activeExam.availabilityStatus}
                      </span>
                      <h3 className="font-serif text-xl font-medium text-[#141413]">
                        {activeExam.examName}
                      </h3>
                      <div className="text-xs font-medium text-[#0F4C3A]">
                        {activeExam.subject} · {activeExam.level}
                      </div>
                    </div>

                    <p className="text-xs text-[#57554F] leading-relaxed">
                      {activeExam.description}
                    </p>

                    {activeExam.isAvailable ? (
                      <div className="space-y-2.5 pt-2">
                        <Link
                          href={activeExam.productHref || "/gcse-maths"}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4C3A] px-4 py-3 text-xs font-semibold text-white hover:bg-[#0B382B] transition-colors"
                        >
                          <span>Open Product Page</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          href={
                            activeExam.diagnosticHref ||
                            "/exam/diag-edexcel-foundation"
                          }
                          className="w-full inline-flex items-center justify-center rounded-full border border-[#141413] px-4 py-2.5 text-xs font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-colors"
                        >
                          Start Free Diagnostic
                        </Link>
                      </div>
                    ) : waitlistConfirmedIds.includes(activeExam.id) ? (
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C3A] pt-2">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Early Access Requested</span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setWaitlistExam(activeExam)}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#D5CFC2] bg-[#FAF9F5] px-4 py-2.5 text-xs font-semibold text-[#141413] hover:border-[#0F4C3A] hover:text-[#0F4C3A] transition-colors"
                      >
                        <Bell className="h-3.5 w-3.5" />
                        <span>Notify Me at Launch</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Active Breadcrumb Path Summary */}
            {activeExam && (
              <div className="border-t border-[#E8E4DB] pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#57554F]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-[#141413]">
                    Selected Path:
                  </span>
                  <span className="rounded-full bg-white border border-[#E8E4DB] px-3 py-1">
                    {activeExam.countryLabel}
                  </span>
                  <span>→</span>
                  <span className="rounded-full bg-white border border-[#E8E4DB] px-3 py-1">
                    {activeExam.category}
                  </span>
                  <span>→</span>
                  <span className="rounded-full bg-white border border-[#0F4C3A]/30 px-3 py-1 font-semibold text-[#0F4C3A]">
                    {activeExam.examName} ({activeExam.level})
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 3: Clear Distinction — Available Now vs Coming Soon */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24 space-y-16">
        {/* Available Now */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0F4C3A]" />
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#141413]">
              Available Now — Ready for Immediate Enrolment
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {liveProducts.map((item) => (
              <div
                key={item.id}
                className="rounded-[2rem] border-2 border-[#0F4C3A] bg-white p-8 sm:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-8"
              >
                <div className="space-y-3 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#0F4C3A] px-3 py-1 text-xs font-semibold text-white">
                      Available Now
                    </span>
                    <span className="text-xs font-medium text-[#57554F]">
                      {item.countryLabel} · {item.category} · {item.level}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#141413]">
                    {item.examName} — {item.level}
                  </h3>
                  <p className="text-sm sm:text-base text-[#57554F]">
                    {item.valueOutcome}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    href={item.productHref || "/gcse-maths"}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0B382B] transition-colors"
                  >
                    <span>Explore Product</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={item.diagnosticHref || "/exam"}
                    className="inline-flex items-center gap-2 rounded-full border border-[#141413] px-6 py-3.5 text-sm font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-colors"
                  >
                    <span>Free Diagnostic</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Coming Soon */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Lock className="h-4 w-4 text-[#6E6B64]" />
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#141413]">
              Upcoming Roadmap — In Curation & Planned Releases
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingProducts.map((item) => {
              const isWaitlisted = waitlistConfirmedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="rounded-3xl border border-[#E8E4DB] bg-white/80 p-7 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#0F4C3A]">
                        {item.countryLabel} · {item.category}
                      </span>
                      <span className="rounded-full bg-[#FAF9F5] border border-[#E8E4DB] px-2.5 py-0.5 text-[10px] font-medium text-[#57554F]">
                        {item.availabilityStatus}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-medium text-[#141413]">
                      {item.examName}
                    </h3>
                    <div className="text-xs font-medium text-[#6E6B64]">
                      {item.subject} · {item.level}
                    </div>
                    <p className="text-xs text-[#57554F] leading-relaxed">
                      {item.valueOutcome}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8E4DB]">
                    {isWaitlisted ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C3A]">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Early Access Requested</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setWaitlistExam(item)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] hover:text-[#0F4C3A] transition-colors"
                      >
                        <Bell className="h-3.5 w-3.5" />
                        <span>Notify Me at Launch →</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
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
          Loading Examora Product Catalogue...
        </div>
      }
    >
      <ProductsMindMapContent />
    </Suspense>
  );
}
