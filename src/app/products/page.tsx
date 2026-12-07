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
  const validParamRegion =
    initialRegionParam &&
    ["UK", "INDIA", "USA", "GLOBAL"].includes(initialRegionParam)
      ? initialRegionParam
      : null;

  const [selectedRegion, setSelectedRegion] = useState<RegionId | null>(
    validParamRegion
  );
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedExamId, setSelectedExamId] = useState<string | null>(null);

  const regionCategories = useMemo(() => {
    if (!selectedRegion) return [];
    const items = GLOBAL_EXAM_CATALOGUE.filter(
      (e) => e.region === selectedRegion
    );
    return Array.from(new Set(items.map((e) => e.category)));
  }, [selectedRegion]);

  const categoryExams = useMemo(() => {
    if (!selectedRegion || !selectedCategory) return [];
    return GLOBAL_EXAM_CATALOGUE.filter(
      (e) => e.region === selectedRegion && e.category === selectedCategory
    );
  }, [selectedRegion, selectedCategory]);

  const activeExam = useMemo(() => {
    if (!selectedExamId) return null;
    return categoryExams.find((e) => e.id === selectedExamId) || null;
  }, [categoryExams, selectedExamId]);

  const handleSelectRegion = (reg: RegionId) => {
    setSelectedRegion(reg);
    setSelectedCategory(null);
    setSelectedExamId(null);
  };

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    setSelectedExamId(null);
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
              title: "Take Free Diagnostic",
              body: "Complete a short baseline assessment in the Exam Room to pinpoint exact topic strengths and mark gaps.",
            },
            {
              step: "02",
              title: "Subscribe to exam preparation",
              body: "Unlock your full preparation pack with concise study guides, step-marked drills, and full mock papers.",
            },
            {
              step: "03",
              title: "Practice in exam setup",
              body: "Solve realistic non-calculator and calculator papers under timed conditions with M1 + A1 method credit.",
            },
            {
              step: "04",
              title: "Track live progress",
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

      {/* Section 2: Progressive Interactive Product Catalog */}
      <section className="border-y border-[#E8E4DB] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E8E4DB] bg-[#FAF9F5] px-4 py-1.5 text-xs font-medium text-[#3D3B37]">
                <GitBranch className="h-3.5 w-3.5 text-[#0F4C3A]" />
                <span>Product catalog</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
                Find the right preparation system.
              </h2>
              <p className="text-sm sm:text-base text-[#57554F]">
                Start by choosing a country below—each subsequent layer opens
                step-by-step as you narrow down your exam.
              </p>
            </div>
          </div>

          {/* Progressive Guided Layers */}
          <div className="rounded-[2rem] border border-[#E8E4DB] bg-[#FAF9F5] p-6 sm:p-8 shadow-sm space-y-8">
            {/* Layer 1: Country / Region (Always Visible, No Live Badges) */}
            <div className="space-y-3">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#6E6B64]">
                1. Choose Country / Region
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {REGION_METADATA.map((reg) => {
                  const active = selectedRegion === reg.id;
                  return (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => handleSelectRegion(reg.id)}
                      className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3.5 text-left text-xs font-semibold transition-all ${
                        active
                          ? "border-[#0F4C3A] bg-[#0F4C3A] text-white shadow-sm"
                          : "border-[#E8E4DB] bg-white text-[#141413] hover:border-[#0F4C3A]"
                      }`}
                    >
                      <Globe2 className="h-4 w-4 shrink-0 opacity-80" />
                      <span>{reg.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Layer 2: Exam Category (Appears ONLY after Country is selected) */}
            {selectedRegion && (
              <div className="border-t border-[#E8E4DB] pt-6 space-y-3">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#6E6B64]">
                  2. Choose Exam Category
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {regionCategories.map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => handleSelectCategory(cat)}
                        className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition-all ${
                          active
                            ? "border-[#141413] bg-[#141413] text-white shadow-sm"
                            : "border-[#E8E4DB] bg-white text-[#3D3B37] hover:border-[#141413]"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Layer 3: Subject & Level (Appears ONLY after Category is selected, No Live Badges) */}
            {selectedRegion && selectedCategory && (
              <div className="border-t border-[#E8E4DB] pt-6 space-y-3">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#6E6B64]">
                  3. Choose Subject & Level
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {categoryExams.map((exam) => {
                    const active = selectedExamId === exam.id;
                    return (
                      <button
                        key={exam.id}
                        type="button"
                        onClick={() => setSelectedExamId(exam.id)}
                        className={`rounded-2xl border p-4 text-left transition-all ${
                          active
                            ? "border-[#0F4C3A] bg-[#E6F0EC] ring-1 ring-[#0F4C3A]"
                            : "border-[#E8E4DB] bg-white hover:border-[#0F4C3A]"
                        }`}
                      >
                        <div className="text-sm font-serif font-medium text-[#141413]">
                          {exam.examName}
                        </div>
                        <div className="text-xs text-[#57554F] mt-1">
                          {exam.subject} · {exam.level}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Layer 4: Product Card (Appears ONLY after Subject & Level is selected — Live Status shown here only) */}
            {activeExam && (
              <div className="border-t border-[#E8E4DB] pt-6 space-y-3">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#6E6B64]">
                  4. Selected Product
                </div>
                <div
                  className={`rounded-3xl border p-7 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${
                    activeExam.isAvailable
                      ? "border-2 border-[#0F4C3A] bg-white"
                      : "border-[#E8E4DB] bg-white"
                  }`}
                >
                  <div className="space-y-3 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                          activeExam.isAvailable
                            ? "bg-[#0F4C3A] text-white"
                            : "bg-[#FAF9F5] border border-[#E8E4DB] text-[#57554F]"
                        }`}
                      >
                        {activeExam.availabilityStatus}
                      </span>
                      <span className="text-xs font-medium text-[#0F4C3A]">
                        {activeExam.countryLabel} · {activeExam.category} ·{" "}
                        {activeExam.level}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#141413]">
                      {activeExam.examName} — {activeExam.subject}
                    </h3>

                    <p className="text-sm text-[#57554F] leading-relaxed">
                      {activeExam.description}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                    {activeExam.isAvailable ? (
                      <>
                        <Link
                          href={activeExam.productHref || "/gcse-maths"}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-3.5 text-xs font-semibold text-white hover:bg-[#0B382B] transition-colors"
                        >
                          <span>Open Product Page</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          href={
                            activeExam.diagnosticHref ||
                            "/exam/diag-edexcel-foundation"
                          }
                          className="inline-flex items-center justify-center rounded-full border border-[#141413] px-6 py-3 text-xs font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-colors"
                        >
                          Start Free Diagnostic
                        </Link>
                      </>
                    ) : waitlistConfirmedIds.includes(activeExam.id) ? (
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C3A]">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Early Access Requested</span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setWaitlistExam(activeExam)}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D5CFC2] bg-[#FAF9F5] px-6 py-3 text-xs font-semibold text-[#141413] hover:border-[#0F4C3A] hover:text-[#0F4C3A] transition-colors"
                      >
                        <Bell className="h-3.5 w-3.5" />
                        <span>Notify Me at Launch</span>
                      </button>
                    )}
                  </div>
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
