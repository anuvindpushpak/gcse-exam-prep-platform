"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Cpu,
  CreditCard,
  FileCheck2,
  Lock,
  Package,
  Sparkles,
  Tag,
  Trash2,
  TrendingUp,
  Users,
} from "lucide-react";
import { MathText } from "@/components/math/MathText";
import { usePlatform } from "@/components/providers/PlatformProvider";

export default function AdminAndAiGovernancePage() {
  const {
    isAuthenticated,
    activeUser,
    users,
    specifications,
    topics,
    questions,
    products,
    allPurchases = [],
    allAttempts = [],
    coupons,
    enquiries,
    integrationStatus,
    openAuth,
    createCoupon,
    generateAiDraft,
    updateQuestionStatus,
  } = usePlatform();

  const [selectedTopicId, setSelectedTopicId] = useState("topic-ratio");
  const [selectedPolicy, setSelectedPolicy] = useState<
    "NON_CALCULATOR" | "CALCULATOR_ALLOWED"
  >("NON_CALCULATOR");
  const [targetGrade, setTargetGrade] = useState(4);
  const [generating, setGenerating] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [leadFilter, setLeadFilter] = useState<
    "ALL" | "FREE_DIAGNOSTIC_LEADS" | "NO_PURCHASE_YET" | "PAYING_CUSTOMERS"
  >("ALL");
  const [copiedEmails, setCopiedEmails] = useState(false);

  const [newCouponCode, setNewCouponCode] = useState("");
  const [newCouponDiscount, setNewCouponDiscount] = useState(100);
  const [newCouponDesc, setNewCouponDesc] = useState("");
  const [creatingCoupon, setCreatingCoupon] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20 text-center space-y-6">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#E8E4DB] bg-white text-[#0F4C3A]">
          <Cpu className="h-5 w-5" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
          Curator &amp; Founder Studio
        </h1>
        <p className="text-base text-[#57554F] leading-relaxed">
          Please sign in with the founder or curator account to inspect
          subscriptions, revenue analytics, and curriculum governance.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => openAuth("SIGN_IN")}
            className="rounded-full bg-[#0F4C3A] px-7 py-3.5 text-xs font-semibold text-white hover:bg-[#0B382B] transition-colors"
          >
            Sign In to Founder / Curator Studio
          </button>
        </div>
      </div>
    );
  }

  const isFounderOrAdmin =
    activeUser?.role === "ADMIN" ||
    activeUser?.email?.toLowerCase() === "anuvindpushpak@gmail.com";

  if (!isFounderOrAdmin) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20 text-center space-y-5">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#E8E4DB] bg-white text-[#9A5B13]">
          <Lock className="h-5 w-5" />
        </div>
        <h1 className="font-serif text-3xl font-medium text-[#141413]">
          Founder &amp; Curator Access Only
        </h1>
        <p className="text-base text-[#57554F] leading-relaxed">
          This private console is restricted to Examora founders and approved
          curriculum curators.
        </p>
      </div>
    );
  }

  const handleGenerateQuestion = async () => {
    setGenerating(true);
    try {
      await generateAiDraft({
        topicId: selectedTopicId,
        calculatorPolicy: selectedPolicy,
        targetGrade,
      });
    } finally {
      setGenerating(false);
    }
  };

  const pendingQuestions = questions.filter(
    (q) =>
      q.lifecycleStatus === "REVIEW_PENDING" ||
      q.lifecycleStatus === "AUTO_VALIDATED" ||
      q.lifecycleStatus === "AI_DRAFT"
  );
  const publishedQuestions = questions.filter(
    (q) => q.lifecycleStatus === "PUBLISHED"
  );

  const filteredQuestions =
    statusFilter === "ALL"
      ? questions
      : questions.filter((q) => q.lifecycleStatus === statusFilter);

  const productMap = new Map(products.map((p) => [p.id, p]));
  const userMap = new Map(users.map((u) => [u.id, u]));

  const formatMinorCurrency = (
    amountMinor: number,
    currency: "GBP" | "INR" | "USD" = "GBP"
  ) => {
    const major = (amountMinor / 100).toFixed(2);
    if (currency === "INR") return `₹${major}`;
    if (currency === "USD") return `$${major}`;
    return `£${major}`;
  };

  const completedPurchases = allPurchases.filter((p) => p.status === "COMPLETED");
  const payingCustomerIds = new Set(
    completedPurchases.map((p) => p.buyerUserId || p.buyerEmail)
  );
  const activeSubscriptions = completedPurchases.filter(
    (p) => productMap.get(p.productId)?.type === "SUBSCRIPTION"
  );
  const revenueByCurrency = completedPurchases.reduce<Record<"GBP" | "INR" | "USD", number>>(
    (acc, p) => {
      const currency = productMap.get(p.productId)?.currency ?? "GBP";
      acc[currency] = (acc[currency] || 0) + p.amountPence;
      return acc;
    },
    { GBP: 0, INR: 0, USD: 0 }
  );

  const packageBreakdown = products
    .map((product) => {
      const productPurchases = allPurchases.filter((p) => p.productId === product.id);
      const completed = productPurchases.filter((p) => p.status === "COMPLETED");
      const cancelled = productPurchases.filter((p) => p.status === "CANCELLED");
      const revenueMinor = completed.reduce((sum, p) => sum + p.amountPence, 0);
      return {
        product,
        buyersCount: completed.length,
        cancelledCount: cancelled.length,
        revenueMinor,
        currency: product.currency ?? "GBP",
      };
    })
    .sort((a, b) => b.buyersCount - a.buyersCount || b.revenueMinor - a.revenueMinor);

  const sortedPurchases = [...allPurchases].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const userDirectory = [...users]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .map((u) => {
      const userPurchases = allPurchases.filter(
        (p) =>
          p.buyerUserId === u.id ||
          p.beneficiaryStudentId === u.id ||
          p.buyerEmail.toLowerCase() === u.email.toLowerCase()
      );
      const completedUserPurchases = userPurchases.filter(
        (p) => p.status === "COMPLETED"
      );
      const userAttempts = allAttempts.filter((a) => a.studentId === u.id);
      const diagnosticAttempts = userAttempts.filter(
        (a) => a.mode === "DIAGNOSTIC"
      );
      const segment =
        completedUserPurchases.length > 0
          ? ("PAYING_CUSTOMERS" as const)
          : diagnosticAttempts.length > 0
          ? ("FREE_DIAGNOSTIC_LEADS" as const)
          : ("NO_PURCHASE_YET" as const);
      return {
        user: u,
        userPurchases,
        completedUserPurchases,
        userAttempts,
        diagnosticAttempts,
        segment,
      };
    });

  const filteredLeadDirectory = userDirectory.filter((entry) => {
    if (leadFilter === "ALL") return true;
    if (leadFilter === "NO_PURCHASE_YET") {
      return entry.completedUserPurchases.length === 0;
    }
    return entry.segment === leadFilter;
  });

  const handleCopyFilteredEmails = async () => {
    const emails = filteredLeadDirectory.map((e) => e.user.email).join(", ");
    if (!emails) return;
    try {
      await navigator.clipboard.writeText(emails);
      setCopiedEmails(true);
      setTimeout(() => setCopiedEmails(false), 2500);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 space-y-12">
      {/* Editorial Studio Header */}
      <div className="rounded-3xl border border-[#E8E4DB] bg-white p-8 sm:p-10 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0F4C3A]">
              Curator Studio · Content Engine & AI Governance
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141413] tracking-tight">
              Curriculum & Symbolic Validation Studio
            </h1>
            <p className="text-sm sm:text-base text-[#575550] max-w-2xl leading-relaxed">
              Every candidate question passes through{" "}
              <strong className="font-semibold text-[#141413]">
                AI Draft → Deterministic Symbolic Verification → Human
                Specialist Approval
              </strong>{" "}
              before reaching students.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-2xl border border-[#E8E4DB] bg-[#FAF9F5] px-5 py-3.5">
              <div className="text-xs text-[#78756E]">Published Bank</div>
              <div className="font-serif text-2xl font-semibold text-[#0F4C3A]">
                {publishedQuestions.length} Items
              </div>
            </div>
            <div className="rounded-2xl border border-[#E8E4DB] bg-[#FBF4EA] px-5 py-3.5">
              <div className="text-xs text-[#9A5B13]">Awaiting Review</div>
              <div className="font-serif text-2xl font-semibold text-[#9A5B13]">
                {pendingQuestions.length} Items
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Private Founder Subscriptions & Revenue Overview */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0F4C3A]">
              Private Founder Dashboard
            </span>
            <h2 className="font-serif text-2xl font-semibold text-[#141413]">
              Subscriptions, Customers &amp; Revenue
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE7E2] bg-[#EFF5F2] px-3 py-1 text-xs font-medium text-[#0F4C3A]">
            <Lock className="h-3.5 w-3.5" />
            Visible only to {activeUser?.email}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-[#E8E4DB] bg-white p-5 space-y-1.5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-[#78756E]">
              <span>Registered Users</span>
              <Users className="h-4 w-4 text-[#0F4C3A]" />
            </div>
            <div className="font-serif text-3xl font-semibold text-[#141413]">
              {users.length}
            </div>
            <div className="text-xs text-[#575550]">
              Students, parents &amp; curators
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8E4DB] bg-white p-5 space-y-1.5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-[#78756E]">
              <span>Paying Customers</span>
              <CreditCard className="h-4 w-4 text-[#0F4C3A]" />
            </div>
            <div className="font-serif text-3xl font-semibold text-[#141413]">
              {payingCustomerIds.size}
            </div>
            <div className="text-xs text-[#575550]">
              {completedPurchases.length} completed order
              {completedPurchases.length === 1 ? "" : "s"}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8E4DB] bg-white p-5 space-y-1.5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-[#78756E]">
              <span>Active Weekly Subs</span>
              <Package className="h-4 w-4 text-[#0F4C3A]" />
            </div>
            <div className="font-serif text-3xl font-semibold text-[#0F4C3A]">
              {activeSubscriptions.length}
            </div>
            <div className="text-xs text-[#575550]">
              Recurring weekly memberships
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8E4DB] bg-white p-5 space-y-1.5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-[#78756E]">
              <span>Collected Revenue</span>
              <TrendingUp className="h-4 w-4 text-[#0F4C3A]" />
            </div>
            <div className="space-y-0.5 pt-0.5">
              <div className="font-serif text-xl font-semibold text-[#141413]">
                {formatMinorCurrency(revenueByCurrency.GBP, "GBP")}
                <span className="ml-1.5 text-xs font-sans font-normal text-[#78756E]">
                  GBP
                </span>
              </div>
              <div className="flex flex-wrap gap-3 text-xs text-[#575550]">
                <span>{formatMinorCurrency(revenueByCurrency.INR, "INR")} INR</span>
                <span>{formatMinorCurrency(revenueByCurrency.USD, "USD")} USD</span>
              </div>
            </div>
          </div>
        </div>

        {/* Per-Package Breakdown */}
        <div className="rounded-2xl border border-[#E8E4DB] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-semibold text-[#141413]">
              Package &amp; Subscription Breakdown ({products.length} Packages)
            </h3>
            <span className="text-xs text-[#78756E]">
              Sorted by active buyers
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E8E4DB] text-[#78756E]">
                  <th className="py-2.5 pr-4 font-semibold">Package</th>
                  <th className="py-2.5 pr-4 font-semibold">Type</th>
                  <th className="py-2.5 pr-4 font-semibold">Price</th>
                  <th className="py-2.5 pr-4 font-semibold">Active Buyers</th>
                  <th className="py-2.5 pr-4 font-semibold">Cancelled</th>
                  <th className="py-2.5 font-semibold text-right">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EFE8]">
                {packageBreakdown.map(
                  ({ product, buyersCount, cancelledCount, revenueMinor, currency }) => (
                    <tr
                      key={product.id}
                      className={buyersCount > 0 ? "bg-[#FAF9F5]/60" : ""}
                    >
                      <td className="py-2.5 pr-4 font-medium text-[#141413]">
                        {product.name}
                      </td>
                      <td className="py-2.5 pr-4 text-[#575550]">
                        {product.type === "SUBSCRIPTION"
                          ? "Weekly Subscription"
                          : "One-Time Pack"}
                      </td>
                      <td className="py-2.5 pr-4 text-[#575550]">
                        {product.priceFormatted}
                      </td>
                      <td className="py-2.5 pr-4 font-semibold text-[#0F4C3A]">
                        {buyersCount}
                      </td>
                      <td className="py-2.5 pr-4 text-[#78756E]">
                        {cancelledCount}
                      </td>
                      <td className="py-2.5 font-semibold text-[#141413] text-right">
                        {formatMinorCurrency(revenueMinor, currency)}
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Customer Purchases & Subscriptions Log */}
        <div className="rounded-2xl border border-[#E8E4DB] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-semibold text-[#141413]">
              Customer Purchases &amp; Subscriptions Log ({sortedPurchases.length})
            </h3>
            <span className="text-xs text-[#78756E]">Most recent first</span>
          </div>
          {sortedPurchases.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#E8E4DB] bg-[#FAF9F5] p-6 text-center text-xs text-[#575550]">
              No customer purchases recorded yet. Completed Stripe checkouts and
              weekly subscriptions will appear here automatically.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#E8E4DB] text-[#78756E]">
                    <th className="py-2.5 pr-4 font-semibold">Date</th>
                    <th className="py-2.5 pr-4 font-semibold">Customer</th>
                    <th className="py-2.5 pr-4 font-semibold">Package</th>
                    <th className="py-2.5 pr-4 font-semibold">Type</th>
                    <th className="py-2.5 pr-4 font-semibold">Status</th>
                    <th className="py-2.5 font-semibold text-right">Amount Paid</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2EFE8]">
                  {sortedPurchases.map((purchase) => {
                    const buyer = userMap.get(purchase.buyerUserId);
                    const product = productMap.get(purchase.productId);
                    const currency = product?.currency ?? "GBP";
                    const customerName = buyer
                      ? `${buyer.firstName}${buyer.lastName ? ` ${buyer.lastName}` : ""}`
                      : "Customer";
                    return (
                      <tr key={purchase.id}>
                        <td className="py-2.5 pr-4 text-[#575550] whitespace-nowrap">
                          {new Date(purchase.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-2.5 pr-4">
                          <div className="font-medium text-[#141413]">
                            {customerName}
                          </div>
                          <div className="text-[11px] text-[#78756E]">
                            {purchase.buyerEmail}
                          </div>
                        </td>
                        <td className="py-2.5 pr-4 font-medium text-[#141413]">
                          {purchase.productName}
                        </td>
                        <td className="py-2.5 pr-4 text-[#575550]">
                          {product?.type === "SUBSCRIPTION"
                            ? "Weekly Sub"
                            : "One-Time"}
                        </td>
                        <td className="py-2.5 pr-4">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              purchase.status === "COMPLETED"
                                ? "bg-[#EFF5F2] text-[#0F4C3A]"
                                : "bg-[#FBF4EA] text-[#9A5B13]"
                            }`}
                          >
                            {purchase.status}
                          </span>
                        </td>
                        <td className="py-2.5 font-semibold text-[#141413] text-right whitespace-nowrap">
                          {formatMinorCurrency(purchase.amountPence, currency)}
                          {purchase.couponCode && (
                            <span className="ml-1.5 text-[10px] font-normal text-[#0F4C3A]">
                              ({purchase.couponCode})
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
        {/* Signed-Up Leads & Cross-Sell Directory */}
        <div className="rounded-2xl border border-[#E8E4DB] bg-white p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#141413]">
                Signed-Up Users, Free Diagnostics &amp; Cross-Sell Leads (
                {filteredLeadDirectory.length})
              </h3>
              <p className="text-xs text-[#78756E]">
                Every registered email, packages unlocked, and free diagnostics
                attempted — filter by segment to cross-sell.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  ["ALL", "All Users"],
                  ["FREE_DIAGNOSTIC_LEADS", "Free Diagnostic Only"],
                  ["NO_PURCHASE_YET", "All Unpaid Leads"],
                  ["PAYING_CUSTOMERS", "Paying Customers"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLeadFilter(key)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    leadFilter === key
                      ? "bg-[#141413] text-white"
                      : "bg-[#FAF9F5] border border-[#E8E4DB] text-[#575550] hover:bg-[#F3F1EA]"
                  }`}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                onClick={handleCopyFilteredEmails}
                disabled={filteredLeadDirectory.length === 0}
                className="rounded-full bg-[#0F4C3A] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0B382B] disabled:opacity-40 transition-colors"
              >
                {copiedEmails ? "Copied Emails!" : "Copy Emails"}
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E8E4DB] text-[#78756E]">
                  <th className="py-2.5 pr-4 font-semibold">Signed Up</th>
                  <th className="py-2.5 pr-4 font-semibold">User &amp; Email</th>
                  <th className="py-2.5 pr-4 font-semibold">Role</th>
                  <th className="py-2.5 pr-4 font-semibold">
                    Packages Signed Up For
                  </th>
                  <th className="py-2.5 pr-4 font-semibold">
                    Free Diagnostics &amp; Activity
                  </th>
                  <th className="py-2.5 font-semibold text-right">
                    Cross-Sell Segment
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EFE8]">
                {filteredLeadDirectory.map(
                  ({
                    user,
                    userPurchases,
                    userAttempts,
                    diagnosticAttempts,
                    segment,
                  }) => (
                    <tr key={user.id}>
                      <td className="py-2.5 pr-4 text-[#575550] whitespace-nowrap">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-2.5 pr-4">
                        <div className="font-medium text-[#141413]">
                          {user.firstName}
                          {user.lastName ? ` ${user.lastName}` : ""}
                        </div>
                        <div className="text-[11px] text-[#0F4C3A] font-medium select-all">
                          {user.email}
                        </div>
                      </td>
                      <td className="py-2.5 pr-4">
                        <span className="rounded-full border border-[#E8E4DB] bg-[#FAF9F5] px-2 py-0.5 text-[10px] font-semibold text-[#575550]">
                          {user.role}
                        </span>
                      </td>
                      <td className="py-2.5 pr-4">
                        {userPurchases.length === 0 ? (
                          <span className="text-[#78756E]">No paid packages</span>
                        ) : (
                          <div className="flex flex-wrap gap-1.5">
                            {userPurchases.map((p) => (
                              <span
                                key={p.id}
                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                  p.status === "COMPLETED"
                                    ? "bg-[#EFF5F2] text-[#0F4C3A]"
                                    : "bg-[#FBF4EA] text-[#9A5B13]"
                                }`}
                              >
                                {p.productName}
                                {p.status === "CANCELLED" ? " (Cancelled)" : ""}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 pr-4">
                        {userAttempts.length === 0 ? (
                          <span className="text-[#78756E]">
                            No diagnostic taken yet
                          </span>
                        ) : (
                          <div className="space-y-1">
                            {diagnosticAttempts.map((a) => (
                              <div
                                key={a.id}
                                className="text-[11px] text-[#141413]"
                              >
                                <span className="font-semibold text-[#0F4C3A]">
                                  Free Diagnostic:
                                </span>{" "}
                                {a.templateTitle} ({a.percentageScore}%)
                              </div>
                            ))}
                            {userAttempts.length > diagnosticAttempts.length && (
                              <div className="text-[11px] text-[#575550]">
                                +{" "}
                                {userAttempts.length -
                                  diagnosticAttempts.length}{" "}
                                practice/mock attempt
                                {userAttempts.length -
                                  diagnosticAttempts.length ===
                                1
                                  ? ""
                                  : "s"}
                              </div>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 text-right whitespace-nowrap">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                            segment === "PAYING_CUSTOMERS"
                              ? "bg-[#EFF5F2] text-[#0F4C3A]"
                              : segment === "FREE_DIAGNOSTIC_LEADS"
                              ? "bg-[#FBF4EA] text-[#9A5B13]"
                              : "bg-[#F3F1EA] text-[#575550]"
                          }`}
                        >
                          {segment === "PAYING_CUSTOMERS"
                            ? "Paying Customer"
                            : segment === "FREE_DIAGNOSTIC_LEADS"
                            ? "Free Diagnostic Lead"
                            : "Signed Up Only"}
                        </span>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Interactive AI Question Generator + Symbolic Validator */}
      <div className="rounded-3xl border border-[#E8E4DB] bg-white p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E4DB] pb-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0F4C3A]">
              AI-Assisted Authoring Pipeline
            </span>
            <h2 className="font-serif text-2xl font-semibold text-[#141413] mt-1">
              Synthesise & Symbolically Verify Question Candidate
            </h2>
          </div>
          <span className="rounded-full bg-[#FBF4EA] px-3.5 py-1 text-xs font-semibold text-[#9A5B13]">
            Enters Specialist Review Queue
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 items-end">
          <div>
            <label className="block text-xs font-semibold text-[#575550] mb-2">
              Syllabus Topic
            </label>
            <select
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="w-full rounded-xl border border-[#E8E4DB] bg-[#FAF9F5] px-3.5 py-3 text-xs font-medium text-[#141413] focus:border-[#0F4C3A] focus:outline-none"
            >
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.code} · {t.domain}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#575550] mb-2">
              Paper Mode
            </label>
            <select
              value={selectedPolicy}
              onChange={(e) =>
                setSelectedPolicy(
                  e.target.value as "NON_CALCULATOR" | "CALCULATOR_ALLOWED"
                )
              }
              className="w-full rounded-xl border border-[#E8E4DB] bg-[#FAF9F5] px-3.5 py-3 text-xs font-medium text-[#141413] focus:border-[#0F4C3A] focus:outline-none"
            >
              <option value="NON_CALCULATOR">Non-Calculator (Paper 1F)</option>
              <option value="CALCULATOR_ALLOWED">
                Calculator Allowed (Paper 2F/3F)
              </option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#575550] mb-2">
              Target Foundation Grade
            </label>
            <select
              value={targetGrade}
              onChange={(e) => setTargetGrade(Number(e.target.value))}
              className="w-full rounded-xl border border-[#E8E4DB] bg-[#FAF9F5] px-3.5 py-3 text-xs font-medium text-[#141413] focus:border-[#0F4C3A] focus:outline-none"
            >
              <option value={3}>Grade 3 (Foundation Core)</option>
              <option value={4}>Grade 4 (Standard Pass Target)</option>
              <option value={5}>Grade 5 (Strong Pass Crossover)</option>
            </select>
          </div>

          <button
            type="button"
            disabled={generating}
            onClick={handleGenerateQuestion}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4C3A] px-5 py-3 text-xs font-semibold text-white hover:bg-[#19634D] disabled:opacity-50 transition-all"
          >
            <Sparkles className="h-4 w-4" />
            <span>
              {generating
                ? "Verifying with Symbolic Engine..."
                : "Generate & Verify Candidate"}
            </span>
          </button>
        </div>
      </div>

      {/* Question Bank & Governance Approval Queue */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-serif text-2xl font-semibold text-[#141413]">
            Question Repository & Review Queue ({filteredQuestions.length})
          </h2>
          <div className="flex items-center gap-2">
            {["ALL", "REVIEW_PENDING", "PUBLISHED", "ARCHIVED"].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  statusFilter === st
                    ? "bg-[#141413] text-white"
                    : "bg-white border border-[#E8E4DB] text-[#575550] hover:bg-[#F3F1EA]"
                }`}
              >
                {st.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredQuestions.map((q) => {
            const isPending =
              q.lifecycleStatus === "REVIEW_PENDING" ||
              q.lifecycleStatus === "AUTO_VALIDATED";

            return (
              <div
                key={q.id}
                className={`rounded-3xl border p-6 sm:p-7 bg-white shadow-sm space-y-4 ${
                  isPending ? "border-[#9A5B13]/40 bg-[#FAF9F5]" : "border-[#E8E4DB]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E4DB] pb-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${
                        q.lifecycleStatus === "PUBLISHED"
                          ? "bg-[#EDF3F0] text-[#0F4C3A]"
                          : isPending
                          ? "bg-[#FBF4EA] text-[#9A5B13]"
                          : "bg-[#F3F1EA] text-[#575550]"
                      }`}
                    >
                      {q.lifecycleStatus} · v{q.version}
                    </span>
                    <span className="text-sm font-semibold text-[#141413]">
                      {q.subtopicName}
                    </span>
                    <span className="rounded-full bg-[#F3F1EA] px-3 py-0.5 text-[11px] font-medium text-[#575550]">
                      {q.calculatorPolicy === "NON_CALCULATOR"
                        ? "Non-Calculator"
                        : "Calculator"}{" "}
                      · {q.totalMarks} marks · Grade {q.targetGrade}
                    </span>
                  </div>

                  {/* Governance Actions */}
                  <div className="flex items-center gap-2">
                    {q.lifecycleStatus !== "PUBLISHED" && (
                      <button
                        type="button"
                        onClick={() =>
                          updateQuestionStatus(q.id, "PUBLISHED")
                        }
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0F4C3A] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#19634D] transition-colors"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Approve & Publish</span>
                      </button>
                    )}
                    {q.lifecycleStatus !== "ARCHIVED" && (
                      <button
                        type="button"
                        onClick={() => updateQuestionStatus(q.id, "ARCHIVED")}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E4DB] px-3.5 py-1.5 text-xs font-medium text-[#575550] hover:bg-[#F3F1EA] hover:text-[#141413] transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Archive</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="text-base text-[#141413] leading-relaxed">
                  <MathText text={q.stemMarkdown} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="rounded-2xl bg-[#FAF9F5] border border-[#E8E4DB] p-4 space-y-1.5">
                    <div className="font-semibold text-[#141413]">
                      Mark Scheme & Step Checkpoints
                    </div>
                    <div className="text-[#575550]">
                      Accepted Final:{" "}
                      <span className="font-mono font-semibold text-[#141413]">
                        {q.markScheme.acceptedFinalAnswers.join(" | ")}
                      </span>
                    </div>
                    {q.markScheme.workingSteps.map((s) => (
                      <div key={s.id} className="text-[#575550]">
                        • [{s.markCode}] {s.promptLabel} →{" "}
                        <span className="font-mono text-[#141413]">
                          {s.acceptedAnswers.join(", ")}
                        </span>
                      </div>
                    ))}
                  </div>

                  {q.validationReport && (
                    <div className="rounded-2xl bg-[#EDF3F0]/60 border border-[#0F4C3A]/15 p-4 space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 font-semibold text-[#0F4C3A]">
                        <FileCheck2 className="h-4 w-4" />
                        <span>
                          Agent 3 Symbolic Verification:{" "}
                          {q.validationReport.symbolicCheckPassed
                            ? "Verified"
                            : "Flagged"}
                        </span>
                      </div>
                      {q.validationReport.validatorNotes.map((note, idx) => (
                        <div key={idx} className="text-[#0F4C3A]/90 text-xs">
                          ✓ {note}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6-Agent Architecture Summary & Multi-Board Catalogue */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-3xl border border-[#E8E4DB] bg-white p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0F4C3A]">
            <Cpu className="h-4 w-4" />
            <span>Configured Examination Specifications</span>
          </div>
          <div className="space-y-3">
            {specifications.map((sp) => (
              <div
                key={sp.id}
                className="rounded-2xl border border-[#E8E4DB] bg-[#FAF9F5] p-4 text-xs space-y-1"
              >
                <div className="flex items-center justify-between font-semibold text-[#141413]">
                  <span>
                    {sp.boardCode} ({sp.specCode}) — {sp.subjectName}
                  </span>
                  <span className="text-[#0F4C3A]">
                    Grade 4 Pass Target: {sp.grade4PassPercentage}%
                  </span>
                </div>
                <div className="text-[#575550]">{sp.name}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[#E8E4DB] bg-white p-8 shadow-sm space-y-4">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#0F4C3A]">
            Commercial Products & Entitlements
          </div>
          <div className="space-y-3">
            {products.map((pr) => (
              <div
                key={pr.id}
                className="rounded-2xl border border-[#E8E4DB] bg-[#FAF9F5] p-4 text-xs space-y-1"
              >
                <div className="flex items-center justify-between font-semibold text-[#141413]">
                  <span>{pr.name}</span>
                  <span className="font-serif text-base text-[#0F4C3A]">
                    {pr.priceFormatted}
                  </span>
                </div>
                <div className="text-[#575550]">
                  Scope: {pr.entitlementScope} · Model: {pr.type}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Early Adopter Coupon Engine & Captured Client Accounts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 rounded-3xl border border-[#E8E4DB] bg-white p-8 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-[#E8E4DB] pb-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0F4C3A]">
              <Tag className="h-4 w-4" />
              <span>Early Adopter Coupons & Scholarships (Up to 100% Off)</span>
            </div>
            <span className="text-xs text-[#6E6B64]">
              {coupons.length} Active Codes
            </span>
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newCouponCode.trim()) return;
              setCreatingCoupon(true);
              try {
                await createCoupon({
                  code: newCouponCode,
                  discountPercent: newCouponDiscount,
                  description: newCouponDesc,
                });
                setNewCouponCode("");
                setNewCouponDesc("");
              } finally {
                setCreatingCoupon(false);
              }
            }}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end bg-[#FAF9F5] p-4 rounded-2xl border border-[#E8E4DB]"
          >
            <div className="sm:col-span-4">
              <label className="block text-[11px] font-semibold text-[#575550] mb-1">
                Coupon Code
              </label>
              <input
                type="text"
                required
                value={newCouponCode}
                onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                placeholder="e.g. VIP100"
                className="w-full rounded-xl border border-[#D5CFC2] bg-white px-3 py-2 text-xs font-mono uppercase text-[#141413]"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-[11px] font-semibold text-[#575550] mb-1">
                Discount %
              </label>
              <input
                type="number"
                min={1}
                max={100}
                required
                value={newCouponDiscount}
                onChange={(e) => setNewCouponDiscount(Number(e.target.value))}
                className="w-full rounded-xl border border-[#D5CFC2] bg-white px-3 py-2 text-xs font-mono text-[#141413]"
              />
            </div>
            <div className="sm:col-span-5 flex items-center gap-2">
              <input
                type="text"
                value={newCouponDesc}
                onChange={(e) => setNewCouponDesc(e.target.value)}
                placeholder="Description"
                className="w-full rounded-xl border border-[#D5CFC2] bg-white px-3 py-2 text-xs text-[#141413]"
              />
              <button
                type="submit"
                disabled={creatingCoupon}
                className="shrink-0 rounded-xl bg-[#0F4C3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B382B]"
              >
                Save
              </button>
            </div>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {coupons.map((c) => (
              <div
                key={c.code}
                className="rounded-2xl border border-[#E8E4DB] bg-[#FAF9F5] p-4 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-mono font-bold text-sm text-[#0F4C3A]">
                    {c.code}
                  </div>
                  <div className="text-[#575550] mt-0.5">{c.description}</div>
                </div>
                <div className="text-right">
                  <span className="rounded-full bg-[#E6F0EC] px-2.5 py-1 font-semibold text-[#0F4C3A]">
                    {c.discountPercent}% OFF
                  </span>
                  <div className="text-[10px] text-[#78756E] mt-1">
                    {c.redemptionsCount} used
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl border border-[#E8E4DB] bg-white p-8 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#E8E4DB] pb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0F4C3A]">
              Registered Students & Parents ({users.length})
            </span>
          </div>
          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {users.map((u) => (
              <div
                key={u.id}
                className="rounded-2xl border border-[#E8E4DB] bg-[#FAF9F5] p-3.5 text-xs flex items-center justify-between"
              >
                <div>
                  <div className="font-semibold text-[#141413]">
                    {u.firstName} {u.lastName}
                  </div>
                  <div className="text-[#6E6B64]">{u.email}</div>
                  {u.parentInviteCode && (
                    <div className="text-[10px] font-mono text-[#0F4C3A] mt-0.5">
                      Link Code: {u.parentInviteCode}
                    </div>
                  )}
                </div>
                <span className="rounded-full bg-white border border-[#E8E4DB] px-2.5 py-0.5 text-[10px] font-semibold text-[#3D3B37]">
                  {u.role} · {u.selectedBoard}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Client Enquiries Inbox & Production Integration Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 rounded-3xl border border-[#E8E4DB] bg-white p-8 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#E8E4DB] pb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0F4C3A]">
              Client Enquiries Inbox ({enquiries.length})
            </span>
          </div>
          {enquiries.length === 0 ? (
            <p className="text-xs text-[#6E6B64] py-4">
              Messages submitted via the /contact form appear here automatically.
            </p>
          ) : (
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="rounded-2xl border border-[#E8E4DB] bg-[#FAF9F5] p-4 text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#141413]">
                      {enq.fullName} ({enq.email})
                    </span>
                    <span className="rounded-full bg-white border border-[#E8E4DB] px-2.5 py-0.5 text-[10px] font-semibold text-[#0F4C3A]">
                      {enq.role}
                    </span>
                  </div>
                  <p className="text-[#3D3B37] leading-relaxed">{enq.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 rounded-3xl border border-[#E8E4DB] bg-white p-8 shadow-sm space-y-4">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#0F4C3A]">
            Tier 2 Production Switches
          </div>
          <div className="space-y-3 text-xs">
            <div className="rounded-2xl border border-[#E8E4DB] bg-[#FAF9F5] p-4 flex items-center justify-between">
              <div>
                <div className="font-semibold text-[#141413]">
                  Stripe Checkout & Webhooks
                </div>
                <div className="text-[#6E6B64] mt-0.5">
                  Env: STRIPE_SECRET_KEY
                </div>
              </div>
              <span
                className={`rounded-full px-3 py-1 font-semibold ${
                  integrationStatus?.stripeLive
                    ? "bg-[#E6F0EC] text-[#0F4C3A]"
                    : "bg-amber-50 text-amber-900"
                }`}
              >
                {integrationStatus?.stripeLive
                  ? "Live Stripe Active"
                  : "Sandbox / Coupon Mode"}
              </span>
            </div>

            <div className="rounded-2xl border border-[#E8E4DB] bg-[#FAF9F5] p-4 flex items-center justify-between">
              <div>
                <div className="font-semibold text-[#141413]">
                  Transactional Email (6-Digit OTP)
                </div>
                <div className="text-[#6E6B64] mt-0.5">
                  Env: RESEND_API_KEY
                </div>
              </div>
              <span
                className={`rounded-full px-3 py-1 font-semibold ${
                  integrationStatus?.emailLive
                    ? "bg-[#E6F0EC] text-[#0F4C3A]"
                    : "bg-amber-50 text-amber-900"
                }`}
              >
                {integrationStatus?.emailLive
                  ? "Live Email Active"
                  : "Instant Auto-Fill Mode"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
