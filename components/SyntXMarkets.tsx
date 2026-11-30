"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { SectionLink } from "./SectionLink";

interface Instrument {
  name: string;
  tag: string;
  howItMoves: string;
}

interface InstrumentGroup {
  title: string;
  instruments: Instrument[];
}

const instrumentGroups: InstrumentGroup[] = [
  {
    title: "Volatility & Range (FX Vol., SFX Vol., FlipX)",
    instruments: [
      {
        name: "FX Vol. (20% – 99%)",
        tag: "Constant Volatility",
        howItMoves:
          "Simulates steady annual volatility levels ranging from 20% to 99% (indicated by the number in the instrument's name). Higher numbers mean wider price swings and higher risk.",
      },
      {
        name: "SFX Vol. (20% – 99%)",
        tag: "Volatility + Periodic Spikes",
        howItMoves:
          "Follows the same 20%–99% volatility scale as FX Vol., but adds sudden upward or downward price spikes roughly every 30 minutes on average.",
      },
      {
        name: "FlipX",
        tag: "Step-by-Step Range",
        howItMoves:
          "Moves in fixed, equal-sized steps with a 50% probability of flipping direction on each step—without sudden spikes. Designed specifically for range-trading strategies.",
      },
    ],
  },
  {
    title: "Classic Spikes & Drops (PainX, GainX)",
    instruments: [
      {
        name: "PainX",
        tag: "Upward Trend + Sudden Drops",
        howItMoves:
          "Ticks steadily upward while producing sharp downward drops at defined average tick intervals. Traders must manage risk against sudden drops even in a rising market.",
      },
      {
        name: "GainX",
        tag: "Downward Trend + Sudden Jumps",
        howItMoves:
          "Ticks steadily downward while producing sharp upward jumps at defined average tick intervals. Short sellers must account for sudden upward spikes.",
      },
    ],
  },
  {
    title: "Adaptive & Switching (SwitchX, BreakX, TrendX)",
    instruments: [
      {
        name: "SwitchX",
        tag: "Alternating Behaviour",
        howItMoves:
          "Starts in GainX mode (moving down with upward jumps) and automatically flips into PainX mode (moving up with downward drops) right after a specified jump occurs.",
      },
      {
        name: "BreakX",
        tag: "Breakout-Triggered Switch",
        howItMoves:
          "Begins like GainX, but monitors jump height. Whenever a new upward jump breaks higher than the previous jump, the instrument switches to PainX behavior.",
      },
      {
        name: "TrendX",
        tag: "Trend-Responsive",
        howItMoves:
          "Starts in GainX behavior and dynamically shifts into PainX-style movement whenever the underlying trend condition—measured from price jumps—reverses.",
      },
    ],
  },
  {
    title:
      "Mathematical Progression & MAX (PlusX 1, FiboX, QuadX, MAX PainX, MAX GainX)",
    instruments: [
      {
        name: "PlusX 1",
        tag: "Linear Progression",
        howItMoves:
          "Each consecutive step grows by a constant +1 increment (1, 2, 3, 4, 5...), creating steadily expanding price movement.",
      },
      {
        name: "FiboX",
        tag: "Fibonacci Progression",
        howItMoves:
          "Step sizes follow the classic Fibonacci sequence (1, 1, 2, 3, 5, 8, 13...), where every new step equals the sum of the two previous steps.",
      },
      {
        name: "QuadX",
        tag: "Quadratic Progression",
        howItMoves:
          "Step sizes accelerate rapidly along squared numbers (1, 4, 9, 16, 25, 36...), producing fast-expanding momentum as a sequence continues.",
      },
      {
        name: "MAX PainX",
        tag: "Accelerating Drops",
        howItMoves:
          "Combines PainX upward movement with escalating tick sizes. Both the size and probability of a downward drop increase with every tick until a drop hits, resetting the odds to 1 in 1,000 or 1 in 2,000.",
      },
      {
        name: "MAX GainX",
        tag: "Accelerating Jumps",
        howItMoves:
          "Combines GainX downward movement with escalating tick sizes. Both the size and probability of an upward jump grow with every tick until a jump hits, resetting the odds to 1 in 1,000 or 1 in 2,000.",
      },
    ],
  },
];

export function SyntXMarkets() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="syntx"
      className="border-t border-[#DDE1F0]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center rounded-full border border-[#4F35F3] bg-white px-5 py-2 text-base font-bold tracking-wide text-[#4F35F3] sm:text-lg">
            <span>24/7 Synthetic Markets</span>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#18143B] sm:text-4xl">
            Understand What You Trade: Inside Weltrade&apos;s{" "}
            <span className="text-[#4F35F3]">SyntX Instruments</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#524E70] sm:text-lg">
            Unlike traditional markets that close on weekends, Weltrade&apos;s
            SyntX indices run 24/7—each governed by distinct mathematical rules.
            Explore how each instrument behaves below before following our VIP
            Telegram setups.
          </p>
        </div>

        {/* Accordion Groups */}
        <div className="mt-12 space-y-3">
          {instrumentGroups.map((group, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={group.title}
                className="overflow-hidden rounded-2xl border border-[#4F35F3] bg-white shadow-[0_12px_30px_-10px_rgba(79,53,243,0.16)]"
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-lg font-semibold text-[#18143B]">
                    {group.title}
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
                  <div className="space-y-4 border-t border-[#4F35F3]/15 bg-[#4F35F3]/[0.04] px-6 py-5">
                    {group.instruments.map((instrument) => (
                      <div
                        key={instrument.name}
                        className="rounded-xl border border-[#4F35F3]/20 bg-white p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-base font-bold text-[#18143B] sm:text-lg">
                            {instrument.name}
                          </h3>
                          <span className="inline-flex items-center rounded-full border border-[#4F35F3] bg-white px-3 py-1 text-xs font-semibold text-[#4F35F3]">
                            {instrument.tag}
                          </span>
                        </div>
                        <p className="mt-2.5 text-base leading-relaxed text-[#524E70]">
                          <span className="font-semibold text-[#343054]">
                            How It Moves:{" "}
                          </span>
                          {instrument.howItMoves}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Educational Banner & CTA */}
        <div className="mt-10 rounded-2xl border border-[#4F35F3] bg-white p-6 shadow-[0_18px_42px_-12px_rgba(79,53,243,0.22)] sm:p-8">
          <div className="mx-auto max-w-3xl text-center">
            <h3 className="text-xl font-bold text-[#18143B] sm:text-2xl">
              Want structured entries and risk levels on these SyntX
              instruments?
            </h3>

            <p className="mt-3 text-base leading-relaxed text-[#524E70]">
              The summaries above explain Weltrade&apos;s published instrument
              mechanics and are not trading recommendations. Register with
              Partner Code{" "}
              <code className="rounded bg-[#F7F8FA] px-1.5 py-0.5 font-mono text-sm font-semibold text-[#4F35F3]">
                73649
              </code>{" "}
              to unlock our daily VIP SyntX &amp; Forex setups inside Telegram.
            </p>

            <div className="mt-6 flex justify-center">
              <SectionLink
                sectionId="setup"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#4F35F3] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#432CE2]"
              >
                Join Premium Telegram
                <ChevronRight className="h-4 w-4" />
              </SectionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
