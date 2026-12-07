import React, { useRef, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { ensureGsapRegistered } from "../motion/gsapRegistry";

interface MagneticButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: "light" | "plum" | "outline-light" | "outline-plum";
  className?: string;
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  label,
  onClick,
  href,
  target,
  rel,
  variant = "light",
  className = "",
  ariaLabel,
}) => {
  const innerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = innerRef.current;
    if (!el || typeof window === "undefined") return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    const { gsap } = ensureGsapRegistered();
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

    const parent = el.parentElement;
    if (!parent) return;

    const handleMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(relX * 10);
      yTo(relY * 8);
    };

    const handleLeave = () => {
      xTo(0);
      yTo(0);
    };

    parent.addEventListener("pointermove", handleMove);
    parent.addEventListener("pointerleave", handleLeave);

    return () => {
      parent.removeEventListener("pointermove", handleMove);
      parent.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  const styles = {
    light:
      "bg-[#FAF7F5] text-[#251C23] hover:bg-[#E9D0DF] border border-transparent",
    plum:
      "bg-[#64133F] text-[#FAF7F5] hover:bg-[#9B165C] border border-transparent",
    "outline-light":
      "bg-transparent text-[#FAF7F5] border border-[#FAF7F5]/35 hover:border-[#FAF7F5] hover:bg-[#FAF7F5]/10",
    "outline-plum":
      "bg-transparent text-[#64133F] border border-[#64133F]/30 hover:border-[#64133F] hover:bg-[#64133F]/5",
  }[variant];

  const circleStyles = {
    light: "bg-[#64133F] text-[#FAF7F5] group-hover:bg-[#9B165C]",
    plum: "bg-[#FAF7F5]/15 text-[#FAF7F5] group-hover:bg-[#FAF7F5]/25",
    "outline-light": "bg-[#FAF7F5] text-[#251C23]",
    "outline-plum": "bg-[#64133F] text-[#FAF7F5]",
  }[variant];

  const content = (
    <span
      ref={innerRef}
      className={`inline-flex items-center gap-3.5 pl-6 pr-2 py-2 rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 will-change-transform ${styles}`}
    >
      <span className="text-sm font-medium tracking-[0.01em] whitespace-nowrap shrink-0">
        {label}
      </span>
      <span
        className={`w-9 h-9 rounded-full inline-flex items-center justify-center transition-transform duration-200 group-hover:rotate-12 shrink-0 ${circleStyles}`}
        aria-hidden="true"
      >
        <ArrowUpRight className="w-4 h-4" />
      </span>
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel || label}
        className={`group inline-flex items-center active:scale-[0.98] transition-transform duration-150 ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel || label}
      className={`group inline-flex items-center cursor-pointer active:scale-[0.98] transition-transform duration-150 ${className}`}
    >
      {content}
    </button>
  );
};
