import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { CLINIC_INFO } from "../content/clinic";
import { ensureGsapRegistered } from "../motion/gsapRegistry";
import { BelaBrandMark } from "./BelaBrandMark";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: (treatmentName?: string) => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

const MOBILE_LINKS = [
  { label: "A clínica", href: "#clinica" },
  { label: "Cuidados", href: "#cuidados" },
  { label: "Bem-estar", href: "#bem-estar" },
  { label: "Galeria", href: "#galeria" },
  { label: "Perguntas", href: "#faq" },
  { label: "Contato", href: "#contato" },
] as const;

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  onOpenBooking,
  returnFocusRef,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && containerRef.current) {
        const focusables = containerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  useGSAP(
    () => {
      if (!isOpen || !containerRef.current) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const { gsap } = ensureGsapRegistered();
      const links = containerRef.current.querySelectorAll("[data-mobile-link]");

      gsap.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: "power2.out" }
      );

      if (links.length > 0) {
        gsap.from(links, {
          y: 26,
          opacity: 0,
          duration: 0.45,
          stagger: 0.055,
          ease: "power3.out",
          delay: 0.08,
        });
      }
    },
    { dependencies: [isOpen], scope: containerRef }
  );

  if (!isOpen) return null;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navegação"
      className="fixed inset-0 z-50 bg-[#64133F] text-[#FAF7F5] flex flex-col justify-between px-6 py-6 overflow-y-auto"
    >
      <div className="flex items-center justify-between">
        <BelaBrandMark tone="light" />
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar menu"
          className="w-11 h-11 rounded-full border border-[#FAF7F5]/30 inline-flex items-center justify-center text-[#FAF7F5] hover:bg-[#FAF7F5]/10 cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Links do menu" className="my-10 flex flex-col gap-3">
        {MOBILE_LINKS.map((item, idx) => (
          <a
            key={item.href}
            href={item.href}
            onClick={onClose}
            data-mobile-link
            className="flex items-baseline gap-4 py-2 border-b border-[#FAF7F5]/12 font-display text-4xl text-[#FAF7F5] hover:text-[#E9D0DF] transition-colors"
          >
            <span className="text-xs font-sans tabular-nums text-[#219E95]">
              0{idx + 1}.
            </span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="space-y-4 pt-4">
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenBooking("Avaliação geral");
          }}
          className="w-full py-3.5 px-6 rounded-full bg-[#FAF7F5] text-[#251C23] text-sm font-semibold hover:bg-[#E9D0DF] transition-colors cursor-pointer"
        >
          Agende sua avaliação
        </button>
        <p className="text-xs text-[#E9D0DF]/80 text-center">
          {CLINIC_INFO.neighborhoodDisplay} · {CLINIC_INFO.socials.instagramHandle}
        </p>
      </div>
    </div>
  );
};
