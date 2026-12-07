import React, { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { BelaBrandMark } from "./BelaBrandMark";

interface HeaderProps {
  onOpenBooking: (treatmentName?: string) => void;
  onOpenMobileMenu: () => void;
  mobileMenuTriggerRef: React.RefObject<HTMLButtonElement | null>;
}

const NAV_LINKS = [
  { label: "A clínica", href: "#clinica" },
  { label: "Cuidados", href: "#cuidados" },
  { label: "Bem-estar", href: "#bem-estar" },
  { label: "Contato", href: "#contato" },
] as const;

export const Header: React.FC<HeaderProps> = ({
  onOpenBooking,
  onOpenMobileMenu,
  mobileMenuTriggerRef,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[#251C23]/94 backdrop-blur-md border-b bela-hairline-dark"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 h-18 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#inicio"
          aria-label="Clínica Bela — voltar ao início"
          className="inline-flex items-center whitespace-nowrap shrink-0"
        >
          <BelaBrandMark tone="light" />
        </a>

        {/* Zone 2: Four concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#FAF7F5]/88"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#E9D0DF] transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#E9D0DF] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu button on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking("Avaliação geral")}
            className="px-5 py-2.5 text-xs sm:text-sm font-medium rounded-full bg-[#FAF7F5] text-[#251C23] hover:bg-[#E9D0DF] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            Agendar
          </button>

          <button
            ref={mobileMenuTriggerRef}
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Abrir menu de navegação"
            className="md:hidden w-11 h-11 inline-flex items-center justify-center rounded-full border border-[#FAF7F5]/25 text-[#FAF7F5] hover:bg-[#FAF7F5]/10 transition-colors cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};
