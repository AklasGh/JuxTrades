import { SUPPORT_TELEGRAM_URL } from "@/lib/site";

export function SupportBubble() {
  return (
    <a
      href={SUPPORT_TELEGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with support on Telegram"
      className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#4F35F3] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_-8px_rgba(79,53,243,0.5)] transition-all hover:-translate-y-0.5 hover:bg-[#432CE2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F35F3] sm:right-6 sm:bottom-6"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-4.5 w-4.5 shrink-0"
      >
        <path d="M3.086 17.509a2 2 0 00-.094-1.167 10 10 0 114.777 4.719 2 2 0 00-1.099-.092l-3.413.998a1 1 0 01-1.236-1.168z" />
        <path d="M8 12h9" />
        <path d="M8 16h5" />
        <path d="M8 8h7" />
      </svg>
      <span>Chat with Support</span>
    </a>
  );
}
