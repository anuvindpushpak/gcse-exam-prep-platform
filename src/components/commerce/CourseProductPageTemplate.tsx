"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Lock,
  Sparkles,
} from "lucide-react";
import { usePlatform } from "@/components/providers/PlatformProvider";
import { CategoryEnrolmentSection } from "@/components/commerce/CategoryEnrolmentSection";
import {
  FaqItem,
  ParentStudentFaqSection,
} from "@/components/commerce/ParentStudentFaqSection";
import { TopicDefinition } from "@/types/platform";

export interface CourseProductPageConfig {
  breadcrumbTag: string;
  heroBadge: string;
  titleMain: string;
  titleAccent: string;
  heroDescription: string;
  diagnosticHref: string;
  freeSampleTopicId: string;
  freeSampleLabel: string;
  packProductId: string;
  weeklyProductId: string;
  packCardTitle: string;
  packPriceLabel: string;
  packBulletPoints: string[];
  weeklyCardTitle: string;
  weeklyCardDescription: string;
  weeklyPriceLabel?: string;
  modulesBadge: string;
  modulesHeading: string;
  enrolmentBadge: string;
  enrolmentHeading: string;
  topics: TopicDefinition[];
  hasPackEntitlement: (e: ReturnType<typeof usePlatform>["entitlements"]) => boolean;
  hasWeeklyEntitlement: (
    e: ReturnType<typeof usePlatform>["entitlements"]
  ) => boolean;
  faqs: FaqItem[];
}

