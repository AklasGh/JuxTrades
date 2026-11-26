"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";

interface SignalPreset {
  id: string;
  tab: string;
  pair: string;
  direction: "BUY" | "SELL";
  entry: string;
  sl: string;
  tp: string;
  sparkline: string;
}

const signalPresets: SignalPreset[] = [
  {
    id: "gold",
    tab: "Gold",
    pair: "XAUUSD",
    direction: "BUY",
    entry: "2642.5",
    sl: "2636.0",
    tp: "2658.0",
    sparkline: "M2 22 L18 19 L30 21 L46 12 L60 14 L78 4",
  },
  {
    id: "syntx",
    tab: "SyntX",
    pair: "PainX 400",
    direction: "SELL",
    entry: "1845.2",
    sl: "1854.0",
    tp: "1822.5",
    sparkline: "M2 5 L18 9 L32 7 L48 16 L64 14 L78 22",
  },
  {
    id: "forex",
    tab: "Forex",
    pair: "EURUSD",
    direction: "BUY",
    entry: "1.0842",
    sl: "1.0815",
    tp: "1.0905",
    sparkline: "M2 20 L16 17 L32 18 L48 11 L62 12 L78 5",
  },
];

export function SignalArrowIcon({
  className = "h-[18px] w-[18px]",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`shrink-0 ${className}`}
      fill="none"
    >
      <path d="M2 2.5L14 8L5.2 8L2 2.5Z" fill="#7C68FA" />
      <path d="M2 13.5L14 8L5.2 8L2 13.5Z" fill="#4F35F3" />
    </svg>
  );
}

