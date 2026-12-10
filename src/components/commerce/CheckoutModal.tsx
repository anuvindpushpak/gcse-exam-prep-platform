"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  Lock,
  Share2,
  ShieldCheck,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import { CouponRule, ProductCatalogItem } from "@/types/platform";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: ProductCatalogItem[];
  coupons?: CouponRule[];
  initialProductId?: string;
  isAuthenticated?: boolean;
  studentName: string;
  parentInviteCode?: string;
  hasFullPack: boolean;
  hasHigherPack?: boolean;
  hasSciencePack?: boolean;
  hasEnglishPack?: boolean;
  hasALevelMathsPack?: boolean;
  hasElevenPlusPack?: boolean;
  hasInUpscPack?: boolean;
  hasInGmatPack?: boolean;
  hasInCatPack?: boolean;
  hasInJeeNeetPack?: boolean;
  hasUsGmatPack?: boolean;
  hasUsSatPack?: boolean;
  hasUsGrePack?: boolean;
  hasGlIgcsePack?: boolean;
  hasWeeklyMembership: boolean;
  hasHigherWeeklyMembership?: boolean;
  hasScienceWeeklyMembership?: boolean;
  hasEnglishWeeklyMembership?: boolean;
  hasALevelMathsWeeklyMembership?: boolean;
  hasElevenPlusWeeklyMembership?: boolean;
  hasInUpscWeeklyMembership?: boolean;
  hasInGmatWeeklyMembership?: boolean;
  hasInCatWeeklyMembership?: boolean;
  hasInJeeNeetWeeklyMembership?: boolean;
  hasUsGmatWeeklyMembership?: boolean;
  hasUsSatWeeklyMembership?: boolean;
  hasUsGreWeeklyMembership?: boolean;
  hasGlIgcseWeeklyMembership?: boolean;
  onPurchaseSuccess: (
    productId: string,
    buyerEmail: string,
    studentFirstName?: string,
    studentLastName?: string,
    couponCode?: string
  ) => Promise<void>;
}