export function CourseProductPageTemplate({
  config,
}: {
  config: CourseProductPageConfig;
}) {
  const { isAuthenticated, products, entitlements, openCheckout, openAuth } =
    usePlatform();

  const hasPack = Boolean(
    isAuthenticated && config.hasPackEntitlement(entitlements)
  );
  const hasWeekly = Boolean(
    isAuthenticated && config.hasWeeklyEntitlement(entitlements)
  );

  const courseProducts = products.filter(
    (p) => p.id === config.packProductId || p.id === config.weeklyProductId
  );
  const weeklyProduct = products.find((p) => p.id === config.weeklyProductId);
  const ownedIds = [
    ...(hasPack ? [config.packProductId] : []),
    ...(hasWeekly ? [config.weeklyProductId] : []),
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
              {config.breadcrumbTag}
            </span>
            {hasPack ? (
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

      {/* Section 1: Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-10 pb-20 sm:pt-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-white px-4 py-1.5 text-xs font-medium text-[#3D3B37] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
              <span>{config.heroBadge}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-medium tracking-tight leading-[1.08]">
              {config.titleMain}{" "}
              <span className="italic font-normal text-[#0F4C3A]">
                {config.titleAccent}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#57554F] leading-relaxed max-w-2xl">
              {config.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={config.diagnosticHref}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0F4C3A] px-7 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
              >
                <span>Start Free 12-Question Diagnostic</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href={`/topics/${config.freeSampleTopicId}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#141413] bg-white px-6 py-4 text-sm font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-all"
              >
                <BookOpen className="h-4 w-4" />
                <span>{config.freeSampleLabel}</span>
              </Link>
            </div>
          </div>

          {/* Right Product Summary + £7.99 Weekly Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-[2rem] border border-[#E8E4DB] bg-white p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-[#E8E4DB] pb-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#0F4C3A]">
                    What You Receive
                  </span>
                  <h2 className="font-serif text-2xl font-medium text-[#141413] mt-1">
                    {config.packCardTitle}
                  </h2>
                </div>
                <div className="text-right">
                  <div className="font-serif text-3xl font-semibold text-[#141413]">
                    {config.packPriceLabel}
                  </div>
                  <div className="text-[11px] text-[#6E6B64]">
                    One-time payment
                  </div>
                </div>
              </div>

              <ul className="space-y-3.5 text-sm text-[#3D3B37]">
                {config.packBulletPoints.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-[#0F4C3A] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                {hasPack ? (
                  <Link
                    href="/dashboard"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E6F0EC] px-6 py-4 text-sm font-semibold text-[#0F4C3A]"
                  >
                    <span>Unlocked on Your Account — Open Student Hub →</span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => openCheckout(config.packProductId)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0B382B] transition-all"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>
                      Unlock Complete Pack · {config.packPriceLabel}
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-[#E8E4DB] bg-white/80 p-6 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#0F4C3A]">
                  {config.weeklyCardTitle} ·{" "}
                  {weeklyProduct?.priceFormatted ||
                    config.weeklyPriceLabel ||
                    "£7.99/mo"}
                </div>
                <p className="text-xs text-[#6E6B64]">
                  {config.weeklyCardDescription}
                </p>
              </div>
              {hasWeekly ? (
                <span className="shrink-0 rounded-full bg-[#E6F0EC] px-3 py-1.5 text-xs font-semibold text-[#0F4C3A]">
                  Active
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => openCheckout(config.weeklyProductId)}
                  className="shrink-0 rounded-full border border-[#0F4C3A] px-4 py-2 text-xs font-semibold text-[#0F4C3A] hover:bg-[#0F4C3A] hover:text-white transition-colors"
                >
                  Join · £7.99/mo
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 6 Syllabus Modules */}
      <section className="border-t border-[#E8E4DB] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 space-y-12">
          <div className="max-w-xl space-y-3">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-[#FAF9F5] px-4 py-1.5 text-xs font-medium text-[#3D3B37]">
              <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
              <span>{config.modulesBadge}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
              {config.modulesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {config.topics.map((topic, index) => {
              const isUnlocked = topic.isFreeSample || hasPack;
              return (
                <Link
                  key={topic.id}
                  href={`/topics/${topic.id}`}
                  className={`group flex flex-col justify-between rounded-3xl border p-8 transition-all ${
                    isUnlocked
                      ? "border-[#E8E4DB] bg-[#FAF9F5]/60 hover:border-[#0F4C3A] hover:bg-white hover:shadow-md"
                      : "border-[#E8E4DB] bg-white/75 hover:border-[#141413]"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-[#6E6B64]">
                      <span className="font-mono font-medium uppercase tracking-wider">
                        0{index + 1} · {topic.domain}
                      </span>
                      <span>{topic.weightPercentage}% of exam</span>
                    </div>

                    <h3 className="font-serif text-xl font-medium text-[#141413] group-hover:text-[#0F4C3A] transition-colors">
                      {topic.name}
                    </h3>

                    <p className="text-sm text-[#57554F] leading-relaxed">
                      {topic.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#E8E4DB]/80 flex items-center justify-between text-xs font-semibold">
                    {isUnlocked ? (
                      <>
                        <span className="text-[#0F4C3A] inline-flex items-center gap-1.5">
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>
                            {topic.isFreeSample && !hasPack
                              ? "Preview Free Sample Module"
                              : "Open Study Guide & Practice"}
                          </span>
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#0F4C3A] transition-transform group-hover:translate-x-1" />
                      </>
                    ) : (
                      <>
                        <span className="text-[#6E6B64] inline-flex items-center gap-1.5">
                          <Lock className="h-3.5 w-3.5" />
                          <span>Included in Complete Pack</span>
                        </span>
                        <span className="text-[#0F4C3A]">Unlock →</span>
                      </>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: 2 Enrolment Options */}
      <CategoryEnrolmentSection
        badgeLabel={config.enrolmentBadge}
        heading={config.enrolmentHeading}
        products={courseProducts}
        ownedProductIds={ownedIds}
        onSelectProduct={openCheckout}
      />

      {/* Section 4: Parent & Student FAQ */}
      <ParentStudentFaqSection
        backgroundClassName="bg-white"
        faqs={config.faqs}
      />
    </div>
  );
}
