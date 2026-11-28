"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Compass,
  Globe2,
  Layers,
  ShieldCheck,
  X,
} from "lucide-react";
import { usePlatform } from "@/components/providers/PlatformProvider";

type RegionId = "ALL" | "UK" | "INDIA" | "USA" | "GLOBAL";

interface ExamCatalogueEntry {
  id: string;
  region: Exclude<RegionId, "ALL">;
  countryLabel: string;
  category: string;
  examName: string;
  subject: string;
  level: string;
  valueOutcome: string;
  description: string;
  availabilityStatus: string;
  isAvailable: boolean;
  productHref?: string;
  diagnosticHref?: string;
}

const REGIONS: Array<{ id: RegionId; label: string }> = [
  { id: "ALL", label: "All Regions" },
  { id: "UK", label: "United Kingdom" },
  { id: "INDIA", label: "India" },
  { id: "USA", label: "United States" },
  { id: "GLOBAL", label: "Global Admissions" },
];

const GLOBAL_EXAM_CATALOGUE: ExamCatalogueEntry[] = [
  // UNITED KINGDOM
  {
    id: "uk-gcse-maths-foundation",
    region: "UK",
    countryLabel: "United Kingdom",
    category: "GCSE",
    examName: "GCSE Mathematics",
    subject: "Mathematics",
    level: "Foundation Tier · Grade 4 Target",
    valueOutcome:
      "Secure a confident Grade 4 pass across Pearson Edexcel, AQA & OCR.",
    description:
      "A complete self-service preparation system combining a syllabus-wide diagnostic assessment, concise topic study guides, step-marked (M1/A1) practice, and full realistic mock examinations.",
    availabilityStatus: "Available Now",
    isAvailable: true,
    productHref: "/gcse-maths",
    diagnosticHref: "/exam/diag-edexcel-foundation",
  },
  {
    id: "uk-gcse-maths-higher",
    region: "UK",
    countryLabel: "United Kingdom",
    category: "GCSE",
    examName: "GCSE Mathematics",
    subject: "Mathematics",
    level: "Higher Tier · Grades 6–9",
    valueOutcome:
      "Reach Grades 6–9 through advanced algebra, trigonometry, vectors & formal proof.",
    description:
      "Extends our symbolic step-grading engine to higher-tier problem solving, multi-line algebraic proof, and full Paper 1H, 2H, and 3H examination simulations.",
    availabilityStatus: "Planned Release",
    isAvailable: false,
  },
  {
    id: "uk-gcse-english-lang",
    region: "UK",
    countryLabel: "United Kingdom",
    category: "GCSE",
    examName: "GCSE English Language",
    subject: "English Language",
    level: "Grades 4–9 · Paper 1 & 2",
    valueOutcome:
      "Master unseen text comprehension, language analysis & transactional writing for Grades 4–9.",
    description:
      "Structured reading and writing pathways calibrated to official AO1–AO6 assessment objectives, with guided paragraph scaffolds and full Paper 1 & Paper 2 simulations.",
    availabilityStatus: "In Curation · Coming Soon",
    isAvailable: false,
  },
  {
    id: "uk-gcse-combined-science",
    region: "UK",
    countryLabel: "United Kingdom",
    category: "GCSE",
    examName: "GCSE Combined Science (Trilogy)",
    subject: "Biology, Chemistry & Physics",
    level: "Foundation & Higher Tiers",
    valueOutcome:
      "Build exam readiness across Biology, Chemistry & Physics with step-marked quantitative drills.",
    description:
      "Pinpoints cross-topic gaps across all six Combined Science papers, focusing on multi-step equation working, required practical variables, and extended-response precision.",
    availabilityStatus: "In Curation · Coming Soon",
    isAvailable: false,
  },
  {
    id: "uk-11plus-entrance",
    region: "UK",
    countryLabel: "United Kingdom",
    category: "11+ & Selective Entrance",
    examName: "11+ Grammar & Independent Entrance",
    subject: "Maths, Verbal & Non-Verbal Reasoning",
    level: "Year 5–6 · GL & CEM",
    valueOutcome:
      "Develop calm speed and accuracy across Mathematics, Verbal & Non-Verbal Reasoning.",
    description:
      "Structured baseline diagnostics, timed section practice, and transparent guardian readiness reporting designed for selective school entrance examinations.",
    availabilityStatus: "Planned Release",
    isAvailable: false,
  },
  {
    id: "uk-alevel-maths",
    region: "UK",
    countryLabel: "United Kingdom",
    category: "A-Level",
    examName: "A-Level Mathematics",
    subject: "Pure, Mechanics & Statistics",
    level: "Grades A*–B · Year 12–13",
    valueOutcome:
      "Master calculus, mechanics, and statistical hypothesis testing with step-by-step method credit.",
    description:
      "Built for sixth-form students aiming for top university STEM offers, featuring symbolic integration/differentiation checking and full A-Level mock papers.",
    availabilityStatus: "Planned Release",
    isAvailable: false,
  },

  // INDIA
  {
    id: "in-upsc-cse",
    region: "INDIA",
    countryLabel: "India",
    category: "UPSC & Civil Services",
    examName: "UPSC Civil Services (CSE)",
    subject: "General Studies & CSAT",
    level: "Prelims & Mains Foundation",
    valueOutcome:
      "Pinpoint syllabus gaps across Polity, Economy, History, Geography & CSAT aptitude.",
    description:
      "Disciplined diagnostic testing, PYQ trend mapping, elimination-trap analysis, and timed Prelims GS + CSAT simulations built for serious UPSC aspirants.",
    availabilityStatus: "Planned Release",
    isAvailable: false,
  },
  {
    id: "in-gmat-focus",
    region: "INDIA",
    countryLabel: "India",
    category: "GMAT & Management",
    examName: "GMAT India (Focus Edition)",
    subject: "Quant, Verbal & Data Insights",
    level: "655+ / 705+ Target Band",
    valueOutcome:
      "Achieve top global MBA percentiles with adaptive quantitative and data insights mastery.",
    description:
      "Calibrated for Indian applicants targeting ISB, IIM PGPX, and international business schools, with step-level quantitative error diagnosis and pacing analytics.",
    availabilityStatus: "Planned Release",
    isAvailable: false,
  },
  {
    id: "in-cat-mba",
    region: "INDIA",
    countryLabel: "India",
    category: "GMAT & Management",
    examName: "CAT (Common Admission Test)",
    subject: "QA, DILR & VARC",
    level: "95–99+ Percentile Target",
    valueOutcome:
      "Build section-wise speed and accuracy across Quantitative Ability and Data Interpretation.",
    description:
      "Topic-by-topic diagnostics, timed sectional sprints, and question-selection strategy tracking tailored for IIM and Tier-1 Indian MBA admissions.",
    availabilityStatus: "Planned Release",
    isAvailable: false,
  },
  {
    id: "in-jee-neet-foundation",
    region: "INDIA",
    countryLabel: "India",
    category: "Engineering & Medical",
    examName: "JEE Main & NEET Foundation",
    subject: "Physics, Chemistry & Maths / Biology",
    level: "Class 11–12 & Dropper",
    valueOutcome:
      "Eliminate negative-marking traps and strengthen conceptual problem solving.",
    description:
      "Symbolic numerical validation, formula-derivation checkpoints, and timed NTA-pattern mock simulations with Mistake Journal spaced retry.",
    availabilityStatus: "Planned Release",
    isAvailable: false,
  },

  // UNITED STATES
  {
    id: "us-gmat-focus",
    region: "USA",
    countryLabel: "United States",
    category: "GMAT & Graduate",
    examName: "GMAT USA (Focus Edition)",
    subject: "Quant, Verbal & Data Insights",
    level: "655–735+ MBA Target",
    valueOutcome:
      "Score competitively for M7 and Top-20 US MBA programmes through targeted error reduction.",
    description:
      "Diagnostic skill mapping across Quantitative Reasoning, Verbal Reasoning, and Data Insights, paired with timed adaptive practice blocks.",
    availabilityStatus: "Planned Release",
    isAvailable: false,
  },
  {
    id: "us-digital-sat",
    region: "USA",
    countryLabel: "United States",
    category: "Undergraduate Admissions",
    examName: "Digital SAT",
    subject: "Math & Reading / Writing",
    level: "1400–1550+ Target Score",
    valueOutcome:
      "Master adaptive Module 1 & Module 2 pacing for competitive US university admissions.",
    description:
      "Full symbolic algebra and geometry verification alongside College Board-aligned timed mock modules and parent readiness summaries.",
    availabilityStatus: "Planned Release",
    isAvailable: false,
  },
  {
    id: "us-gre-general",
    region: "USA",
    countryLabel: "United States",
    category: "GMAT & Graduate",
    examName: "GRE General Test",
    subject: "Quantitative & Verbal Reasoning",
    level: "320+ Graduate Target",
    valueOutcome:
      "Strengthen quantitative comparison accuracy and graduate-level analytical precision.",
    description:
      "Structured baseline diagnostics and high-yield quantitative drills designed for MS, MPP, and PhD applicants.",
    availabilityStatus: "Planned Release",
    isAvailable: false,
  },

  // GLOBAL ADMISSIONS
  {
    id: "gl-igcse-0580",
    region: "GLOBAL",
    countryLabel: "Global Admissions",
    category: "International Secondary",
    examName: "Cambridge IGCSE Mathematics (0580)",
    subject: "Mathematics",
    level: "Core & Extended Tiers (Grades A*–C)",
    valueOutcome:
      "Achieve top international qualification bands with step-marked Paper 2 & Paper 4 drills.",
    description:
      "Tailored specification pathways for Cambridge IGCSE Mathematics (0580) with full symbolic equivalence marking and guardian progress dashboards.",
    availabilityStatus: "Planned Release",
    isAvailable: false,
  },
];

