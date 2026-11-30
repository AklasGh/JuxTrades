import { Check, ChevronRight, Minus } from "lucide-react";
import { SignalArrowIcon } from "./HeroShowcase";
import { SectionLink } from "./SectionLink";

interface ComparisonRow {
  feature: string;
  alone: string;
  aloneMuted?: boolean;
  withCode: string;
  withCodeHighlight?: boolean;
}

const comparisonRows: ComparisonRow[] = [
  {
    feature: "Official Weltrade Spreads & Execution",
    alone: "Standard",
    withCode: "Exact Same (Zero Spread)",
    withCodeHighlight: true,
  },
  {
    feature: "24/7 SyntX, Forex & Gold Markets",
    alone: "Included",
    withCode: "Included",
  },
  {
    feature: "First Deposit Bonus & Welcoins",
    alone: "Included",
    withCode: "Included",
  },
  {
    feature: "Daily VIP Telegram Signals",
    alone: "None (Trade alone)",
    aloneMuted: true,
    withCode: "Free Lifetime Access",
    withCodeHighlight: true,
  },
  {
    feature: "MT5 & SyntX Lot-Size Setup Guide",
    alone: "None",
    aloneMuted: true,
    withCode: "Shared Inside Telegram",
    withCodeHighlight: true,
  },
  {
    feature: "KYC Verification & Funding Tips",
    alone: "Generic Help Articles",
    aloneMuted: true,
    withCode: "Step-by-Step Setup Guide",
    withCodeHighlight: true,
  },
];

export function WhyJoin() {
  return (
    <section
      id="why-join"
      className="border-t border-[#DDE1F0]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center rounded-full border border-[#4F35F3] bg-white px-5 py-2 text-base font-bold tracking-wide text-[#4F35F3] sm:text-lg">
            <span>Why Use Our Partner Code?</span>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#18143B] sm:text-4xl">
            Same Broker. Same Spreads.{" "}
            <span className="text-[#4F35F3]">Double the Value.</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#524E70] sm:text-lg">
            When you use our partner code, Weltrade rewards our community from
            their own marketing budget—meaning your trading costs never go up,
            and you unlock our full support system for free.
          </p>
        </div>

        {/* Desktop Comparison Table */}
        <div className="mt-12 hidden overflow-hidden rounded-2xl border border-[#4F35F3] bg-white shadow-[0_18px_42px_-12px_rgba(79,53,243,0.22)] md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F7F8FA]">
                <th className="w-[38%] px-6 py-5 text-base font-semibold text-[#18143B]">
                  What You Get
                </th>
                <th className="w-[29%] px-6 py-5 text-base font-semibold text-[#6E6A8D]">
                  Signing Up Alone on Weltrade.com
                </th>
                <th className="w-[33%] border-l border-slate-200 bg-[#4F35F3] px-6 py-5 text-base font-semibold text-white">
                  <div className="flex flex-wrap items-center gap-2">
                    <span>Signing Up With Code</span>
                    <code className="rounded-md bg-white/15 px-2 py-0.5 font-mono text-sm font-bold text-white">
                      73649
                    </code>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 text-base">
              {comparisonRows.map((row) => (
                <tr key={row.feature} className="transition-colors hover:bg-[#F7F8FA]/60">
                  <td className="px-6 py-4.5 font-medium text-[#18143B]">
                    {row.feature}
                  </td>
                  <td className="px-6 py-4.5">
                    <span
                      className={
                        row.aloneMuted
                          ? "inline-flex items-center gap-2 text-[#8C88A8]"
                          : "inline-flex items-center gap-2 text-[#524E70]"
                      }
                    >
                      {row.aloneMuted ? (
                        <Minus className="h-4 w-4 shrink-0 text-[#D1D5DB]" />
                      ) : (
                        <Check className="h-4 w-4 shrink-0 text-[#8C88A8]" />
                      )}
                      {row.alone}
                    </span>
                  </td>
                  <td className="border-l border-slate-200 bg-[#F7F8FA]/50 px-6 py-4.5">
                    <span
                      className={
                        row.withCodeHighlight
                          ? "inline-flex items-center gap-2 font-semibold text-[#4F35F3]"
                          : "inline-flex items-center gap-2 font-medium text-[#4F35F3]"
                      }
                    >
                      <SignalArrowIcon />
                      {row.withCode}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Comparison Cards */}
        <div className="mt-10 space-y-4 md:hidden">
          {comparisonRows.map((row) => (
            <div
              key={row.feature}
              className="overflow-hidden rounded-xl border border-[#4F35F3] bg-white shadow-[0_12px_30px_-10px_rgba(79,53,243,0.18)]"
            >
              <div className="border-b border-slate-100 bg-[#F7F8FA] px-4 py-3 text-sm font-semibold text-[#18143B]">
                {row.feature}
              </div>
              <div className="grid grid-cols-2 divide-x divide-slate-100 text-xs">
                <div className="p-3.5">
                  <p className="font-medium text-[#8C88A8]">Alone on Weltrade</p>
                  <p
                    className={
                      row.aloneMuted
                        ? "mt-1.5 font-medium text-[#8C88A8]"
                        : "mt-1.5 font-medium text-[#524E70]"
                    }
                  >
                    {row.alone}
                  </p>
                </div>
                <div className="p-3.5">
                  <p className="font-semibold text-[#4F35F3]">With 73649</p>
                  <p className="mt-1.5 inline-flex items-start gap-1.5 font-semibold text-[#4F35F3]">
                    <SignalArrowIcon className="mt-0.5 h-3.5 w-3.5" />
                    <span>{row.withCode}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <SectionLink
            sectionId="setup"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#4F35F3] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#432CE2] sm:w-auto"
          >
            Join Premium Telegram
            <ChevronRight className="h-4 w-4" />
          </SectionLink>

          <a
            href="https://t.me/JuxTradeHub"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#4F35F3] bg-white px-6 py-3.5 text-sm font-semibold text-[#18143B] transition-colors hover:bg-slate-50 sm:w-auto"
          >
            Join Free Public Telegram
            <ChevronRight className="h-4 w-4 text-[#6E6A8D]" />
          </a>
        </div>
      </div>
    </section>
  );
}
