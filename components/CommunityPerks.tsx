import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { SectionLink } from "./SectionLink";

const perks = [
  {
    title: "Clear VIP Setups (SyntX, Gold & Forex)",
    description:
      "Structured trade ideas with exact Entry, Stop-Loss (SL), and Take-Profit (TP) levels—focused on smart risk management rather than reckless gambling.",
    iconSrc: "/icons/perk-vip-setups-3d.jpg",
    iconAlt: "Clear VIP Setups target",
  },
  {
    title: "Global KYC & Funding Checklist",
    description:
      "Avoid stuck verifications and failed withdrawals. Get our simple visual checklist for passing ID verification on the first try and smoothly funding or withdrawing via the payment methods available in your Weltrade dashboard.",
    iconSrc: "/icons/perk-kyc-checklist-3d.jpg",
    iconAlt: "Global KYC and Funding Checklist",
  },
  {
    title: "Full Access to Weltrade Perks",
    description:
      "Keep 100% of Weltrade's built-in rewards, including First Deposit Bonuses, Reload Bonuses, and Welcoins cashback rewards.",
    iconSrc: "/icons/perk-weltrade-rewards-3d.jpg",
    iconAlt: "Full Access to Weltrade Perks",
  },
];

export function CommunityPerks() {
  return (
    <section
      id="telegram"
      className="border-t border-[#DDE1F0]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center rounded-full border border-[#4F35F3] bg-white px-5 py-2 text-base font-bold tracking-wide text-[#4F35F3] sm:text-lg">
            <span>Inside the Community</span>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#18143B] sm:text-4xl">
            What You Get{" "}
            <span className="text-[#4F35F3]">Inside the Community</span>
          </h2>
        </div>

        {/* 3-Column Perks Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {perks.map((perk) => (
            <div
              key={perk.title}
              className="flex flex-col rounded-2xl border border-[#4F35F3] bg-white p-7 shadow-[0_18px_42px_-12px_rgba(79,53,243,0.22)]"
            >
              <Image
                src={perk.iconSrc}
                alt={perk.iconAlt}
                width={64}
                height={64}
                className="h-16 w-16 rounded-xl object-contain"
              />

              <h3 className="mt-5 text-lg font-bold text-[#18143B]">
                {perk.title}
              </h3>

              <p className="mt-2.5 text-base leading-relaxed text-[#524E70]">
                {perk.description}
              </p>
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
