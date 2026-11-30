"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronRight } from "lucide-react";

const navLinks = [
  { label: "Why Join", id: "why-join", href: "/#why-join" },
  { label: "3-Step Setup", id: "setup", href: "/#setup" },
  { label: "Existing Users", id: "existing-users", href: "/#existing-users" },
  { label: "FAQ", id: "faq", href: "/#faq" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const handleSectionClick = (
    e: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    setMobileOpen(false);
    if (pathname === "/") {
      const target = document.getElementById(sectionId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `/#${sectionId}`);
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border border-[#4F35F3] bg-white/95 px-4 shadow-xs backdrop-blur-md sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3A55F7] transition-transform group-hover:scale-105">
            <Image
              src="/logos/favikon.png"
              alt="Juxtrades"
              width={24}
              height={24}
              className="rounded-full"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-[#18143B] leading-none">
              Juxtrades
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#6E6A8D]">
              Weltrade Partner
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => handleSectionClick(e, link.id)}
              className="text-base font-medium text-[#524E70] transition-colors hover:text-[#18143B]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-2.5">
          <a
            href="https://t.me/JuxTradeHub"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-[#4F35F3] bg-white px-4.5 py-2 text-sm font-semibold text-[#18143B] transition-colors hover:bg-slate-50"
          >
            Join Free Telegram
            <ChevronRight className="h-4 w-4 text-[#6E6A8D]" />
          </a>
          <Link
            href="/#setup"
            onClick={(e) => handleSectionClick(e, "setup")}
            className="inline-flex items-center gap-1 rounded-full bg-[#4F35F3] px-4.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#432CE2]"
          >
            Join Premium Telegram
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-2 text-[#524E70] transition-colors hover:bg-slate-50 hover:text-[#18143B] md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`absolute inset-x-4 top-full z-50 mx-auto mt-2 max-w-6xl origin-top rounded-2xl border border-[#4F35F3]/30 bg-white p-4 shadow-[0_18px_42px_-12px_rgba(79,53,243,0.22)] transition-all duration-200 ease-out sm:inset-x-6 md:hidden ${
          mobileOpen
            ? "visible pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "invisible pointer-events-none -translate-y-2 scale-[0.98] opacity-0"
        }`}
      >
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionClick(e, link.id)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[#343054] transition-colors hover:bg-slate-50 hover:text-[#18143B]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
            <a
              href="https://t.me/JuxTradeHub"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#4F35F3] bg-white px-4 py-2.5 text-sm font-semibold text-[#18143B] transition-colors hover:bg-slate-50"
            >
              Join Free Telegram
              <ChevronRight className="h-4 w-4 text-[#6E6A8D]" />
            </a>
            <Link
              href="/#setup"
              onClick={(e) => handleSectionClick(e, "setup")}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#4F35F3] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#432CE2]"
            >
              Join Premium Telegram
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
    </header>
  );
}