export function CheckoutModal({
  isOpen,
  onClose,
  products,
  coupons = [],
  initialProductId = "prod-gcse-maths-grade4-pack",
  isAuthenticated = false,
  studentName,
  parentInviteCode = "PARENT-LEO-2027",
  hasFullPack,
  hasHigherPack = false,
  hasSciencePack = false,
  hasEnglishPack = false,
  hasALevelMathsPack = false,
  hasElevenPlusPack = false,
  hasInUpscPack = false,
  hasInGmatPack = false,
  hasInCatPack = false,
  hasInJeeNeetPack = false,
  hasUsGmatPack = false,
  hasUsSatPack = false,
  hasUsGrePack = false,
  hasGlIgcsePack = false,
  hasWeeklyMembership,
  hasHigherWeeklyMembership = false,
  hasScienceWeeklyMembership = false,
  hasEnglishWeeklyMembership = false,
  hasALevelMathsWeeklyMembership = false,
  hasElevenPlusWeeklyMembership = false,
  hasInUpscWeeklyMembership = false,
  hasInGmatWeeklyMembership = false,
  hasInCatWeeklyMembership = false,
  hasInJeeNeetWeeklyMembership = false,
  hasUsGmatWeeklyMembership = false,
  hasUsSatWeeklyMembership = false,
  hasUsGreWeeklyMembership = false,
  hasGlIgcseWeeklyMembership = false,
  onPurchaseSuccess,
}: CheckoutModalProps) {
  const [selectedId, setSelectedId] = useState(initialProductId);
  const [studentFirstName, setStudentFirstName] = useState("");
  const [studentLastName, setStudentLastName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<CouponRule | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [copiedParentLink, setCopiedParentLink] = useState(false);

  useEffect(() => {
    if (isOpen && initialProductId) {
      setSelectedId(initialProductId);
    }
  }, [isOpen, initialProductId]);

  if (!isOpen) return null;

  const CATEGORY_GROUPS: string[][] = [
    ["prod-gcse-maths-grade4-pack", "prod-weekly-maths-membership"],
    ["prod-gcse-maths-higher-pack", "prod-weekly-maths-higher-membership"],
    ["prod-gcse-combined-science-pack", "prod-weekly-science-membership"],
    ["prod-gcse-english-language-pack", "prod-weekly-english-membership"],
    ["prod-alevel-maths-pack", "prod-weekly-alevel-maths-membership"],
    ["prod-11plus-entrance-pack", "prod-weekly-11plus-membership"],
    ["prod-in-upsc-pack", "prod-weekly-in-upsc-membership"],
    ["prod-in-gmat-pack", "prod-weekly-in-gmat-membership"],
    ["prod-in-cat-pack", "prod-weekly-in-cat-membership"],
    ["prod-in-jee-neet-pack", "prod-weekly-in-jee-neet-membership"],
    ["prod-us-gmat-pack", "prod-weekly-us-gmat-membership"],
    ["prod-us-sat-pack", "prod-weekly-us-sat-membership"],
    ["prod-us-gre-pack", "prod-weekly-us-gre-membership"],
    ["prod-gl-igcse-pack", "prod-weekly-gl-igcse-membership"],
  ];

  const activeGroup = CATEGORY_GROUPS.find((g) => g.includes(initialProductId));
  const visibleProducts = activeGroup
    ? products.filter((p) => activeGroup.includes(p.id))
    : products;

  const selectedProduct =
    visibleProducts.find((p) => p.id === selectedId) ||
    visibleProducts[0] ||
    products[0];

  const discountPercent = appliedCoupon ? appliedCoupon.discountPercent : 0;
  const originalPence = selectedProduct?.pricePence || 3999;
  const finalPence = Math.max(
    0,
    Math.round(originalPence * (1 - discountPercent / 100))
  );
  const currency = selectedProduct?.currency || "GBP";
  const formattedFinalPrice =
    currency === "INR"
      ? `₹${Math.round(finalPence / 100).toLocaleString("en-IN")}`
      : currency === "USD"
      ? `$${(finalPence / 100).toFixed(2)}`
      : `£${(finalPence / 100).toFixed(2)}`;
  const isFreeWithCoupon = finalPence === 0;

  const handleApplyCoupon = () => {
    setCouponError(null);
    const clean = couponInput.trim().toUpperCase();
    if (!clean) {
      setAppliedCoupon(null);
      return;
    }
    const match = coupons.find(
      (c) => c.code.toUpperCase() === clean && c.active
    );
    if (!match) {
      setAppliedCoupon(null);
      setCouponError("Coupon code not recognised or expired.");
      return;
    }
    setAppliedCoupon(match);
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    try {
      await onPurchaseSuccess(
        selectedProduct.id,
        buyerEmail || "student@demo.uk",
        studentFirstName || "Student",
        studentLastName || "",
        appliedCoupon?.code
      );
      onClose();
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopyParentLink = () => {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}/parent?unlock=${selectedProduct.id}&invite=${parentInviteCode}`
        : `https://examora-excellence.com/parent?invite=${parentInviteCode}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(url);
    }
    setCopiedParentLink(true);
    setTimeout(() => setCopiedParentLink(false), 3000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/45 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#FAF9F5] border border-[#E8E4DB] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8E4DB] px-7 py-5 bg-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0F4C3A] text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="checkout-modal-title"
                className="font-serif text-lg font-semibold text-[#141413]"
              >
                Enrol in {selectedProduct?.name || "Examora Preparation"}
              </h2>
              <p className="text-xs text-[#78756E]">
                {isAuthenticated
                  ? `Instant digital entitlement activation for ${studentName}`
                  : "Creates your Student Account & unlocks immediate access"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[#78756E] hover:bg-[#F3F1EA] hover:text-[#141413] transition-colors"
            aria-label="Close checkout modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-7">
          {/* Product Selection Column */}
          <div className="md:col-span-7 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#78756E]">
              1. Select Preparation Edition
            </div>
            {visibleProducts.map((prod) => {
              const isSelected = prod.id === selectedProduct.id;
              const isOwned =
                (prod.id === "prod-gcse-maths-grade4-pack" && hasFullPack) ||
                (prod.id === "prod-gcse-maths-higher-pack" && hasHigherPack) ||
                (prod.id === "prod-gcse-combined-science-pack" &&
                  hasSciencePack) ||
                (prod.id === "prod-gcse-english-language-pack" &&
                  hasEnglishPack) ||
                (prod.id === "prod-alevel-maths-pack" &&
                  hasALevelMathsPack) ||
                (prod.id === "prod-11plus-entrance-pack" &&
                  hasElevenPlusPack) ||
                (prod.id === "prod-in-upsc-pack" && hasInUpscPack) ||
                (prod.id === "prod-in-gmat-pack" && hasInGmatPack) ||
                (prod.id === "prod-in-cat-pack" && hasInCatPack) ||
                (prod.id === "prod-in-jee-neet-pack" && hasInJeeNeetPack) ||
                (prod.id === "prod-us-gmat-pack" && hasUsGmatPack) ||
                (prod.id === "prod-us-sat-pack" && hasUsSatPack) ||
                (prod.id === "prod-us-gre-pack" && hasUsGrePack) ||
                (prod.id === "prod-gl-igcse-pack" && hasGlIgcsePack) ||
                (prod.id === "prod-weekly-maths-membership" &&
                  hasWeeklyMembership) ||
                (prod.id === "prod-weekly-maths-higher-membership" &&
                  hasHigherWeeklyMembership) ||
                (prod.id === "prod-weekly-science-membership" &&
                  hasScienceWeeklyMembership) ||
                (prod.id === "prod-weekly-english-membership" &&
                  hasEnglishWeeklyMembership) ||
                (prod.id === "prod-weekly-alevel-maths-membership" &&
                  hasALevelMathsWeeklyMembership) ||
                (prod.id === "prod-weekly-11plus-membership" &&
                  hasElevenPlusWeeklyMembership) ||
                (prod.id === "prod-weekly-in-upsc-membership" &&
                  hasInUpscWeeklyMembership) ||
                (prod.id === "prod-weekly-in-gmat-membership" &&
                  hasInGmatWeeklyMembership) ||
                (prod.id === "prod-weekly-in-cat-membership" &&
                  hasInCatWeeklyMembership) ||
                (prod.id === "prod-weekly-in-jee-neet-membership" &&
                  hasInJeeNeetWeeklyMembership) ||
                (prod.id === "prod-weekly-us-gmat-membership" &&
                  hasUsGmatWeeklyMembership) ||
                (prod.id === "prod-weekly-us-sat-membership" &&
                  hasUsSatWeeklyMembership) ||
                (prod.id === "prod-weekly-us-gre-membership" &&
                  hasUsGreWeeklyMembership) ||
                (prod.id === "prod-weekly-gl-igcse-membership" &&
                  hasGlIgcseWeeklyMembership);

              return (
                <div
                  key={prod.id}
                  onClick={() => setSelectedId(prod.id)}
                  className={`cursor-pointer rounded-2xl border p-5 transition-all ${
                    isSelected
                      ? "border-[#0F4C3A] bg-white shadow-sm ring-1 ring-[#0F4C3A]"
                      : "border-[#E8E4DB] bg-white/70 hover:bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif text-base font-semibold text-[#141413]">
                          {prod.name}
                        </span>
                        {prod.badge && (
                          <span className="rounded-full bg-[#EDF3F0] px-2.5 py-0.5 text-[10px] font-semibold text-[#0F4C3A]">
                            {prod.badge}
                          </span>
                        )}
                        {isOwned && (
                          <span className="rounded-full bg-[#EDF3F0] px-2.5 py-0.5 text-[10px] font-semibold text-[#0F4C3A]">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[#575550]">
                        {prod.tagline}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-serif text-xl font-semibold text-[#141413]">
                        {prod.priceFormatted}
                      </div>
                      <div className="text-[10px] text-[#78756E]">
                        {prod.type === "ONE_TIME_PACK"
                          ? "One-time"
                          : "per month"}
                      </div>
                    </div>
                  </div>
                  <ul className="mt-3.5 space-y-1.5 border-t border-[#E8E4DB] pt-3">
                    {prod.features.slice(0, 4).map((f, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-[#575550]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#0F4C3A] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}

            {/* Student-to-Parent Payment Invite Link */}
            <div className="rounded-2xl border border-[#E8E4DB] bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#141413]">
                    Asking a parent or guardian to unlock?
                  </div>
                  <p className="text-[11px] text-[#575550] mt-0.5">
                    Share your invite code{" "}
                    <span className="font-mono font-semibold text-[#0F4C3A]">
                      {parentInviteCode}
                    </span>{" "}
                    to connect their Guardian Dashboard automatically.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyParentLink}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-[#E8E4DB] bg-[#FAF9F5] px-3.5 py-1.5 text-xs font-semibold text-[#141413] hover:bg-[#F3F1EA] transition-colors"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  {copiedParentLink ? "Link Copied" : "Share Link"}
                </button>
              </div>
            </div>
          </div>

          {/* Checkout Form & Coupon Column */}
          <div className="md:col-span-5">
            <form
              onSubmit={handleCheckout}
              className="rounded-2xl border border-[#E8E4DB] bg-white p-6 space-y-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#78756E]">
                  2. Account, Coupon & Payment
                </span>
                <Lock className="h-4 w-4 text-[#78756E]" />
              </div>

              {!isAuthenticated && (
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#575550] mb-1">
                      Student First Name
                    </label>
                    <input
                      type="text"
                      required
                      value={studentFirstName}
                      onChange={(e) => setStudentFirstName(e.target.value)}
                      placeholder="e.g. Oliver"
                      className="w-full rounded-xl border border-[#E8E4DB] bg-[#FAF9F5] px-3 py-2 text-sm text-[#141413] focus:border-[#0F4C3A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#575550] mb-1">
                      Last Name
                    </label>
                    <input
                      type="text"
                      required
                      value={studentLastName}
                      onChange={(e) => setStudentLastName(e.target.value)}
                      placeholder="e.g. Bennett"
                      className="w-full rounded-xl border border-[#E8E4DB] bg-[#FAF9F5] px-3 py-2 text-sm text-[#141413] focus:border-[#0F4C3A] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {!isAuthenticated && (
                <div>
                  <label className="block text-xs font-semibold text-[#575550] mb-1.5">
                    Student / Receipt Email
                  </label>
                  <input
                    type="email"
                    required
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="you@example.co.uk"
                    className="w-full rounded-xl border border-[#E8E4DB] bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#0F4C3A] focus:outline-none"
                  />
                </div>
              )}

              {/* Coupon / Early Adopter Code Input */}
              <div className="rounded-xl border border-[#E8E4DB] bg-[#FAF9F5] p-3.5 space-y-2">
                <label className="flex items-center justify-between text-xs font-semibold text-[#141413]">
                  <span className="inline-flex items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5 text-[#0F4C3A]" />
                    <span>Early Adopter / Promo Code</span>
                  </span>
                  {appliedCoupon && (
                    <span className="text-[11px] font-semibold text-[#0F4C3A]">
                      -{appliedCoupon.discountPercent}% Applied
                    </span>
                  )}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Enter code (e.g. EARLY100)"
                    className="w-full rounded-lg border border-[#D5CFC2] bg-white px-3 py-1.5 text-xs font-mono uppercase text-[#141413] focus:border-[#0F4C3A] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="shrink-0 rounded-lg bg-[#141413] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#2C2C2A] transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {couponError && (
                  <p className="text-[11px] text-amber-800 font-medium">
                    {couponError}
                  </p>
                )}
                {appliedCoupon && (
                  <p className="text-[11px] text-[#0F4C3A] font-medium">
                    ✓ {appliedCoupon.description} ({appliedCoupon.discountPercent}%
                    discount)
                  </p>
                )}
              </div>

              {/* Hide Card Fields if 100% Early Adopter Coupon is Applied */}
              {!isFreeWithCoupon ? (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-[#575550] mb-1.5">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      required
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      placeholder="Name on card"
                      className="w-full rounded-xl border border-[#E8E4DB] bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#0F4C3A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#575550] mb-1.5">
                      Card Details (Sandbox Demonstration)
                    </label>
                    <div className="flex items-center gap-2 rounded-xl border border-[#E8E4DB] bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#141413] font-mono">
                      <CreditCard className="h-4 w-4 text-[#78756E] shrink-0" />
                      <span>•••• •••• •••• 4242</span>
                      <span className="ml-auto text-xs text-[#78756E]">
                        11/29
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="rounded-xl border border-[#0F4C3A]/30 bg-[#E6F0EC]/70 p-3.5 text-xs text-[#0F4C3A] font-medium">
                  100% Early Adopter Scholarship applied — no credit card
                  required.
                </div>
              )}

              {/* Order Breakdown */}
              <div className="rounded-xl bg-[#FAF9F5] border border-[#E8E4DB] p-3.5 space-y-1.5 text-xs">
                <div className="flex justify-between text-[#575550]">
                  <span>Student Account:</span>
                  <span className="font-semibold text-[#141413]">
                    {isAuthenticated
                      ? studentName
                      : `${studentFirstName || "New"} ${studentLastName || "Student"}`.trim()}
                  </span>
                </div>
                <div className="flex justify-between text-[#575550]">
                  <span>Standard Price:</span>
                  <span
                    className={
                      discountPercent > 0 ? "line-through text-[#969289]" : ""
                    }
                  >
                    {selectedProduct.priceFormatted}
                  </span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between text-[#0F4C3A] font-semibold">
                    <span>Coupon ({appliedCoupon?.code}):</span>
                    <span>-{discountPercent}%</span>
                  </div>
                )}
                <div className="flex justify-between text-[#141413] font-semibold border-t border-[#E8E4DB] pt-1.5">
                  <span>Total Payable Today:</span>
                  <span className="font-serif text-base text-[#0F4C3A]">
                    {formattedFinalPrice}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4C3A] px-5 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#19634D] disabled:opacity-50 transition-all"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {isProcessing
                    ? "Activating Access..."
                    : isFreeWithCoupon
                    ? "Activate Free Early Adopter Access (£0.00)"
                    : `Pay ${formattedFinalPrice} & Unlock Immediately`}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
