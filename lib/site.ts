export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://juxtrades.vercel.app");

export const SITE_NAME = "Juxtrades";
export const PARTNER_CODE = "73649";
export const TELEGRAM_URL = "https://t.me/JuxTradeHub";
export const SUPPORT_TELEGRAM_URL = "https://t.me/JusticeGh11";
export const PARTNER_LINK =
  "https://track.gowt.me/visit/?bta=73649&brand=weltrade";

export const SITE_DESCRIPTION =
  "Official Weltrade Partner Community (Code 73649). Get free daily VIP Telegram trade signals for Gold (XAUUSD), Forex, and SyntX synthetic indices, plus MT5 setup guides with 0% spread markup.";
