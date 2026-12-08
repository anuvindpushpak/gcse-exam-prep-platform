"use client";

import React from "react";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { ProductCatalogItem } from "@/types/platform";

interface CategoryEnrolmentSectionProps {
  badgeLabel: string;
  heading: string;
  products: ProductCatalogItem[];
  ownedProductIds: string[];
  onSelectProduct: (productId: string) => void;
}

export function CategoryEnrolmentSection({
  badgeLabel,
  heading,
  products,
  ownedProductIds,
  onSelectProduct,
}: CategoryEnrolmentSectionProps) {
  return (
    <section className="border-t border-[#E8E4DB] bg-[#FAF9F5] py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-white px-4 py-1.5 text-xs font-medium text-[#3D3B37]">
            <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
            <span>{badgeLabel}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((prod) => {
            const isOwned = ownedProductIds.includes(prod.id);
            const isPrimary = prod.type === "ONE_TIME_PACK";

            return (
              <div
                key={prod.id}
                className={`rounded-3xl p-8 sm:p-10 flex flex-col justify-between border transition-all ${
                  isPrimary
                    ? "border-2 border-[#0F4C3A] bg-white shadow-sm"
                    : "border border-[#E8E4DB] bg-white"
                }`}
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-widest text-[#0F4C3A]">
                      {prod.badge || prod.type}
                    </span>
                    <span className="text-[#6E6B64]">{prod.billingLabel}</span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#141413]">
                      {prod.name}
                    </h3>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="font-serif text-4xl font-medium text-[#141413]">
                        {prod.priceFormatted}
                      </span>
                      <span className="text-xs text-[#6E6B64]">
                        {prod.type === "ONE_TIME_PACK"
                          ? "one-time payment"
                          : "per month"}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[#57554F] leading-relaxed">
                    {prod.description}
                  </p>

                  <ul className="space-y-3 border-t border-[#E8E4DB] pt-6">
                    {prod.features.map((feat, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-[#3D3B37]"
                      >
                        <Check className="h-4 w-4 text-[#0F4C3A] shrink-0 mt-1" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 pt-6 border-t border-[#E8E4DB]">
                  {isOwned ? (
                    <Link
                      href="/dashboard"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E6F0EC] px-6 py-3.5 text-sm font-semibold text-[#0F4C3A]"
                    >
                      <span>Active on your account — Open Student Hub</span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectProduct(prod.id)}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${
                        isPrimary
                          ? "bg-[#0F4C3A] text-white hover:bg-[#0B382B]"
                          : "border border-[#141413] bg-white text-[#141413] hover:bg-[#141413] hover:text-white"
                      }`}
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>
                        {isPrimary
                          ? `Unlock Complete Pack · ${prod.priceFormatted}`
                          : `Start Weekly Membership · ${prod.priceFormatted}`}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
