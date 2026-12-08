"use client";

import React from "react";

export interface FaqItem {
  q: string;
  a: string;
}

interface ParentStudentFaqSectionProps {
  faqs: FaqItem[];
  backgroundClassName?: string;
}

export function ParentStudentFaqSection({
  faqs,
  backgroundClassName = "bg-[#FAF9F5]",
}: ParentStudentFaqSectionProps) {
  return (
    <section className={`border-t border-[#E8E4DB] ${backgroundClassName} py-20 sm:py-24`}>
      <div className="mx-auto max-w-4xl px-6">
        <div className="max-w-2xl mb-12 space-y-3">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E4DB] bg-white px-4 py-1.5 text-xs font-medium text-[#3D3B37]">
            <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
            <span>Parent &amp; Student FAQ</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413]">
            Clear answers before you enrol.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-[#E8E4DB] bg-white p-7 space-y-2.5 shadow-sm"
            >
              <h3 className="font-serif text-lg font-medium text-[#141413]">
                {faq.q}
              </h3>
              <p className="text-sm text-[#57554F] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