export default function HomePage() {
  const { submitContactEnquiry } = usePlatform();

  const [selectedRegion, setSelectedRegion] = useState<RegionId>("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<string>("ALL");

  // Waitlist modal state for upcoming exams
  const [waitlistExam, setWaitlistExam] = useState<ExamCatalogueEntry | null>(
    null
  );
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistName, setWaitlistName] = useState("");
  const [waitlistSubmitting, setWaitlistSubmitting] = useState(false);
  const [waitlistConfirmedIds, setWaitlistConfirmedIds] = useState<string[]>(
    []
  );

  // Derive available categories for the chosen region
  const regionFiltered = useMemo(() => {
    if (selectedRegion === "ALL") return GLOBAL_EXAM_CATALOGUE;
    return GLOBAL_EXAM_CATALOGUE.filter((e) => e.region === selectedRegion);
  }, [selectedRegion]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(regionFiltered.map((e) => e.category)));
    return ["ALL", ...unique];
  }, [regionFiltered]);

  const categoryFiltered = useMemo(() => {
    if (selectedCategory === "ALL") return regionFiltered;
    return regionFiltered.filter((e) => e.category === selectedCategory);
  }, [regionFiltered, selectedCategory]);

  // Derive subjects/levels inside the active category
  const subjectLevels = useMemo(() => {
    const unique = Array.from(
      new Set(categoryFiltered.map((e) => `${e.subject} · ${e.level}`))
    );
    return ["ALL", ...unique];
  }, [categoryFiltered]);

  const finalExams = useMemo(() => {
    if (selectedLevelFilter === "ALL") return categoryFiltered;
    return categoryFiltered.filter(
      (e) => `${e.subject} · ${e.level}` === selectedLevelFilter
    );
  }, [categoryFiltered, selectedLevelFilter]);

  const availableExams = finalExams.filter((e) => e.isAvailable);
  const upcomingExams = finalExams.filter((e) => !e.isAvailable);

  const handleSelectRegion = (region: RegionId) => {
    setSelectedRegion(region);
    setSelectedCategory("ALL");
    setSelectedLevelFilter("ALL");
  };

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    setSelectedLevelFilter("ALL");
  };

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
      {/* Section 1: Vision & Value Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-12 pb-20 sm:pt-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-white px-4 py-1.5 text-xs font-medium text-[#3D3B37] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
              <span>Examora · Global Examination Excellence</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight text-[#141413] leading-[1.1]">
              Structured preparation for{" "}
              <span className="italic font-normal text-[#0F4C3A]">
                confident examination grades.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#57554F] leading-relaxed max-w-2xl">
              Our vision is to replace unstructured revision with a disciplined,
              measurable academic system across major national and international
              examinations. Pinpoint exact syllabus gaps, earn method credit on
              every working step, and enter the exam hall knowing your target
              score is secure.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#product-catalogue"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0F4C3A] px-7 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
              >
                <span>Find Your Exam by Country</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <Link
                href="/exam"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D5CFC2] bg-white px-6 py-4 text-sm font-medium text-[#3D3B37] hover:border-[#141413] hover:text-[#141413] transition-all"
              >
                <span>Take Free Diagnostic</span>
              </Link>
            </div>

            {/* Outcome Pillars — Single-Line Titles */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-[#E8E4DB]">
              <div>
                <div className="font-serif text-lg sm:text-2xl font-medium text-[#141413] whitespace-nowrap">
                  Pinpoint Gaps
                </div>
                <div className="text-xs text-[#6E6B64] mt-0.5">
                  Baseline diagnostic clarity
                </div>
              </div>
              <div>
                <div className="font-serif text-lg sm:text-2xl font-medium text-[#141413] whitespace-nowrap">
                  Method Marks
                </div>
                <div className="text-xs text-[#6E6B64] mt-0.5">
                  Step-by-step M1 + A1 grading
                </div>
              </div>
              <div>
                <div className="font-serif text-lg sm:text-2xl font-medium text-[#141413] whitespace-nowrap">
                  Secure Grades
                </div>
                <div className="text-xs text-[#6E6B64] mt-0.5">
                  Readiness before exam day
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Photography */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] border border-[#E8E4DB] bg-white p-3 shadow-sm">
              <img
                src="/images/hero-geometry.jpg"
                alt="Architectural mathematical instruments on warm travertine stone"
                className="w-full h-[360px] sm:h-[400px] object-cover rounded-[1.5rem]"
              />
              <div className="p-5 space-y-3.5">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-widest text-[#0F4C3A]">
                    Disciplined Preparation
                  </div>
                  <div className="font-serif text-lg sm:text-xl font-medium text-[#141413] mt-1 whitespace-nowrap">
                    Diagnose → Practise → Succeed
                  </div>
                </div>
                <div>
                  <Link
                    href="/gcse-maths"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F4F2EC] px-4 py-2 text-xs font-semibold text-[#141413] hover:bg-[#E8E4DB] transition-colors"
                  >
                    <span className="text-[#0F4C3A] uppercase tracking-wider text-[10px] font-bold">
                      Flagship Product · UK
                    </span>
                    <span>·</span>
                    <span>GCSE Maths →</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Global Exam Finder (Country -> Category -> Exam -> Subject & Level) */}
      <section
        id="product-catalogue"
        className="border-y border-[#E8E4DB] bg-white py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-[#FAF9F5] px-4 py-1.5 text-xs font-medium text-[#3D3B37] shadow-sm">
                <Globe2 className="h-3.5 w-3.5 text-[#0F4C3A]" />
                <span>Preparation Catalogue · Country & Exam Finder</span>
              </div>
              <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
                Choose your country, exam category & level.
              </h2>
              <p className="mt-2 text-base text-[#57554F]">
                Narrow down by region and qualification to find the right
                preparation system, subject syllabus, and tier for your target
                score.
              </p>
            </div>
          </div>

          {/* Guided 3-Tier Filter Panel: 1. Country/Region -> 2. Exam Category -> 3. Subject & Level */}
          <div className="rounded-3xl border border-[#E8E4DB] bg-[#FAF9F5] p-6 sm:p-8 space-y-6">
            {/* Step 1: Country / Region */}
            <div className="space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#6E6B64]">
                1. Country / Region
              </div>
              <div className="flex flex-wrap gap-2.5">
                {REGIONS.map((reg) => {
                  const active = selectedRegion === reg.id;
                  const count =
                    reg.id === "ALL"
                      ? GLOBAL_EXAM_CATALOGUE.length
                      : GLOBAL_EXAM_CATALOGUE.filter((e) => e.region === reg.id)
                          .length;
                  return (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => handleSelectRegion(reg.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                        active
                          ? "bg-[#0F4C3A] text-white shadow-sm"
                          : "border border-[#D5CFC2] bg-white text-[#3D3B37] hover:border-[#141413]"
                      }`}
                    >
                      <span>{reg.label}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-[#F4F2EC] text-[#6E6B64]"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Exam Category */}
            <div className="border-t border-[#E8E4DB] pt-5 space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#6E6B64]">
                2. Exam Category
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleSelectCategory(cat)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                        active
                          ? "bg-[#141413] text-white"
                          : "border border-[#E8E4DB] bg-white text-[#57554F] hover:border-[#141413] hover:text-[#141413]"
                      }`}
                    >
                      {cat === "ALL" ? "All Categories" : cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Subject & Level Drill-Down */}
            {subjectLevels.length > 2 && (
              <div className="border-t border-[#E8E4DB] pt-5 space-y-2.5">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#6E6B64]">
                  3. Subject & Level
                </div>
                <div className="flex flex-wrap gap-2">
                  {subjectLevels.map((lvl) => {
                    const active = selectedLevelFilter === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setSelectedLevelFilter(lvl)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                          active
                            ? "bg-[#E6F0EC] border border-[#0F4C3A] text-[#0F4C3A] font-semibold"
                            : "border border-[#E8E4DB] bg-white text-[#57554F] hover:border-[#0F4C3A]"
                        }`}
                      >
                        {lvl === "ALL" ? "All Subjects & Levels" : lvl}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Available Now Featured Card(s) */}
          {availableExams.map((item) => (
            <div
              key={item.id}
              className="rounded-[2rem] border-2 border-[#0F4C3A] bg-[#FAF9F5] p-8 sm:p-12 shadow-sm"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-2xl space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-3.5 py-1 text-xs font-semibold text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      <span>{item.availabilityStatus}</span>
                    </span>
                    <span className="rounded-full border border-[#E8E4DB] bg-white px-3 py-1 text-xs font-medium text-[#3D3B37]">
                      {item.countryLabel} · {item.category}
                    </span>
                    <span className="rounded-full border border-[#E8E4DB] bg-white px-3 py-1 text-xs font-medium text-[#0F4C3A]">
                      {item.subject} · {item.level}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
                    {item.examName} — {item.level.split("·")[0].trim()}
                  </h3>

                  <p className="text-base sm:text-lg font-medium text-[#0F4C3A]">
                    {item.valueOutcome}
                  </p>

                  <p className="text-sm sm:text-base text-[#57554F] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3.5 shrink-0">
                  <Link
                    href={item.productHref || "/gcse-maths"}
                    className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0F4C3A] px-7 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
                  >
                    <span>Explore Product Page</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href={item.diagnosticHref || "/exam/diag-edexcel-foundation"}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#141413] bg-white px-7 py-4 text-sm font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-all"
                  >
                    <span>Start Free Diagnostic</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {/* Upcoming / Planned Exams Matching the Selected Filters */}
          {upcomingExams.length > 0 && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-2xl font-medium text-[#141413]">
                  Upcoming Examination Systems ({upcomingExams.length})
                </h3>
                <span className="text-xs text-[#6E6B64]">
                  Request early access on any upcoming qualification to be
                  notified at launch.
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {upcomingExams.map((item) => {
                  const isWaitlisted = waitlistConfirmedIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className="rounded-3xl border border-[#E8E4DB] bg-[#FAF9F5]/70 p-7 flex flex-col justify-between space-y-6"
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full border border-[#E8E4DB] bg-white px-3 py-1 text-[11px] font-semibold text-[#0F4C3A]">
                            {item.countryLabel} · {item.category}
                          </span>
                          <span className="rounded-full border border-[#E8E4DB] bg-white px-3 py-1 text-[11px] font-medium text-[#57554F]">
                            {item.availabilityStatus}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-serif text-xl font-medium text-[#141413]">
                            {item.examName}
                          </h4>
                          <div className="text-xs font-medium text-[#6E6B64] mt-1">
                            {item.subject} · {item.level}
                          </div>
                        </div>

                        <p className="text-sm font-medium text-[#0F4C3A] leading-snug">
                          {item.valueOutcome}
                        </p>

                        <p className="text-sm text-[#57554F] leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#E8E4DB] flex items-center justify-between gap-3">
                        {isWaitlisted ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C3A]">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Early Access Requested</span>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setWaitlistExam(item)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#D5CFC2] bg-white px-4 py-2 text-xs font-semibold text-[#141413] hover:border-[#0F4C3A] hover:text-[#0F4C3A] transition-colors"
                          >
                            <Bell className="h-3.5 w-3.5" />
                            <span>Notify Me at Launch</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Section 3: One Platform · Three Interconnected Engines */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-[#E8E4DB] bg-white p-3 shadow-sm">
              <img
                src="/images/calm-study.jpg"
                alt="Minimalist oak and marble study desk with geometric notebook"
                className="w-full h-[360px] sm:h-[400px] object-cover rounded-[1.5rem]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0F4C3A]">
              One Platform · Three Interconnected Engines
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413] leading-tight">
              Built for students, transparent for parents, governed by
              specialists.
            </h2>
            <p className="text-base text-[#57554F] leading-relaxed">
              Every product across every country in our catalogue shares a
              unified core architecture: decoupled curriculum specifications,
              deterministic step-by-step grading, and live readiness analytics.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="rounded-2xl border border-[#E8E4DB] bg-white p-5">
                <Compass className="h-5 w-5 text-[#0F4C3A] mb-2" />
                <div className="font-serif text-base font-medium text-[#141413]">
                  1. Content Engine
                </div>
                <p className="text-xs text-[#6E6B64] mt-1 leading-relaxed">
                  Specification-aligned syllabus guides, diagrams & verified
                  question banks.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E8E4DB] bg-white p-5">
                <Layers className="h-5 w-5 text-[#0F4C3A] mb-2" />
                <div className="font-serif text-base font-medium text-[#141413]">
                  2. Assessment Engine
                </div>
                <p className="text-xs text-[#6E6B64] mt-1 leading-relaxed">
                  Step-by-step symbolic M1 + A1 method marking & realistic timed
                  mock papers.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E8E4DB] bg-white p-5">
                <ShieldCheck className="h-5 w-5 text-[#0F4C3A] mb-2" />
                <div className="font-serif text-base font-medium text-[#141413]">
                  3. Intelligence Engine
                </div>
                <p className="text-xs text-[#6E6B64] mt-1 leading-relaxed">
                  Personalised weakness detection, target-score tracking &
                  guardian reports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Early Access / Waitlist Modal for Upcoming Exams */}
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
                Leave your email below and we will notify you as soon as{" "}
                <strong>
                  {waitlistExam.examName} ({waitlistExam.level})
                </strong>{" "}
                opens for early-adopter access.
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
