"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question:
      "1. Does using Partner Code 73649 cost me anything or widen my spreads?",
    answer:
      "No. Your spreads, commissions, and account conditions remain 100% identical to opening an account directly on Weltrade.com. Weltrade compensates partners separately from their own revenue.",
  },
  {
    question: "2. Why does VIP verification take up to 24 hours?",
    answer:
      "Weltrade updates partner client lists once per day at server rollover. We manually verify every Client ID against our official partner dashboard daily and message your private Telegram invite link as soon as your ID appears.",
  },
  {
    question: "3. Which Weltrade account type should I open?",
    answer:
      "If you want to trade 24/7 synthetic indices (like PainX/GainX), open a SyntX account on MT5. If you want to trade Gold (XAUUSD) and Forex pairs, open a Pro or Micro account. You can open multiple trading accounts under one Weltrade profile!",
  },
  {
    question: "4. Do I ever send money or passwords to Juxtrades?",
    answer:
      "Never. We are not an investment scheme or account manager. You deposit, trade, and withdraw strictly inside your own verified Weltrade account. Anyone messaging you on Telegram asking for funds or passwords is an impersonator.",
  },
  {
    question: "5. Why was my Weltrade verification or deposit delayed?",
    answer:
      "The #1 cause of verification delays in Ghana is name mismatch or blurry ID edges. Always register with the exact name printed on your Ghana Card and payment account, and upload a bright, uncropped photo of both sides of your ID.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="border-t border-[#DDE1F0]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center rounded-full border border-[#4F35F3] bg-white px-5 py-2 text-base font-bold tracking-wide text-[#4F35F3] sm:text-lg">
            <span>FAQ</span>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#18143B] sm:text-4xl">
            Frequently Asked{" "}
            <span className="text-[#4F35F3]">Questions</span>
          </h2>
        </div>

        {/* Accordion List */}
        <div className="mt-12 space-y-3">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[#4F35F3] bg-white shadow-[0_12px_30px_-10px_rgba(79,53,243,0.16)]"
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-lg font-semibold text-[#18143B]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 text-[#4F35F3]"
                        : "text-[#4F35F3]/70"
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-[#4F35F3]/15 bg-[#4F35F3]/[0.04] px-6 py-4 text-base leading-relaxed text-[#524E70] sm:text-lg">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* More FAQs Button */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/faq"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#4F35F3] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#432CE2]"
          >
            View All FAQs
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