export function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % signalPresets.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: normX * 14, y: normY * 14 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setPaused(false);
  };

  const active = signalPresets[activeIndex];
  const isBuy = active.direction === "BUY";

  return (
    <div
      className="relative mx-auto w-[80%] max-w-[290px] sm:w-full sm:max-w-md lg:max-w-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Offset Brand-Color Layer Behind Photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-3xl border border-[#4F35F3]/35 bg-[#4F35F3]/10 transition-transform duration-300 ease-out sm:translate-x-3 sm:translate-y-3"
        style={{
          transform: `translate3d(${12 - tilt.x * 0.25}px, ${12 - tilt.y * 0.25}px, 0)`,
        }}
      />

      {/* Main Trader Photo Card */}
      <div className="relative overflow-hidden rounded-3xl border border-[#4F35F3]/40 bg-white p-2 shadow-[0_18px_42px_-12px_rgba(79,53,243,0.22)]">
        <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl bg-[#E6EAFB]">
          <Image
            src="/images/hero-trader.jpg"
            alt="Trader checking Weltrade VIP signals on smartphone"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="scale-[1.14] object-cover object-[50%_22%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#18143B]/30 via-transparent to-transparent"
          />
        </div>
      </div>

      {/* Subtle Phone-to-Signal Connection Arc */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 70"
        className="pointer-events-none absolute right-[10%] top-[44%] z-10 hidden h-14 w-24 sm:block"
        fill="none"
      >
        <path
          d="M6 62 C 36 58, 68 38, 112 10"
          stroke="#4F35F3"
          strokeWidth="1.75"
          strokeDasharray="4 4"
          strokeOpacity="0.65"
        />
        <circle cx="6" cy="62" r="3.5" fill="#4F35F3" />
      </svg>

      {/* Floating Card 1: Interactive Live VIP Signal Switcher */}
      <div
        className="absolute -right-9 top-[34%] z-20 w-[166px] rotate-[1.5deg] rounded-2xl border border-[#4F35F3] bg-white/95 p-2 shadow-[0_14px_34px_-10px_rgba(79,53,243,0.28)] backdrop-blur-md transition-all duration-300 ease-out hover:rotate-0 sm:-right-16 sm:top-[28%] sm:w-56 sm:p-3 lg:-right-24"
        style={{
          transform: `translate3d(${tilt.x * 0.65}px, ${tilt.y * 0.65}px, 0) rotate(${tilt.x === 0 && tilt.y === 0 ? 1.5 : 0
            }deg)`,
        }}
      >
        <div className="flex items-center justify-between gap-1">
          <span className="inline-flex items-center gap-1 whitespace-nowrap text-[9.5px] font-bold uppercase tracking-wider text-[#4F35F3] sm:gap-1.5 sm:text-[11px]">
            <SignalArrowIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            VIP Signal
          </span>
          <span
            className={`whitespace-nowrap rounded-full px-1.5 py-0.5 text-[8.5px] font-bold sm:px-2 sm:text-[10px] ${isBuy
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700"
              }`}
          >
            {active.direction} • MT5
          </span>
        </div>

        {/* Pair + Mini Sparkline */}
        <div className="mt-1.5 flex items-center justify-between gap-1.5 sm:mt-2 sm:gap-2">
          <p className="text-xs font-bold text-[#18143B] sm:text-sm">{active.pair}</p>
          <svg
            aria-hidden="true"
            viewBox="0 0 80 26"
            className="h-5 w-14 shrink-0 sm:h-6 sm:w-20"
            fill="none"
          >
            <path
              d={active.sparkline}
              stroke="#4F35F3"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Entry / SL / TP Levels */}
        <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-xl bg-[#F3F5FD] p-1.5 text-center font-mono text-[9px] sm:mt-2 sm:gap-1.5 sm:p-2 sm:text-[10px]">
          <div>
            <span className="block text-[#6E6A8D]">Entry</span>
            <span className="font-bold text-[#18143B]">{active.entry}</span>
          </div>
          <div>
            <span className="block text-[#6E6A8D]">SL</span>
            <span className="font-bold text-rose-600">{active.sl}</span>
          </div>
          <div>
            <span className="block text-[#6E6A8D]">TP</span>
            <span className="font-bold text-emerald-600">{active.tp}</span>
          </div>
        </div>

        {/* Interactive Preset Switcher Pills */}
        <div className="mt-1.5 flex items-center gap-1 sm:mt-2.5">
          {signalPresets.map((preset, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex-1 rounded-full py-0.5 text-[9px] font-semibold transition-colors sm:py-1 sm:text-[10px] ${isSelected
                  ? "bg-[#4F35F3] text-white"
                  : "bg-[#F3F5FD] text-[#524E70] hover:text-[#18143B]"
                  }`}
              >
                {preset.tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Floating Card 2: Lower-Left Weltrade Partner Status */}
      <div
        className="absolute -left-6 bottom-1 z-20 flex -rotate-[1.5deg] items-center gap-2 rounded-2xl border border-[#4F35F3] bg-white/95 px-2.5 py-2 shadow-[0_14px_34px_-10px_rgba(79,53,243,0.28)] backdrop-blur-md transition-all duration-300 ease-out hover:rotate-0 sm:-left-6 sm:bottom-16 sm:gap-3 sm:px-4 sm:py-3"
        style={{
          transform: `translate3d(${-tilt.x * 0.45}px, ${-tilt.y * 0.45}px, 0) rotate(${tilt.x === 0 && tilt.y === 0 ? -1.5 : 0
            }deg)`,
        }}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#3A55F7] text-white sm:h-11 sm:w-11">
          <Image
            src="/logos/favikon.png"
            alt="Weltrade"
            width={34}
            height={34}
            className="h-7 w-7 rounded-md sm:h-[34px] sm:w-[34px]"
          />
        </div>
        <div>
          <p className="text-[11px] font-bold text-[#18143B] sm:text-xs">
            Weltrade VIP Unlocked
          </p>
          <p className="text-[10px] font-medium text-[#524E70] sm:text-[11px]">
            0% Spread Markup •{" "}
            <span className="font-bold text-emerald-600">Free Access</span>
          </p>
        </div>
      </div>
    </div>
  );
}
