import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { faqItems } from "@/lib/faq";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ)",
  description:
    "Answers to common questions about Juxtrades, Weltrade Partner Code 73649, 0% spread markup, SyntX vs. Pro/Micro accounts, KYC verification, and free VIP Telegram signals.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: `Frequently Asked Questions | ${SITE_NAME}`,
    description:
      "Everything you need to know about registering with Weltrade Partner Code 73649, account setup, and free VIP Telegram access.",
    url: `${SITE_URL}/faq`,
  },
};

const additionalFaqs = [
  {
    question: "6. Can I join if I already have an existing Weltrade account?",
    answer:
      "Yes. If your existing Weltrade account is not currently linked to another partner, you can email info@weltrade.com requesting a transfer under Partner Code 73649, then submit your Client ID in the Step 3 form.",
  },
  {
    question: "7. How do I fund and withdraw from my Weltrade account?",
    answer:
      "All deposits and withdrawals happen directly inside your verified Weltrade dashboard using the payment methods available in your region—typically bank cards, bank transfer, or crypto (USDT). Juxtrades never handles your funds.",
  },
  {
    question: "8. Is there any monthly subscription fee for VIP Telegram signals?",
    answer:
      "No. VIP Telegram access is 100% free for traders registered under Partner Code 73649. Weltrade compensates partners from its own marketing budget, so your spreads and trading costs stay the same.",
  },
];

const allFaqs = [...faqItems, ...additionalFaqs];

const faqStructuredData = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "FAQ",
        item: `${SITE_URL}/faq`,
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-gradient-to-br from-[#E6EAFB] via-[#F3F5FD] to-[#E2E7FA] text-[#18143B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <div
        aria-hidden="true"
        className="bg-brand-signals pointer-events-none absolute inset-0 opacity-45"
      />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <Link
                href="/#faq"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F35F3] transition-colors hover:text-[#432CE2]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </div>

            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center rounded-full border border-[#4F35F3] bg-white px-5 py-2 text-base font-bold tracking-wide text-[#4F35F3] sm:text-lg">
                <span>FAQ</span>
              </div>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#18143B] sm:text-4xl">
                All Frequently Asked{" "}
                <span className="text-[#4F35F3]">Questions</span>
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#524E70] sm:text-lg">
                Everything you need to know about registering with Partner Code{" "}
                <code className="font-mono font-semibold text-[#4F35F3]">
                  73649
                </code>
                , account setup, and VIP Telegram access.
              </p>
            </div>

            <div className="mt-12 space-y-4">
              {allFaqs.map((item) => (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-[#4F35F3] bg-white shadow-[0_12px_30px_-10px_rgba(79,53,243,0.16)]"
                >
                  <div className="px-6 py-5">
                    <h2 className="text-lg font-semibold text-[#18143B]">
                      {item.question}
                    </h2>
                  </div>
                  <div className="border-t border-[#4F35F3]/15 bg-[#4F35F3]/[0.04] px-6 py-4 text-base leading-relaxed text-[#524E70] sm:text-lg">
                    {item.answer}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/#setup"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#4F35F3] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#432CE2] sm:w-auto"
              >
                Join Premium Telegram
                <ChevronRight className="h-4 w-4" />
              </Link>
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
        </main>
        <Footer />
      </div>
    </div>
  );
}
