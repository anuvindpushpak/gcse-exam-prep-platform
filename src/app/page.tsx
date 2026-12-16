"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Compass,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import {
  GLOBAL_EXAM_CATALOGUE,
  REGION_METADATA,
  RegionId,
} from "@/content/catalogue";

const COUNTRY_Y_POSITIONS: Record<RegionId, number> = {
  UK: 14,
  INDIA: 33,
  USA: 52,
  GLOBAL: 71,
};
const HORIZON_Y = 89;

const FUTURE_HORIZONS = [
  {
    id: "horizon-med-law",
    title: "Medical & Law Admissions",
    subtitle: "UCAT · LNAT · MCAT",
  },
  {
    id: "horizon-prof",
    title: "Finance & Professional",
    subtitle: "CFA · ACCA · Actuarial",
  },
  {
    id: "horizon-ai-essay",
    title: "Adaptive Essay & Oral Engine",
    subtitle: "Next-Gen Rubric Intelligence",
  },
];

function distributeY(count: number, min = 22, max = 78): number[] {
  if (count <= 1) return [50];
  if (count === 2) return [34, 66];
  const step = (max - min) / (count - 1);
  return Array.from({ length: count }, (_, i) => Math.round(min + i * step));
}

function bezierPath(x1: number, y1: number, x2: number, y2: number): string {
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

export default function HomePage() {
  const heroContainerRef = useRef<HTMLDivElement | null>(null);
  const featuredSectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [featuredVisible, setFeaturedVisible] = useState(false);
  const [activeFlagshipTab, setActiveFlagshipTab] = useState<
    "DIAGNOSE" | "PRACTISE" | "MOCKS"
  >("DIAGNOSE");

  // Interactive Mind Map State (either a RegionId or "HORIZON" for future evolution)
  const [selectedRegion, setSelectedRegion] = useState<RegionId>("UK");
  const [horizonSelected, setHorizonSelected] = useState(false);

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

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const el = heroContainerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollableDistance = Math.max(
        el.offsetHeight - window.innerHeight,
        1
      );
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
      setProgress(scrolled / scrollableDistance);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Scroll-reveal observer for Section 3 (Featured Products)
  useEffect(() => {
    const el = featuredSectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFeaturedVisible(true);
        }
      },
      { threshold: 0.16 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll-driven cinematic motion for the full-width hero image & text overlay
  const imageScale = 1.0 + progress * 0.14;
  const imageTranslateY = (0.5 - progress) * 28;
  const contentTranslateY = -progress * 16;
  const scrollHintOpacity = Math.max(0, 1 - progress * 3.5);

  // Mind Map Coordinates (in SVG 0..1000 x 0..500 space, matching % CSS positions)
  const rootPos = { x: 10, y: 50 };
  const countryX = 34;
  const categoryX = 61;
  const examX = 86;

  const categoryYList = distributeY(regionCategories.length, 20, 72);
  const activeCountryY = horizonSelected
    ? HORIZON_Y
    : COUNTRY_Y_POSITIONS[selectedRegion];
  const activeCatIndex = Math.max(0, regionCategories.indexOf(selectedCategory));
  const activeCatY = categoryYList[activeCatIndex] ?? 50;
  const examYList = distributeY(categoryExams.length, 18, 76);
  const horizonYList = distributeY(FUTURE_HORIZONS.length, 30, 82);

  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      {/* Section 1A: Mobile & Tablet Conversion-First Hero (< lg) */}
      <section className="lg:hidden bg-[#FAF9F5] px-4 pt-4 pb-10 sm:px-6 sm:pt-6 sm:pb-12">
        <div className="mx-auto max-w-2xl space-y-6">
          {/* Unobstructed Student Success Hero Visual */}
          <div className="relative overflow-hidden rounded-3xl border border-[#E8E4DB] bg-white p-1.5 shadow-md">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.25rem]">
              <img
                src="/images/hero-students-success.jpg"
                alt="Smiling, confident students celebrating mock exam readiness on Examora"
                className="h-full w-full object-cover object-[65%_25%]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(20,20,19,0) 60%, rgba(20,20,19,0.28) 100%)",
                }}
              />
              <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-[#0F4C3A] shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0F4C3A]" />
                <span>500+ Questions · M1/A1 Marking</span>
              </div>
            </div>
          </div>

          {/* Crisp, High-Contrast Copy & CTAs on Cream Canvas */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DDE7E2] bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#0F4C3A] shadow-xs">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F4C3A]" />
              <span>
                Unlock Your Potential · GCSE · A-Level · 11+ · SAT · JEE &amp;
                UPSC
              </span>
            </div>

            <h1 className="font-serif text-[2.1rem] sm:text-4xl font-medium tracking-tight text-[#141413] leading-[1.08]">
              Turn revision stress into{" "}
              <span className="italic font-normal text-[#0F4C3A]">
                top exam grades.
              </span>
            </h1>

            <p className="text-[15px] sm:text-base text-[#3D3B37] leading-relaxed">
              500+ exam questions, timed mocks with instant{" "}
              <strong className="font-semibold text-[#141413]">
                M1/A1 marking
              </strong>
              , and a live Parent Readiness Dashboard.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link
                href="/exam"
                className="inline-flex w-full sm:flex-1 items-center justify-center gap-2.5 rounded-full bg-[#0F4C3A] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#0B382B] transition-all"
              >
                <span>Start Free Diagnostic</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/products"
                className="inline-flex w-full sm:flex-1 items-center justify-center gap-2 rounded-full border border-[#D8D3C8] bg-white px-6 py-3.5 text-sm font-semibold text-[#141413] hover:border-[#0F4C3A] transition-all"
              >
                <span>Explore Packages</span>
              </Link>
            </div>
          </div>

          {/* Clean Value Summary Card */}
          <div className="rounded-2xl border border-[#E8E4DB] bg-white p-4 shadow-xs space-y-3.5">
            <div className="grid grid-cols-3 gap-2 text-center divide-x divide-[#EFECE4]">
              <div className="px-1">
                <div className="font-serif text-sm sm:text-base font-semibold text-[#141413]">
                  Free Check
                </div>
                <div className="text-[10px] sm:text-xs text-[#57554F] mt-0.5">
                  Predicted grade
                </div>
              </div>
              <div className="px-1">
                <div className="font-serif text-sm sm:text-base font-semibold text-[#141413]">
                  500+ Qs
                </div>
                <div className="text-[10px] sm:text-xs text-[#57554F] mt-0.5">
                  M1/A1 marking
                </div>
              </div>
              <div className="px-1">
                <div className="font-serif text-sm sm:text-base font-semibold text-[#0F4C3A]">
                  From £7.99
                </div>
                <div className="text-[10px] sm:text-xs text-[#57554F] mt-0.5">
                  Weekly sprints
                </div>
              </div>
            </div>

            <Link
              href="/gcse-maths"
              className="flex w-full items-center justify-between rounded-xl bg-[#141413] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0F4C3A] transition-colors"
            >
              <span>Flagship · GCSE Maths Foundation</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 1B: Desktop Full-Width Scroll-Animated Hero (lg+) */}
      <section
        ref={heroContainerRef}
        className="hidden lg:block relative w-full min-h-[135vh]"
      >
        <div className="sticky top-[72px] h-[calc(100vh-72px)] min-h-[620px] w-full overflow-hidden">
          <img
            src="/images/hero-students-success.jpg"
            alt="Smiling, confident students celebrating mock exam readiness on Examora"
            className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
            style={{
              transform: `translate3d(0, ${imageTranslateY}px, 0) scale(${imageScale})`,
              transition: "transform 80ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(250,249,245,0.96) 0%, rgba(250,249,245,0.88) 42%, rgba(250,249,245,0.18) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(250,249,245,0.18) 0%, rgba(250,249,245,0.04) 60%, rgba(250,249,245,0.68) 100%)",
            }}
          />

          <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-between px-6 py-14">
            <div
              className="my-auto max-w-xl space-y-6 will-change-transform"
              style={{
                transform: `translate3d(0, ${contentTranslateY}px, 0)`,
                transition: "transform 80ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DDE7E2] bg-white/95 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-[#0F4C3A] shadow-sm">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#0F4C3A]" />
                <span>
                  Unlock Your Potential · GCSE · A-Level · 11+ · SAT · JEE &amp;
                  UPSC
                </span>
              </div>

              <h1 className="font-serif text-[3.75rem] font-medium tracking-tight text-[#141413] leading-[1.06]">
                Turn revision stress into{" "}
                <span className="italic font-normal text-[#0F4C3A]">
                  top exam grades.
                </span>
              </h1>

              <p className="text-lg text-[#3D3B37] leading-relaxed max-w-lg">
                500+ exam questions, timed mocks with instant{" "}
                <strong className="font-semibold text-[#141413]">
                  M1/A1 marking
                </strong>
                , and a live Parent Readiness Dashboard.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/exam"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0F4C3A] px-7 py-4 text-sm font-semibold text-white shadow-md hover:bg-[#0B382B] transition-all"
                >
                  <span>Start Free Diagnostic</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#141413]/25 bg-white/90 backdrop-blur-sm px-6 py-4 text-sm font-semibold text-[#141413] hover:border-[#0F4C3A] hover:bg-white transition-all"
                >
                  <span>Explore Packages</span>
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-between gap-5 rounded-2xl border border-white/70 bg-white/85 backdrop-blur-md px-6 py-4 shadow-sm">
              <div className="grid grid-cols-3 gap-10">
                <div>
                  <div className="font-serif text-lg font-medium text-[#141413]">
                    Free Diagnostic
                  </div>
                  <div className="text-[11px] text-[#57554F]">
                    Instant predicted grade
                  </div>
                </div>
                <div>
                  <div className="font-serif text-lg font-medium text-[#141413]">
                    500+ Questions
                  </div>
                  <div className="text-[11px] text-[#57554F]">
                    Timed mocks + M1/A1 marking
                  </div>
                </div>
                <div>
                  <div className="font-serif text-lg font-medium text-[#141413]">
                    From £7.99/mo
                  </div>
                  <div className="text-[11px] text-[#57554F]">
                    Less than 1 hr of tutoring
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-4">
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57554F] transition-opacity duration-200"
                  style={{ opacity: scrollHintOpacity }}
                >
                  <span>Scroll</span>
                  <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#0F4C3A]" />
                </div>

                <Link
                  href="/gcse-maths"
                  className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F4C3A] transition-colors"
                >
                  <span>Flagship · GCSE Maths</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Free-Flowing Interactive Curved Mind Map */}
      <section className="border-t border-[#E8E4DB] bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E8E4DB] bg-[#FAF9F5] px-4 py-1.5 text-xs font-medium text-[#3D3B37] shadow-sm">
              <GitBranch className="h-3.5 w-3.5 text-[#0F4C3A]" />
              <span>Interactive Curriculum Mind Map</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
              Explore exams across the world.
            </h2>
            <p className="text-sm sm:text-base text-[#57554F] leading-relaxed">
              Click any country or exam category to trace its preparation
              pathways. Select any qualification to view full details on the
              product page.
            </p>
          </div>

          {/* Desktop Interactive Curved SVG Mind Map Canvas */}
          <div className="hidden lg:block relative w-full h-[540px] rounded-[2.25rem] border border-[#E8E4DB] bg-[#FAF9F5] shadow-sm overflow-hidden">
            {/* Subtle Architectural Dot Grid Background */}
            <div
              className="absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  "radial-gradient(#D5CFC2 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* Curved Bezier Connector Layer */}
            <svg
              viewBox="0 0 1000 500"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full pointer-events-none"
            >
              {/* Root -> All 4 Countries */}
              {REGION_METADATA.map((reg) => {
                const cy = COUNTRY_Y_POSITIONS[reg.id] * 5;
                const isActive = !horizonSelected && selectedRegion === reg.id;
                return (
                  <path
                    key={`curve-root-${reg.id}`}
                    d={bezierPath(rootPos.x * 10, rootPos.y * 5, countryX * 10, cy)}
                    fill="none"
                    stroke={isActive ? "#0F4C3A" : "#DCD6C8"}
                    strokeWidth={isActive ? 2.5 : 1.5}
                    className="transition-all duration-500"
                  />
                );
              })}

              {/* Root -> Future Evolution Dotted Curve */}
              <path
                d={bezierPath(
                  rootPos.x * 10,
                  rootPos.y * 5,
                  countryX * 10,
                  HORIZON_Y * 5
                )}
                fill="none"
                stroke={horizonSelected ? "#0F4C3A" : "#969289"}
                strokeWidth={horizonSelected ? 2.5 : 1.8}
                strokeDasharray="4 6"
                className="transition-all duration-500"
              />

              {/* Active Country -> Its Categories OR Horizon -> Future Frontiers */}
              {!horizonSelected ? (
                <>
                  {regionCategories.map((cat, idx) => {
                    const catY = (categoryYList[idx] ?? 50) * 5;
                    const isActive = selectedCategory === cat;
                    return (
                      <path
                        key={`curve-cat-${cat}`}
                        d={bezierPath(
                          countryX * 10,
                          activeCountryY * 5,
                          categoryX * 10,
                          catY
                        )}
                        fill="none"
                        stroke={isActive ? "#0F4C3A" : "#D5CFC2"}
                        strokeWidth={isActive ? 2.5 : 1.5}
                        strokeDasharray={isActive ? "none" : "5 5"}
                        className="transition-all duration-500"
                      />
                    );
                  })}

                  {/* Active Category -> Matching Exams */}
                  {categoryExams.map((exam, idx) => {
                    const exY = (examYList[idx] ?? 50) * 5;
                    return (
                      <path
                        key={`curve-exam-${exam.id}`}
                        d={bezierPath(
                          categoryX * 10,
                          activeCatY * 5,
                          examX * 10,
                          exY
                        )}
                        fill="none"
                        stroke="#0F4C3A"
                        strokeOpacity={0.55}
                        strokeWidth={2}
                        className="transition-all duration-500"
                      />
                    );
                  })}
                </>
              ) : (
                <>
                  {FUTURE_HORIZONS.map((hz, idx) => {
                    const hzY = (horizonYList[idx] ?? 50) * 5;
                    return (
                      <path
                        key={`curve-hz-${hz.id}`}
                        d={bezierPath(
                          countryX * 10,
                          HORIZON_Y * 5,
                          categoryX * 10,
                          hzY
                        )}
                        fill="none"
                        stroke="#0F4C3A"
                        strokeOpacity={0.65}
                        strokeWidth={2}
                        strokeDasharray="4 6"
                        className="transition-all duration-500"
                      />
                    );
                  })}
                  <path
                    d={bezierPath(
                      categoryX * 10,
                      (horizonYList[1] ?? 56) * 5,
                      examX * 10,
                      56 * 5
                    )}
                    fill="none"
                    stroke="#0F4C3A"
                    strokeOpacity={0.45}
                    strokeWidth={1.8}
                    strokeDasharray="4 6"
                  />
                </>
              )}
            </svg>

            {/* Node 0: Root Pill */}
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
              style={{ left: `${rootPos.x}%`, top: `${rootPos.y}%` }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#0F4C3A] bg-white px-5 py-3 shadow-md">
                <Sparkles className="h-4 w-4 text-[#0F4C3A]" />
                <span className="font-serif text-base font-semibold text-[#141413]">
                  Examora
                </span>
              </div>
            </div>

            {/* Node Tier 1: Lean Country Pills */}
            {REGION_METADATA.map((reg) => {
              const isSelected = !horizonSelected && selectedRegion === reg.id;
              const topPct = COUNTRY_Y_POSITIONS[reg.id];
              return (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => {
                    setHorizonSelected(false);
                    setSelectedRegion(reg.id);
                  }}
                  style={{ left: `${countryX}%`, top: `${topPct}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    isSelected
                      ? "bg-[#0F4C3A] text-white shadow-md scale-105"
                      : "border border-[#E8E4DB] bg-white text-[#3D3B37] hover:border-[#0F4C3A] hover:text-[#0F4C3A] shadow-sm"
                  }`}
                >
                  {reg.label}
                </button>
              );
            })}

            {/* Node Tier 1b: Dotted Future Evolution Pill */}
            <button
              type="button"
              onClick={() => setHorizonSelected(true)}
              style={{ left: `${countryX}%`, top: `${HORIZON_Y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center gap-2 rounded-full border border-dashed px-5 py-2.5 text-xs font-semibold whitespace-nowrap transition-all duration-300 ${
                horizonSelected
                  ? "border-[#0F4C3A] bg-[#0F4C3A] text-white shadow-md scale-105"
                  : "border-[#969289] bg-white/80 text-[#57554F] hover:border-[#0F4C3A] hover:text-[#0F4C3A]"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-current animate-pulse" />
              <span>Future Horizons</span>
            </button>

            {/* Tier 2 & 3 Nodes (Country Categories -> Exams OR Future Evolution Frontiers) */}
            {!horizonSelected ? (
              <>
                {regionCategories.map((cat, idx) => {
                  const isSelected = selectedCategory === cat;
                  const topPct = categoryYList[idx] ?? 50;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      style={{ left: `${categoryX}%`, top: `${topPct}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 rounded-full px-5 py-2.5 text-xs font-semibold whitespace-nowrap transition-all duration-300 ${
                        isSelected
                          ? "bg-[#141413] text-white shadow-md scale-105"
                          : "border border-[#E8E4DB] bg-white text-[#57554F] hover:border-[#141413] hover:text-[#141413] shadow-sm"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}

                {categoryExams.map((exam, idx) => {
                  const topPct = examYList[idx] ?? 50;
                  return (
                    <Link
                      key={exam.id}
                      href={exam.productHref || `/products?region=${exam.region}`}
                      style={{ left: `${examX}%`, top: `${topPct}%` }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center gap-2.5 rounded-2xl border border-[#E8E4DB] bg-white px-4 py-2.5 shadow-sm hover:border-[#0F4C3A] hover:shadow-md hover:scale-105 transition-all duration-300"
                    >
                      <div className="text-left">
                        <div className="font-serif text-sm font-medium text-[#141413] group-hover:text-[#0F4C3A] whitespace-nowrap">
                          {exam.examName}
                        </div>
                        <div className="text-[10px] text-[#6E6B64] whitespace-nowrap">
                          {exam.level}
                        </div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-[#0F4C3A] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
                    </Link>
                  );
                })}
              </>
            ) : (
              <>
                {FUTURE_HORIZONS.map((hz, idx) => {
                  const topPct = horizonYList[idx] ?? 50;
                  return (
                    <div
                      key={hz.id}
                      style={{ left: `${categoryX}%`, top: `${topPct}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-10 rounded-2xl border border-dashed border-[#0F4C3A]/50 bg-white/90 px-4 py-2.5 shadow-sm text-left"
                    >
                      <div className="font-serif text-sm font-medium text-[#141413] whitespace-nowrap">
                        {hz.title}
                      </div>
                      <div className="text-[10px] text-[#0F4C3A] font-medium whitespace-nowrap">
                        {hz.subtitle}
                      </div>
                    </div>
                  );
                })}

                <Link
                  href="/contact"
                  style={{ left: `${examX}%`, top: "56%" }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center gap-2 rounded-full border border-dashed border-[#0F4C3A] bg-[#E6F0EC] px-5 py-3 text-xs font-semibold text-[#0F4C3A] hover:bg-[#0F4C3A] hover:text-white transition-all shadow-sm whitespace-nowrap"
                >
                  <span>Suggest an Exam</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile / Tablet Clean Interactive Pill Flow */}
          <div className="lg:hidden rounded-3xl border border-[#E8E4DB] bg-[#FAF9F5] p-6 space-y-6">
            <div className="flex flex-wrap gap-2">
              {REGION_METADATA.map((reg) => (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => setSelectedRegion(reg.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    selectedRegion === reg.id
                      ? "bg-[#0F4C3A] text-white"
                      : "border border-[#E8E4DB] bg-white text-[#3D3B37]"
                  }`}
                >
                  {reg.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 border-t border-[#E8E4DB] pt-4">
              {regionCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? "bg-[#141413] text-white"
                      : "border border-[#E8E4DB] bg-white text-[#57554F]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-2.5 border-t border-[#E8E4DB] pt-4">
              {categoryExams.map((exam) => (
                <Link
                  key={exam.id}
                  href={exam.productHref || `/products?region=${exam.region}`}
                  className="flex items-center justify-between rounded-2xl border border-[#E8E4DB] bg-white px-4 py-3 text-xs hover:border-[#0F4C3A]"
                >
                  <div>
                    <div className="font-serif text-sm font-medium text-[#141413]">
                      {exam.examName}
                    </div>
                    <div className="text-[11px] text-[#6E6B64]">
                      {exam.level}
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-[#0F4C3A]" />
                </Link>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#141413] bg-white px-7 py-3.5 text-xs font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-all"
            >
              <span>Explore Full Product Details</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: Featured Products with Luxury Micro-Animations */}
      <section
        ref={featuredSectionRef}
        className="border-t border-[#E8E4DB] bg-[#FAF9F5] py-20 sm:py-28 overflow-hidden"
      >
        <div className="mx-auto max-w-6xl px-6 space-y-12">
          {/* Header Reveal */}
          <div
            className={`flex flex-col sm:flex-row sm:items-end justify-between gap-6 transition-all duration-700 ease-out ${
              featuredVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E8E4DB] bg-white px-4 py-1.5 text-xs font-medium text-[#3D3B37] shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0F4C3A] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0F4C3A]" />
                </span>
                <span>Featured Products</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
                Crafted for measurable grade confidence.
              </h2>
            </div>

            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-xs font-semibold text-[#0F4C3A] hover:underline"
            >
              <span>Browse complete catalogue</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Flagship Interactive Card */}
          <div
            className={`group relative rounded-[2.25rem] border border-[#0F4C3A]/30 bg-white p-8 sm:p-12 shadow-sm hover:shadow-[0_24px_60px_-20px_rgba(15,76,58,0.18)] hover:border-[#0F4C3A] hover:-translate-y-1 transition-all duration-500 ease-out ${
              featuredVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Info */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-3.5 py-1 text-xs font-semibold text-white">
                    <Sparkles className="h-3 w-3" />
                    <span>Flagship System</span>
                  </span>
                  <span className="rounded-full border border-[#E8E4DB] bg-[#FAF9F5] px-3 py-1 text-xs font-medium text-[#3D3B37]">
                    United Kingdom · GCSE · Foundation Tier
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
                  GCSE Mathematics — Grade 4 Pack
                </h3>

                <p className="text-base text-[#0F4C3A] font-medium">
                  Secure a confident Grade 4 pass across Pearson Edexcel, AQA &
                  OCR.
                </p>

                {/* Interactive Micro-Tab Preview */}
                <div className="space-y-3 pt-1">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: "DIAGNOSE", label: "1. Diagnose", icon: Target },
                      { id: "PRACTISE", label: "2. M1 + A1 Practice", icon: Layers },
                      { id: "MOCKS", label: "3. Timed Mocks", icon: CheckCircle2 },
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const active = activeFlagshipTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onMouseEnter={() =>
                            setActiveFlagshipTab(
                              tab.id as "DIAGNOSE" | "PRACTISE" | "MOCKS"
                            )
                          }
                          onClick={() =>
                            setActiveFlagshipTab(
                              tab.id as "DIAGNOSE" | "PRACTISE" | "MOCKS"
                            )
                          }
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
                            active
                              ? "bg-[#141413] text-white scale-105 shadow-sm"
                              : "bg-[#FAF9F5] border border-[#E8E4DB] text-[#57554F] hover:border-[#141413]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="rounded-2xl border border-[#E8E4DB] bg-[#FAF9F5] p-4 transition-all duration-300">
                    <p className="text-xs sm:text-sm text-[#3D3B37] leading-relaxed">
                      {activeFlagshipTab === "DIAGNOSE" &&
                        "12-question baseline diagnostic pinpoints weak syllabus domains and measures distance in marks to Grade 4."}
                      {activeFlagshipTab === "PRACTISE" &&
                        "6 structured syllabus modules with infinite fresh number variations and partial M1 method-mark credit."}
                      {activeFlagshipTab === "MOCKS" &&
                        "3 full timed mock papers (Paper 1F Non-Calculator, Paper 2F & 3F Calculator) with Mistake Journal retry."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Interactive Readiness Card + CTAs */}
              <div className="lg:col-span-5 rounded-3xl border border-[#E8E4DB] bg-[#FAF9F5] p-6 sm:p-7 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-wider text-[#0F4C3A]">
                      Readiness Benchmark
                    </span>
                    <span className="font-mono font-semibold text-[#141413]">
                      {activeFlagshipTab === "DIAGNOSE"
                        ? "48% Baseline"
                        : activeFlagshipTab === "PRACTISE"
                        ? "59% Building"
                        : "68% Grade 4 Secure"}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#E8E4DB] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0F4C3A] transition-all duration-500 ease-out"
                      style={{
                        width:
                          activeFlagshipTab === "DIAGNOSE"
                            ? "48%"
                            : activeFlagshipTab === "PRACTISE"
                            ? "59%"
                            : "68%",
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Link
                    href="/gcse-maths"
                    className="group/btn w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0F4C3A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
                  >
                    <span>Explore GCSE Maths</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </Link>

                  <Link
                    href="/exam/diag-edexcel-foundation"
                    className="w-full inline-flex items-center justify-center rounded-full border border-[#141413] bg-white px-6 py-3 text-xs font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-all"
                  >
                    Start Free Diagnostic
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Staggered Featured Spotlight Cards (UK, India, USA & Global) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                id: "uk-gcse-english-lang",
                href: "/gcse-english",
                tag: "United Kingdom · GCSE",
                title: "GCSE English Language",
                subtitle: "AO1–AO6 Reading & Writing",
                summary:
                  "Structured comprehension and transactional writing pathways calibrated to Grades 4–9.",
                delay: "delay-100",
              },
              {
                id: "in-upsc-cse",
                href: "/upsc-cse",
                tag: "India · Civil Services",
                title: "UPSC Civil Services (CSE)",
                subtitle: "Prelims GS + CSAT",
                summary:
                  "Pinpoint syllabus gaps across Polity, Economy, History, Geography & CSAT aptitude.",
                delay: "delay-200",
              },
              {
                id: "us-gmat-focus",
                href: "/gmat-usa",
                tag: "United States · Graduate",
                title: "GMAT USA (Focus Edition)",
                subtitle: "Quant, Verbal & Data Insights",
                summary:
                  "Targeted error-reduction analytics and 500+ non-repeating drills for top US MBA programmes.",
                delay: "delay-300",
              },
              {
                id: "gl-igcse-0580",
                href: "/igcse-maths",
                tag: "Global Admissions · IGCSE",
                title: "Cambridge IGCSE Maths (0580)",
                subtitle: "Core & Extended (Grades A*–C)",
                summary:
                  "Step-marked Paper 2 & Paper 4 drills across Number, Algebra, Circle Theorems & Vectors.",
                delay: "delay-300",
              },
            ].map((card) => (
              <Link
                key={card.id}
                href={card.href}
                className={`group rounded-3xl border border-[#E8E4DB] bg-white p-7 flex flex-col justify-between space-y-6 hover:border-[#0F4C3A] hover:-translate-y-1.5 hover:shadow-lg transition-all duration-500 ease-out ${
                  card.delay
                } ${
                  featuredVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0F4C3A]">
                      {card.tag}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#D5CFC2] group-hover:bg-[#0F4C3A] group-hover:scale-125 transition-all duration-300" />
                  </div>

                  <div>
                    <h4 className="font-serif text-xl font-medium text-[#141413] group-hover:text-[#0F4C3A] transition-colors">
                      {card.title}
                    </h4>
                    <div className="text-xs font-medium text-[#6E6B64] mt-0.5">
                      {card.subtitle}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#57554F] leading-relaxed">
                    {card.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E8E4DB] flex items-center justify-between text-xs font-semibold text-[#141413]">
                  <span className="group-hover:text-[#0F4C3A] transition-colors">
                    View Programme
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#0F4C3A] transition-transform duration-300 group-hover:translate-x-1.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: One Platform · Three Interconnected Engines */}
      <section className="border-t border-[#E8E4DB] bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-[#E8E4DB] bg-[#FAF9F5] p-3 shadow-sm">
                <img
                  src="/images/calm-study.jpg"
                  alt="Minimalist oak and marble study desk with geometric notebook"
                  className="w-full h-[360px] sm:h-[420px] object-cover rounded-[1.5rem] hover:scale-[1.02] transition-transform duration-500 ease-out"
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
                <div className="rounded-2xl border border-[#E8E4DB] bg-[#FAF9F5] p-5 hover:border-[#0F4C3A] hover:-translate-y-1 transition-all duration-300">
                  <Compass className="h-5 w-5 text-[#0F4C3A] mb-2" />
                  <div className="font-serif text-base font-medium text-[#141413]">
                    1. Content Engine
                  </div>
                  <p className="text-xs text-[#6E6B64] mt-1 leading-relaxed">
                    Specification-aligned syllabus guides, diagrams & verified
                    question banks.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E8E4DB] bg-[#FAF9F5] p-5 hover:border-[#0F4C3A] hover:-translate-y-1 transition-all duration-300">
                  <Layers className="h-5 w-5 text-[#0F4C3A] mb-2" />
                  <div className="font-serif text-base font-medium text-[#141413]">
                    2. Assessment Engine
                  </div>
                  <p className="text-xs text-[#6E6B64] mt-1 leading-relaxed">
                    Step-by-step symbolic M1 + A1 method marking & realistic
                    timed mock papers.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E8E4DB] bg-[#FAF9F5] p-5 hover:border-[#0F4C3A] hover:-translate-y-1 transition-all duration-300">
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
        </div>
      </section>
    </div>
  );
}
