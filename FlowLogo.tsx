import React from "react";

interface FlowLogoProps {
  className?: string;
  color?: string;
  showWordmark?: boolean;
  size?: "sm" | "md";
}

export function FlowLogo({
  className = "",
  color = "#1A1A1A",
  showWordmark = true,
  size = "md",
}: FlowLogoProps) {
  const scale = size === "sm" ? "h-5" : "h-6";

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 28 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${scale} w-auto shrink-0`}
        aria-hidden="true"
      >
        <rect x="2" y="7" width="3.2" height="10" rx="1.6" fill={color} />
        <rect x="7.5" y="2" width="3.2" height="20" rx="1.6" fill={color} />
        <rect x="13" y="5" width="3.2" height="14" rx="1.6" fill={color} />
        <rect x="18.5" y="1" width="3.2" height="22" rx="1.6" fill={color} />
        <rect x="24" y="6.5" width="3.2" height="11" rx="1.6" fill={color} />
      </svg>
      {showWordmark && (
        <span
          className="font-sans-ui font-bold tracking-[-0.03em] text-[20px] leading-none"
          style={{ color }}
        >
          Flow
        </span>
      )}
    </span>
  );
}

export function FlowMonumentalWordmark({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 1240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto select-none ${className}`}
      role="img"
      aria-label="Wispr Flow wordmark"
    >
      {/* Monumental waveform glyph */}
      <g fill="#141414">
        <rect x="12" y="72" width="26" height="96" rx="13" />
        <rect x="54" y="24" width="26" height="192" rx="13" />
        <rect x="96" y="52" width="26" height="136" rx="13" />
        <rect x="138" y="16" width="26" height="208" rx="13" />
        <rect x="180" y="66" width="26" height="108" rx="13" />
      </g>
      {/* Monumental "Flow" geometric wordmark */}
      <text
        x="248"
        y="196"
        fill="#141414"
        fontFamily="var(--font-sans), Figtree, sans-serif"
        fontWeight="700"
        fontSize="218"
        letterSpacing="-0.045em"
      >
        Flow
      </text>
    </svg>
  );
}
