"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Globe2,
  Layers,
  ShieldCheck,
} from "lucide-react";
import {
  GLOBAL_EXAM_CATALOGUE,
  REGION_METADATA,
} from "@/content/catalogue";

export default function HomePage() {
  // Smooth scroll-driven motion for the Hero Image card
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const clamped = Math.min(window.scrollY, 500);
        setScrollOffset(clamped);
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const imageTranslateY = scrollOffset * 0.06;
  const imageScale = 1 + scrollOffset * 0.00018;
  const cardLiftY = -scrollOffset * 0.03;

  const availableFeatured = GLOBAL_EXAM_CATALOGUE.find((e) => e.isAvailable)!;
  const upcomingFeatured = [
    GLOBAL_EXAM_CATALOGUE.find((e) => e.id === "uk-gcse-english-lang")!,
    GLOBAL_EXAM_CATALOGUE.find((e) => e.id === "in-upsc-cse")!,
    GLOBAL_EXAM_CATALOGUE.find((e) => e.id === "us-gmat-focus")!,
  ].filter(Boolean);

  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      {/* Section 1: Hero Section with Scroll-Driven Image Animation */}
      <section className="mx-auto max-w-6xl px-6 pt-12 pb-20 sm:pt-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-white px-4 py-1.5 text-xs font-medium text-[#3D3B37] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
              <span>Examora · Examination Excellence</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight text-[#141413] leading-[1.1]">
              Structured preparation for{" "}
              <span className="italic font-normal text-[#0F4C3A]">
                confident examination grades.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#57554F] leading-relaxed max-w-2xl">
              Examora turns revision from unstructured guesswork into a
              measurable academic system trusted by parents, teachers, and
              students. Diagnose exact syllabus gaps, earn method credit on
              every step, and walk into the exam hall knowing your target grade
              is secure.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0F4C3A] px-7 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
              >
                <span>Explore Product Catalogue</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/exam"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D5CFC2] bg-white px-6 py-4 text-sm font-medium text-[#3D3B37] hover:border-[#141413] hover:text-[#141413] transition-all"
              >
                <span>Enter Exam Room</span>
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

          {/* Right Editorial Photography with Smooth Scroll Parallax & Scale */}
          <div className="lg:col-span-5">
            <div
              className="overflow-hidden rounded-[2rem] border border-[#E8E4DB] bg-white p-3 shadow-sm transition-transform duration-150 ease-out will-change-transform"
              style={{ transform: `translate3d(0, ${cardLiftY}px, 0)` }}
            >
              <div className="overflow-hidden rounded-[1.5rem]">
                <img
                  src="/images/hero-geometry.jpg"
                  alt="Architectural mathematical instruments on warm travertine stone"
                  className="w-full h-[360px] sm:h-[400px] object-cover transition-transform duration-150 ease-out will-change-transform"
                  style={{
                    transform: `translate3d(0, ${imageTranslateY}px, 0) scale(${imageScale})`,
                  }}
                />
              </div>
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
                      Flagship Product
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

      {/* Section 2: Our Vision & High-Level Catalogue Coverage */}
      <section className="border-t border-[#E8E4DB] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-[#FAF9F5] px-4 py-1.5 text-xs font-medium text-[#3D3B37] shadow-sm">
                <Globe2 className="h-3.5 w-3.5 text-[#0F4C3A]" />
                <span>Our Vision & Global Coverage</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
                One rigorous preparation standard, built for major exams
                worldwide.
              </h2>
              <p className="text-base text-[#57554F] leading-relaxed">
                Every high-stakes examination rewards the same three habits:
                accurate self-diagnosis, disciplined method execution, and timed
                recall. Examora organises preparation by country, exam category,
                subject, and tier so every learner finds the exact pathway they
                need.
              </p>
            </div>

            <Link
              href="/products"
              className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#141413] bg-white px-6 py-3 text-xs font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-all"
            >
              <span>Open Interactive Product Map</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {REGION_METADATA.map((reg) => {
              const liveCount = GLOBAL_EXAM_CATALOGUE.filter(
                (e) => e.region === reg.id && e.isAvailable
              ).length;
              const totalCount = GLOBAL_EXAM_CATALOGUE.filter(
                (e) => e.region === reg.id
              ).length;

              return (
                <Link
                  key={reg.id}
                  href={`/products?region=${reg.id}`}
                  className="group rounded-3xl border border-[#E8E4DB] bg-[#FAF9F5]/70 p-6 flex flex-col justify-between space-y-5 hover:border-[#0F4C3A] hover:bg-white hover:shadow-sm transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold uppercase tracking-wider text-[#0F4C3A]">
                        {reg.label}
                      </span>
                      <span className="rounded-full bg-white border border-[#E8E4DB] px-2.5 py-0.5 text-[10px] font-semibold text-[#57554F]">
                        {liveCount > 0 ? `${liveCount} Live` : `${totalCount} Planned`}
                      </span>
                    </div>
                    <p className="text-sm text-[#57554F] leading-relaxed">
                      {reg.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#E8E4DB]">
                    {reg.highlightCategories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full bg-white border border-[#E8E4DB] px-2.5 py-0.5 text-[10px] font-medium text-[#3D3B37]"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Featured Products */}
      <section className="border-y border-[#E8E4DB] bg-[#FAF9F5] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-white px-4 py-1.5 text-xs font-medium text-[#3D3B37] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
                <span>Featured Products</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
                Start with our live flagship system.
              </h2>
            </div>

            <Link
              href="/products"
              className="text-xs font-semibold text-[#0F4C3A] hover:underline inline-flex items-center gap-1"
            >
              <span>View all 14 global programmes</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Available Now Flagship Spotlight */}
          <div className="rounded-[2rem] border-2 border-[#0F4C3A] bg-white p-8 sm:p-12 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-3.5 py-1 text-xs font-semibold text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    <span>Available Now</span>
                  </span>
                  <span className="rounded-full border border-[#E8E4DB] bg-[#FAF9F5] px-3 py-1 text-xs font-medium text-[#3D3B37]">
                    {availableFeatured.countryLabel} ·{" "}
                    {availableFeatured.category} · {availableFeatured.level}
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
                  GCSE Mathematics — Foundation Tier
                </h3>

                <p className="text-base sm:text-lg font-medium text-[#0F4C3A]">
                  {availableFeatured.valueOutcome}
                </p>

                <p className="text-sm sm:text-base text-[#57554F] leading-relaxed">
                  {availableFeatured.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3.5 shrink-0">
                <Link
                  href="/gcse-maths"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0F4C3A] px-7 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
                >
                  <span>Explore Product Page</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/exam/diag-edexcel-foundation"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#141413] bg-white px-7 py-4 text-sm font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-all"
                >
                  <span>Start Free Diagnostic</span>
                </Link>
              </div>
            </div>
          </div>

          {/* 3 Featured Upcoming Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingFeatured.map((item) => (
              <Link
                key={item.id}
                href={`/products?region=${item.region}`}
                className="group rounded-3xl border border-[#E8E4DB] bg-white p-7 flex flex-col justify-between space-y-5 hover:border-[#0F4C3A] transition-all"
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
                  <h4 className="font-serif text-xl font-medium text-[#141413] group-hover:text-[#0F4C3A] transition-colors">
                    {item.examName}
                  </h4>
                  <p className="text-xs text-[#57554F] leading-relaxed">
                    {item.valueOutcome}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#E8E4DB] flex items-center justify-between text-xs font-semibold text-[#141413]">
                  <span>{item.level}</span>
                  <span className="text-[#0F4C3A]">Preview →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: One Platform · Three Interconnected Engines */}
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
    </div>
  );
}
