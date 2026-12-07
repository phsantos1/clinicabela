import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { CLINIC_INFO } from "../content/clinic";
import { ensureGsapRegistered } from "../motion/gsapRegistry";
import { MagneticButton } from "./MagneticButton";

interface WellnessProps {
  onOpenBooking: (treatmentName?: string) => void;
}

export const Wellness: React.FC<WellnessProps> = ({ onOpenBooking }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const { gsap } = ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const primaryPhoto = el.querySelector("[data-wellness-primary]");
        const accentPhoto = el.querySelector("[data-wellness-accent]");
        const titleLines = el.querySelectorAll("[data-wellness-line]");

        if (titleLines.length > 0) {
          gsap.from(titleLines, {
            yPercent: 100,
            duration: 0.9,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          });
        }

        if (primaryPhoto) {
          gsap.from(primaryPhoto, {
            clipPath: "inset(0% 0% 14% 0%)",
            scale: 1.05,
            duration: 1.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: primaryPhoto,
              start: "top 92%",
              once: true,
            },
          });
        }

        if (accentPhoto) {
          gsap.to(accentPhoto, {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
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
      id="bem-estar"
      aria-labelledby="wellness-title"
      className="relative bg-[#E9D0DF] text-[#251C23] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Editorial copy + confirmed wellness rows */}
          <div className="lg:col-span-6">
            <p className="text-xs tracking-[0.18em] uppercase text-[#64133F]/80 font-medium mb-5">
              Bem-estar e pausa
            </p>
            <h2
              id="wellness-title"
              className="font-display text-[#64133F] text-[clamp(2.6rem,5.5vw,5rem)] leading-[0.98] tracking-[-0.02em] font-normal mb-7"
            >
              <span className="block overflow-hidden pb-1">
                <span data-wellness-line className="block">
                  Um momento
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span
                  data-wellness-line
                  className="block bela-signature-italic text-[#9B165C]"
                >
                  para você.
                </span>
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[#251C23]/85 leading-[1.7] max-w-xl mb-10">
              Entre protocolos faciais, cuidados corporais e sessões de
              relaxamento, a Clínica Bela convida você a desacelerar e viver o
              autocuidado com atenção personalizada em Formiga.
            </p>

            {/* Verified wellness & body care rows from the official catalogue */}
            <div className="divide-y divide-[#64133F]/15 border-t border-b border-[#64133F]/15 mb-9">
              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl text-[#251C23]">
                    Massagem relaxante
                  </h3>
                  <p className="text-xs text-[#5D4352] mt-0.5">
                    Cuidado de relaxamento corporal presente no catálogo oficial
                  </p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-sm font-semibold tabular-nums text-[#64133F]">
                    R$ 95,00
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenBooking("Massagem relaxante")}
                    className="text-xs font-medium text-[#64133F] hover:text-[#9B165C] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    Consultar
                  </button>
                </div>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl text-[#251C23]">
                    Drenagem Linfática
                  </h3>
                  <p className="text-xs text-[#5D4352] mt-0.5">
                    Técnica corporal manual listada no catálogo oficial da clínica
                  </p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-sm font-semibold tabular-nums text-[#64133F]">
                    R$ 95,00
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenBooking("Drenagem Linfática")}
                    className="text-xs font-medium text-[#64133F] hover:text-[#9B165C] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    Consultar
                  </button>
                </div>
              </div>
            </div>

            <MagneticButton
              label="Agendar momento de cuidado"
              variant="plum"
              onClick={() => onOpenBooking("Massagem relaxante")}
            />
          </div>

          {/* Right: Calm editorial portrait + real welcoming reception */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-start">
              <div className="col-span-9 sm:col-span-8 overflow-hidden bg-[#FAF7F5] p-2">
                <img
                  data-wellness-primary
                  src={CLINIC_INFO.assets.beautyEditorial}
                  alt="Imagem editorial conceitual evocando leveza, calma e autocuidado"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover"
                />
              </div>

              <div
                data-wellness-accent
                className="col-span-6 col-start-7 sm:col-span-5 sm:col-start-8 -mt-12 sm:mt-16 overflow-hidden bg-[#FAF7F5] p-2 shadow-lg shadow-[#64133F]/10"
              >
                <img
                  src={CLINIC_INFO.assets.ownerPhoto}
                  alt="Raquel acolhendo clientes na recepção oficial da Clínica Bela"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full aspect-square object-cover object-top"
                />
              </div>
            </div>
            <p className="mt-4 text-[11px] text-[#5D4352] text-right">
              Imagem conceitual da campanha e fotografia real da recepção Clínica Bela.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
