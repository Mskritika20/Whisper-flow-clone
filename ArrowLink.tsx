import React from "react";

interface ArrowLinkProps {
  href?: string;
  label: string;
  className?: string;
  onClick?: () => void;
}

export function ArrowLink({
  href = "#download",
  label,
  className = "",
  onClick,
}: ArrowLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-1.5 font-sans-ui font-semibold text-[15px] tracking-[-0.01em] transition-opacity hover:opacity-80 ${className}`}
    >
      <span className="underline decoration-current/35 underline-offset-4 group-hover:decoration-current transition-colors duration-200">
        {label}
      </span>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
        aria-hidden="true"
      >
        <path
          d="M6 3.5L10.5 8L6 12.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}
