import Image from "next/image";
import { SectionLink } from "./SectionLink";

const footerLinks = [
  { label: "Why Join", sectionId: "why-join" },
  { label: "3-Step Setup", sectionId: "setup" },
  { label: "Existing Users", sectionId: "existing-users" },
  { label: "FAQ", sectionId: "faq" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#DDE1F0]/80 py-12 text-[#524E70]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 sm:flex-row sm:items-center">
          {/* Left: Copyright & Partner Code */}
          <div className="flex items-start gap-3 sm:items-center">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3A55F7]">
              <Image
                src="/logos/favikon.png"
                alt="Juxtrades"
                width={20}
                height={20}
                className="rounded-full"
              />
            </div>
            <p className="text-base font-medium text-[#343054]">
              © 2026 <span className="font-bold text-[#18143B]">Juxtrades</span>.
              Independent Introducing Partner (Code:{" "}
              <code className="font-mono font-semibold text-[#4F35F3]">
                73649
              </code>
              ).
            </p>
          </div>

          {/* Quick Links */}
          <nav className="flex flex-wrap items-center gap-5" aria-label="Footer Navigation">
            {footerLinks.map((link) => (
              <SectionLink
                key={link.sectionId}
                sectionId={link.sectionId}
                className="text-sm font-medium text-[#524E70] transition-colors hover:text-[#4F35F3]"
              >
                {link.label}
              </SectionLink>
            ))}
          </nav>
        </div>

        {/* Mandatory Disclaimer & Risk Warning */}
        <div className="mt-6 space-y-2.5 text-sm leading-relaxed text-[#524E70]">
          <p>
            <span className="font-semibold text-[#343054]">
              Independent Partner Notice:
            </span>{" "}
            Juxtrades is an independent introducing partner and is not owned or
            operated by Weltrade Ltd. We provide educational guides and market
            insights, not personalized financial advice.
          </p>
          <p>
            <span className="font-semibold text-[#343054]">Risk Warning:</span>{" "}
            Trading Forex, CFDs, and Synthetic Indices involves high leverage
            and a significant risk of loss and may not be suitable for all
            investors.
          </p>
        </div>
      </div>
    </footer>
  );
}
