import type { Metadata } from "next";
import { Josefin_Sans, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SupportBubble } from "@/components/SupportBubble";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const josefinSans = Josefin_Sans({
  variable: "--font-josefin-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Official Weltrade Partner — Free VIP Signals (Code 73649)`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Juxtrades",
    "Weltrade partner code 73649",
    "Weltrade trading",
    "free VIP forex signals",
    "Weltrade VIP Telegram signals",
    "SyntX synthetic indices signals",
    "PainX GainX signals",
    "XAUUSD gold signals",
    "MT5 setup guide",
    "Weltrade deposit bonus",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Official Weltrade Partner — Free VIP Signals (Code 73649)`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/hero-trader.jpg",
        width: 1200,
        height: 630,
        alt: "Juxtrades — Official Verified Weltrade Partner Community",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Official Weltrade Partner — Free VIP Signals (Code 73649)`,
    description: SITE_DESCRIPTION,
    images: ["/images/hero-trader.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${josefinSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className={`${josefinSans.className} min-h-full flex flex-col`}
        suppressHydrationWarning
      >
        {children}
        <SupportBubble />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
