"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import {
  ChevronRight,
  CheckCircle2,
  ExternalLink,
  FileDown,
} from "lucide-react";
import { PartnerCodeCopy } from "./PartnerCodeCopy";
import { SignalArrowIcon } from "./HeroShowcase";

// Replace with your official Weltrade partner registration URL
const PARTNER_LINK = "https://track.gowt.me/visit/?bta=73649&brand=weltrade";

export function SetupSteps() {
  const [clientId, setClientId] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!clientId.trim() || !email.trim() || !contact.trim() || !agreed) return;
    setSubmitted(true);
  };

  return (
    <section
      id="setup"
      className="border-t border-[#DDE1F0]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center rounded-full border border-[#4F35F3] bg-white px-5 py-2 text-base font-bold tracking-wide text-[#4F35F3] sm:text-lg">
            <span>Step-by-Step Local Guide</span>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#18143B] sm:text-4xl">
            Unlock Your VIP Telegram Invite in{" "}
            <span className="text-[#4F35F3]">3 Easy Steps</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#524E70] sm:text-lg">
            Takes less than 3 minutes to register. Once Weltrade updates our
            daily partner list, we send your private VIP invite straight to your
            Telegram.
          </p>
        </div>

        {/* Steps 1 & 2 */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Step 1 */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#4F35F3] bg-white p-7 shadow-[0_18px_42px_-12px_rgba(79,53,243,0.22)]">
            <div>
              <div className="flex items-center justify-between">
                <Image
                  src="/icons/step-register-3d.jpg"
                  alt="Register with Partner Code 73649"
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-xl object-contain"
                />
                <span className="font-mono text-xs font-bold tracking-wider text-[#8C88A8]">
                  STEP 01
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#18143B]">
                Register With Partner Code{" "}
                <span className="font-mono text-[#4F35F3]">73649</span>
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#524E70]">
                Click our official partner button below to open the Weltrade
                registration page. Make sure{" "}
                <code className="rounded bg-[#F7F8FA] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#4F35F3]">
                  73649
                </code>{" "}
                is pasted into the Partner Code box before submitting, and
                register using the exact same full name shown on your Ghana Card
                or Passport and MoMo/Bank account.
              </p>
            </div>

            <div className="mt-6 flex flex-col items-start gap-3 border-t border-slate-100 pt-5">
              <PartnerCodeCopy code="73649" />
              <a
                href={PARTNER_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4F35F3] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#432CE2]"
              >
                Open Official Weltrade Account
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#4F35F3] bg-white p-7 shadow-[0_18px_42px_-12px_rgba(79,53,243,0.22)]">
            <div>
              <div className="flex items-center justify-between">
                <Image
                  src="/icons/step-wallet-3d.jpg"
                  alt="Verify profile and open your MT5 account"
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-xl object-contain"
                />
                <span className="font-mono text-xs font-bold tracking-wider text-[#8C88A8]">
                  STEP 02
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#18143B]">
                Verify Profile &amp; Open Your MT5 Account
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#524E70]">
                Confirm your email and SMS code inside your Weltrade dashboard.
                Open a <span className="font-semibold text-[#4F35F3]">SyntX</span>{" "}
                (for 24/7 synthetic indices) or{" "}
                <span className="font-semibold text-[#4F35F3]">Pro / Micro</span>{" "}
                trading account on MT5, and fund your account directly inside
                Weltrade using Mobile Money, Card, or Crypto.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-[#F7F8FA] px-4 py-3 text-xs text-[#524E70]">
              <span className="font-semibold text-[#18143B]">
                Minimum recommended balance:
              </span>{" "}
              <span className="font-mono font-bold text-[#4F35F3]">$[XX]</span>{" "}
              to follow VIP signals safely.
            </div>
          </div>
        </div>

        {/* Step 3: Embedded Form Box */}
        <div className="mt-8 rounded-2xl border border-[#4F35F3] bg-white p-7 shadow-[0_18px_42px_-12px_rgba(79,53,243,0.22)] sm:p-9">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <Image
                  src="/icons/step-submit-3d.jpg"
                  alt="Submit your Client ID"
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-xl object-contain"
                />
                <span className="font-mono text-xs font-bold tracking-wider text-[#8C88A8]">
                  STEP 03
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-bold text-[#18143B]">
                Submit Your Client ID Below
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#524E70]">
                Copy your Weltrade Client ID from the top corner of your
                Weltrade dashboard and submit it below.
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F7F8FA] px-3.5 py-2.5 text-xs font-medium text-[#343054]">
                <SignalArrowIcon className="h-4 w-4" />
                <span>We never ask for your password or ID documents.</span>
              </div>
            </div>

            {/* Right Form / Confirmation */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-6 sm:p-7">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#4F35F3] text-white">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-[#18143B]">
                        Submitted!
                      </h4>
                      <p className="mt-1.5 text-base leading-relaxed text-[#524E70]">
                        Download your Free MT5 &amp; SyntX Quick-Start Guide{" "}
                        <a
                          href="#setup-pdf"
                          className="inline-flex items-center gap-1 font-semibold text-[#4F35F3] underline underline-offset-2 hover:text-[#432CE2]"
                        >
                          <FileDown className="h-3.5 w-3.5" />
                          Here
                        </a>
                        . We check our official Weltrade partner list
                        daily—expect your private VIP Telegram link in your
                        messages within 24 hours!
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setClientId("");
                          setEmail("");
                          setContact("");
                          setAgreed(false);
                        }}
                        className="mt-4 text-xs font-semibold text-[#6E6A8D] underline hover:text-[#18143B]"
                      >
                        Submit another Client ID
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  suppressHydrationWarning
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="weltrade-client-id"
                        className="block text-base font-semibold text-[#343054]"
                      >
                        Weltrade Client ID
                      </label>
                      <input
                        id="weltrade-client-id"
                        type="text"
                        required
                        suppressHydrationWarning
                        value={clientId}
                        onChange={(e) => setClientId(e.target.value)}
                        placeholder="e.g., 12345678"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7F8FA] px-3.5 py-2.5 text-base text-[#18143B] placeholder:text-[#8C88A8] focus:border-[#4F35F3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F35F3]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="weltrade-email"
                        className="block text-base font-semibold text-[#343054]"
                      >
                        Email Used on Weltrade
                      </label>
                      <input
                        id="weltrade-email"
                        type="email"
                        required
                        suppressHydrationWarning
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7F8FA] px-3.5 py-2.5 text-base text-[#18143B] placeholder:text-[#8C88A8] focus:border-[#4F35F3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F35F3]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="telegram-whatsapp"
                      className="block text-base font-semibold text-[#343054]"
                    >
                      Your Telegram Username (with @) or WhatsApp Number
                    </label>
                    <input
                      id="telegram-whatsapp"
                      type="text"
                      required
                      suppressHydrationWarning
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="@username / 024XXXXXXX"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7F8FA] px-3.5 py-2.5 text-base text-[#18143B] placeholder:text-[#8C88A8] focus:border-[#4F35F3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F35F3]/15"
                    />
                  </div>

                  <label
                    suppressHydrationWarning
                    className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs leading-relaxed text-[#524E70]"
                  >
                    <input
                      type="checkbox"
                      required
                      suppressHydrationWarning
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#4F35F3]"
                    />
                    <span>
                      I registered (or requested transfer) under code{" "}
                      <code className="font-mono font-semibold text-[#4F35F3]">
                        73649
                      </code>{" "}
                      and understand trading involves risk.
                    </span>
                  </label>

                  <button
                    type="submit"
                    suppressHydrationWarning
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#4F35F3] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#432CE2]"
                  >
                    Submit Client ID &amp; Get Free Setup PDF
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
