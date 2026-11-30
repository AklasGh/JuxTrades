import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { SectionLink } from "./SectionLink";
import { PartnerCodeCopy } from "./PartnerCodeCopy";
import { HeroShowcase, SignalArrowIcon } from "./HeroShowcase";

const trustItems = [
  "Exact Same (Zero Spread)",
  "Never Share Passwords",
  "Works for New & Existing Traders",
];

export function Hero() {
  return (
    <section className="relative pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Copy & CTAs */}
          <div className="flex flex-col items-start lg:col-span-7">
            {/* Verified Partner Badge */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#4F35F3] bg-white px-4 py-2 text-sm font-bold tracking-wide text-[#4F35F3] shadow-xs">
              <Image
                src="/logos/favikon.png"
                alt="Weltrade"
                width={22}
                height={22}
                className="rounded-[4px]"
              />
              <span>Official Verified Weltrade Partner</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl font-bold tracking-tight text-[#18143B] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Get{" "}
              <span className="text-[#4F35F3]">free synthetic</span> and Forex{" "}
              <span className="text-[#4F35F3]">VIP trade signals</span> when you
              trade with Weltrade.
            </h1>

            {/* Sub-headline */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#524E70] sm:text-lg">
              Why open a standard Weltrade account on your own when you can unlock{" "}
              <span className="font-semibold text-[#4F35F3]">Daily Telegram Signals</span>,{" "}
              <span className="font-semibold text-[#4F35F3]">MT5 Setup Guides</span>, and{" "}
              <span className="font-semibold text-[#4F35F3]">Official Deposit Bonuses</span> at
              zero extra cost? As a Verified Weltrade Partner Community, our VIP
              trading room is 100% free for traders registered under our partner
              code.
            </p>

            {/* Partner Code Pill */}
            <div className="mt-7">
              <PartnerCodeCopy code="73649" />
            </div>

            {/* CTA Buttons */}
            <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <SectionLink
                sectionId="setup"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#4F35F3] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#432CE2]"
              >
                Join Premium Telegram
                <ChevronRight className="h-4 w-4" />
              </SectionLink>

              <a
                href="https://t.me/JuxTradeHub"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#4F35F3] bg-white px-6 py-3.5 text-sm font-semibold text-[#18143B] transition-colors hover:bg-slate-50"
              >
                Join Free Public Telegram
                <ChevronRight className="h-4 w-4 text-[#6E6A8D]" />
              </a>
            </div>

            {/* Micro-Trust Bar */}
            <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200/80 pt-6 text-base font-medium text-[#524E70]">
              {trustItems.map((item) => (
                <li key={item} className="inline-flex items-center gap-2.5">
                  <SignalArrowIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Interactive Trader Showcase */}
          <div className="relative lg:col-span-5">
            <HeroShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
