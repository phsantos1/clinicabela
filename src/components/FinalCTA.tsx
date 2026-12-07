import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { CLINIC_INFO } from "../content/clinic";
import { ensureGsapRegistered } from "../motion/gsapRegistry";
import { LotusMotion } from "./LotusMotion";
import { MagneticButton } from "./MagneticButton";

interface FinalCTAProps {
  onOpenBooking: (treatmentName?: string) => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenBooking }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const { gsap } = ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const bg = el.querySelector("[data-final-bg]");
        const petals = el.querySelectorAll("[data-lotus-petal^='c-']");
        const words = el.querySelectorAll("[data-final-line]");

        if (bg) {
          gsap.fromTo(
            bg,
            { scale: 1.08 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom bottom",
                scrub: true,
              },
            }
          );
        }

        if (petals.length > 0) {
          gsap.from(petals, {
            scale: 0.76,
            duration: 1.25,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          });
        }

        if (words.length > 0) {
          gsap.from(words, {
            yPercent: 100,
            duration: 0.9,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          });
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="final-cta-title"
      className="relative min-h-[78svh] w-full overflow-hidden bg-[#2A0B1C] text-[#FAF7F5] flex items-center"
    >
      <img
        data-final-bg
        src={CLINIC_INFO.assets.finalCta}
        alt="Flor de lótus bordô com gotas de orvalho sobre seda magenta — campanha The Bloom Experience"
        referrerPolicy="no-referrer"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-right"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#251C23] via-[#251C23]/82 via-[45%] to-transparent"
      />

      <div
        aria-hidden="true"
        className="hidden md:block absolute right-8 bottom-0 w-[44vw] max-w-[540px] opacity-45 pointer-events-none"
      >
        <LotusMotion variant="closing" className="w-full h-auto" />
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto w-full px-6 sm:px-10 lg:px-14 py-24">
        <div className="max-w-[600px]">
          <p className="text-xs tracking-[0.2em] uppercase text-[#E9D0DF] font-medium mb-6">
            {CLINIC_INFO.conceptTitle}
          </p>

          <h2
            id="final-cta-title"
            className="font-display text-[clamp(2.8rem,7vw,6.2rem)] leading-[0.95] tracking-[-0.025em] font-normal mb-6"
          >
            <span className="block overflow-hidden pb-1">
              <span data-final-line className="block">
                Floresça
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span
                data-final-line
                className="block bela-signature-italic text-[#E9D0DF]"
              >
                do seu jeito.
              </span>
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#FAF7F5]/82 leading-relaxed max-w-md mb-9">
            Conheça os cuidados da Clínica Bela e encontre seu próximo momento de
            bem-estar.
          </p>

          <MagneticButton
            label="Agende sua avaliação"
            variant="light"
            onClick={() => onOpenBooking("Avaliação geral")}
          />
        </div>
      </div>
    </section>
  );
};
