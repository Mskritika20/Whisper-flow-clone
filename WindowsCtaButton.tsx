"use client";

import React, { useState } from "react";

interface WindowsCtaButtonProps {
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function WindowsCtaButton({
  label = "Get started on Windows",
  size = "md",
  className = "",
}: WindowsCtaButtonProps) {
  const [downloaded, setDownloaded] = useState(false);

  const paddingClass =
    size === "sm"
      ? "px-3.5 py-2 text-[13px] rounded-[9px]"
      : size === "lg"
        ? "px-6 py-3.5 text-[16px] rounded-[11px]"
        : "px-5 py-3 text-[15px] rounded-[10px]";

  const handleClick = () => {
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`group relative inline-flex items-center justify-center gap-2.5 bg-[#F0D6FF] hover:bg-[#e8c3ff] active:translate-y-[1px] text-[#1A1A1A] border-[1.5px] border-[#1A1A1A] font-sans-ui font-semibold tracking-[-0.01em] transition-all duration-200 shadow-[0_2px_0_rgba(26,26,26,0.12)] hover:shadow-[0_4px_12px_rgba(240,214,255,0.45)] cursor-pointer ${paddingClass} ${className}`}
    >
      <svg
        viewBox="0 0 16 16"
        fill="currentColor"
        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <path d="M1 2.5L7.3 1.6V7.5H1V2.5ZM8.3 1.45L15 0.5V7.5H8.3V1.45ZM1 8.5H7.3V14.4L1 13.5V8.5ZM8.3 8.5H15V15.5L8.3 14.55V8.5Z" />
      </svg>
      <span>{downloaded ? "Preparing Windows installer…" : label}</span>
    </button>
  );
}
