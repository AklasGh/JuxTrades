"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface PartnerCodeCopyProps {
  code?: string;
}

export function PartnerCodeCopy({ code = "73649" }: PartnerCodeCopyProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in non-secure context
    }
  };

  return (
    <div className="inline-flex items-center gap-4 rounded-full border border-[#4F35F3] bg-white px-5 py-3 shadow-xs">
      <div className="flex items-center gap-2.5 text-base">
        <span className="font-medium text-[#6E6A8D]">Partner Code:</span>
        <code className="font-mono text-base font-bold tracking-wide text-[#4F35F3]">
          {code}
        </code>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F7F8FA] px-3.5 py-1.5 text-sm font-semibold text-[#18143B] transition-colors hover:bg-slate-200/70"
        aria-label="Copy partner code"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-[#4F35F3]" />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 text-[#6E6A8D]" />
            Copy
          </>
        )}
      </button>
    </div>
  );
}
