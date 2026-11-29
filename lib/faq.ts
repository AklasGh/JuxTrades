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
      "The #1 cause of verification delays is name mismatch or blurry ID edges. Always register with the exact name printed on your passport or national ID and your payment account, and upload a bright, uncropped photo of your ID documents.",
  },
];
