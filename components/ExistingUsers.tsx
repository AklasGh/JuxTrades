"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { SectionLink } from "./SectionLink";

const EMAIL_SUBJECT = "Partner Transfer Request – Client ID [Your Client ID]";
const EMAIL_BODY =
  "Hello Weltrade Support, please place my profile (Client ID: [Your Client ID]) under Partner Code 73649. Thank you.";

export function ExistingUsers() {
  const [copied, setCopied] = useState(false);

  const handleCopyTemplate = async () => {
    const fullTemplate = `To: info@weltrade.com\nSubject: ${EMAIL_SUBJECT}\n\n${EMAIL_BODY}`;
    try {
      await navigator.clipboard.writeText(fullTemplate);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in non-secure context
    }
  };

  const mailtoHref = `mailto:info@weltrade.com?subject=${encodeURIComponent(
    EMAIL_SUBJECT
  )}&body=${encodeURIComponent(EMAIL_BODY)}`;

  return (
    <section
      id="existing-users"
      className="border-t border-[#DDE1F0]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center rounded-full border border-[#4F35F3] bg-white px-5 py-2 text-base font-bold tracking-wide text-[#4F35F3] sm:text-lg">
            <span>Existing Users</span>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#18143B] sm:text-4xl">
            Already Have a Weltrade Account?{" "}
            <span className="text-[#4F35F3]">Switch to Us in 60 Seconds.</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#524E70] sm:text-lg">
            You don&apos;t need to create a new email or re-verify your ID. If
            your account isn&apos;t linked to a partner, simply ask Weltrade
            Support to move your profile under our Partner Code:
          </p>
        </div>

        {/* Transfer Box */}
        <div className="mt-12 rounded-2xl border border-[#4F35F3] bg-white p-6 shadow-[0_18px_42px_-12px_rgba(79,53,243,0.22)] sm:p-8">
          <div className="space-y-6">
            {/* Instruction 1 */}
            <div className="flex items-start gap-3.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#4F35F3] font-mono text-xs font-bold text-white">
                1
              </span>
              <div className="flex-1">
                <p className="text-base leading-relaxed text-[#343054]">
                  Open your email (using the same email registered on Weltrade)
                  and send this exact message to{" "}
                  <a
                    href="mailto:info@weltrade.com"
                    className="font-semibold text-[#4F35F3] underline underline-offset-2 hover:text-[#432CE2]"
                  >
                    info@weltrade.com
                  </a>
                  :
                </p>

                {/* Email Template Card */}
                <div className="mt-4 overflow-hidden rounded-xl border border-[#4F35F3] bg-white shadow-[0_12px_30px_-10px_rgba(79,53,243,0.18)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#4F35F3]/15 bg-[#4F35F3]/[0.04] px-4 py-3">
                    <div className="flex items-center gap-2 text-sm text-[#524E70]">
                      <Mail className="h-4 w-4 text-[#4F35F3]" />
                      <span className="font-semibold text-[#18143B]">
                        Subject:
                      </span>
                      <span className="font-mono text-[#343054]">
                        {EMAIL_SUBJECT}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5">
                    <p className="font-mono text-sm leading-relaxed text-[#18143B]">
                      &ldquo;{EMAIL_BODY}&rdquo;
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyTemplate}
                        className="inline-flex items-center gap-2 rounded-full bg-[#4F35F3] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#432CE2]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Copied Email Template
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Email Template
                          </>
                        )}
                      </button>

                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#4F35F3] bg-white px-4 py-2 text-sm font-semibold text-[#18143B] transition-colors hover:bg-slate-50"
                      >
                        Open Email App
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#6E6A8D]" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Instruction 2 */}
            <div className="flex items-start gap-3.5 border-t border-slate-200/80 pt-6">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#4F35F3] font-mono text-xs font-bold text-white">
                2
              </span>
              <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-base leading-relaxed text-[#343054]">
                  Once Weltrade replies confirming the move, fill out Step 3
                  above with your Client ID to get your VIP Telegram link!
                </p>
                <SectionLink
                  sectionId="setup"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#4F35F3] bg-white px-4 py-2 text-sm font-semibold text-[#18143B] transition-colors hover:bg-slate-50"
                >
                  Go to Step 3 Form
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#6E6A8D]" />
                </SectionLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
