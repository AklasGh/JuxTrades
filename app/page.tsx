import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WhyJoin } from "@/components/WhyJoin";
import { SetupSteps } from "@/components/SetupSteps";
import { ExistingUsers } from "@/components/ExistingUsers";
import { CommunityPerks } from "@/components/CommunityPerks";
import { SyntXMarkets } from "@/components/SyntXMarkets";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { faqItems } from "@/lib/faq";
import {
  PARTNER_CODE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SUPPORT_TELEGRAM_URL,
  TELEGRAM_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logos/favikon.png`,
    description: SITE_DESCRIPTION,
    sameAs: [TELEGRAM_URL],
    knowsAbout: [
      "Weltrade",
      "SyntX Synthetic Indices",
      "Forex Trading",
      "Gold XAUUSD",
      "MetaTrader 5",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: SUPPORT_TELEGRAM_URL,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
  },
  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to Join Juxtrades Free VIP Telegram Signals with Weltrade Partner Code ${PARTNER_CODE}`,
    description:
      "Three-step setup to register on Weltrade under Partner Code 73649, verify your profile, and unlock free daily VIP Telegram trade signals.",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: `Register on Weltrade with Partner Code ${PARTNER_CODE}`,
        text: `Create your Weltrade trading account using Partner Code ${PARTNER_CODE} (or email info@weltrade.com to transfer an unlinked existing account).`,
        url: `${SITE_URL}/#setup`,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Verify KYC & Fund Your Weltrade Account",
        text: "Complete identity verification with your matching passport or national ID and fund your account directly inside your Weltrade dashboard via bank card, bank transfer, or USDT.",
        url: `${SITE_URL}/#setup`,
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Submit Your Client ID for VIP Access",
        text: "Submit your Weltrade Client ID in the Step 3 form to receive your private VIP Telegram invite link within 24 hours.",
        url: `${SITE_URL}/#setup`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  },
];

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-gradient-to-br from-[#E6EAFB] via-[#F3F5FD] to-[#E2E7FA] text-[#18143B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div
        aria-hidden="true"
        className="bg-brand-signals pointer-events-none absolute inset-0 opacity-45"
      />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <WhyJoin />
          <SetupSteps />
          <ExistingUsers />
          <CommunityPerks />
          <SyntXMarkets />
          <Faq />
        </main>
        <Footer />
      </div>
    </div>
  );
}
