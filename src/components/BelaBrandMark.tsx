import React from "react";

interface BelaBrandMarkProps {
  tone?: "light" | "dark";
  showLotus?: boolean;
  className?: string;
}

/**
 * Clean vector brand lockup faithful to the Clínica Bela lotus emblem
 * (5 magenta petals + 4 turquoise accent petals) and serif wordmark.
 */
export const BelaBrandMark: React.FC<BelaBrandMarkProps> = ({
  tone = "light",
  showLotus = true,
  className = "",
}) => {
  const textColor = tone === "light" ? "text-[#FAF7F5]" : "text-[#64133F]";
  const primaryPetal = tone === "light" ? "#D24D91" : "#7C1452";
  const accentTeal = "#219E95";

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      {showLotus && (
        <svg
          width="32"
          height="22"
          viewBox="0 0 64 42"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          {/* Turquoise outer accents matching the original logo */}
          <path
            d="M14 25C9.5 18 7.5 13 9 8.5C14 10.5 18 15 20.5 22.5Z"
            fill={accentTeal}
          />
          <path
            d="M22.5 19C19.5 11.5 19 6 22 2.5C26 5.5 28.5 11 29 18.5Z"
            fill={accentTeal}
          />
          <path
            d="M41.5 19C44.5 11.5 45 6 42 2.5C38 5.5 35.5 11 35 18.5Z"
            fill={accentTeal}
          />
          <path
            d="M50 25C54.5 18 56.5 13 55 8.5C50 10.5 46 15 43.5 22.5Z"
            fill={accentTeal}
          />
          {/* Five primary magenta petals */}
          <path
            d="M32 37C27.5 27.5 26 14 32 3C38 14 36.5 27.5 32 37Z"
            fill={primaryPetal}
          />
          <path
            d="M29.5 37.5C21 31 15 20 15.5 9.5C23.5 13 28.5 23 29.5 37.5Z"
            fill={primaryPetal}
          />
          <path
            d="M34.5 37.5C43 31 49 20 48.5 9.5C40.5 13 35.5 23 34.5 37.5Z"
            fill={primaryPetal}
          />
          <path
            d="M27.5 38.5C17 37 8 30.5 5 22.5C14 22.5 22.5 28 27.5 38.5Z"
            fill={primaryPetal}
          />
          <path
            d="M36.5 38.5C47 37 56 30.5 59 22.5C50 22.5 41.5 28 36.5 38.5Z"
            fill={primaryPetal}
          />
        </svg>
      )}
      <span
        className={`font-display text-xl sm:text-[1.4rem] tracking-[-0.015em] font-medium leading-none ${textColor}`}
      >
        Clínica Bela
      </span>
    </span>
  );
};
