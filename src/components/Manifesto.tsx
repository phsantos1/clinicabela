import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { CLINIC_INFO } from "../content/clinic";
import { ensureGsapRegistered } from "../motion/gsapRegistry";

export const Manifesto: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const { gsap } = ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const line = el.querySelector("[data-manifesto-line]");
        const headingLines = el.querySelectorAll("[data-manifesto-heading]");
        const mainImg = el.querySelector("[data-manifesto-main-img]");
        const secondaryImg = el.querySelector("[data-manifesto-secondary-img]");

        if (line) {
          gsap.from(line, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          });
        }

        if (headingLines.length > 0) {
          gsap.from(headingLines, {
            yPercent: 100,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        }

        if (mainImg) {
          gsap.from(mainImg, {
            clipPath: "inset(14% 0% 0% 0%)",
            scale: 1.05,
            duration: 1.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: mainImg,
              start: "top 92%",
              once: true,
            },
          });
        }

        if (secondaryImg) {
          gsap.to(secondaryImg, {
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
      id="manifesto"
      aria-labelledby="manifesto-title"
      className="relative bg-[#FAF7F5] text-[#251C23] py-20 sm:py-28 lg:py-36 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14">
        <div
          data-manifesto-line
          className="w-full h-px bg-[#64133F]/20 mb-10 sm:mb-14"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left editorial headline & prose */}
          <div className="lg:col-span-6 lg:pr-8">
            <p className="text-xs tracking-[0.18em] uppercase text-[#85526E] font-medium mb-6">
              Essência e propósito
            </p>

            <h2
              id="manifesto-title"
              className="font-display text-[#64133F] text-[clamp(2.7rem,5.8vw,5.4rem)] leading-[0.96] tracking-[-0.02em] font-normal mb-8"
            >
              <span className="block overflow-hidden pb-1">
                <span data-manifesto-heading className="block">
                  O cuidado começa
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span
                  data-manifesto-heading
                  className="block bela-signature-italic text-[#9B165C]"
                >
                  em você.
                </span>
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[#251C23]/85 leading-[1.7] max-w-xl mb-8">
              A Clínica Bela reúne estética avançada e bem-estar em uma proposta de
              cuidado que valoriza a beleza e a individualidade. Cada atendimento
              nasce da escuta, da atenção aos detalhes e do respeito ao seu momento.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#5D4352] pt-5 border-t bela-hairline-light">
              <span>Formiga, Minas Gerais</span>
              <span aria-hidden="true">·</span>
              <span>Estética Avançada e Bem-Estar</span>
              <span aria-hidden="true">·</span>
              <span>Atendimento humanizado</span>
            </div>
          </div>

          {/* Right asymmetric pairing: editorial beauty portrait + warm real reception photo */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-8 relative overflow-hidden bg-[#E9D0DF]/40">
                <img
                  data-manifesto-main-img
                  src={CLINIC_INFO.assets.beautyEditorial}
                  alt="Retrato editorial conceitual em luz natural e tons de rosa suave"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  width={900}
                  height={1200}
                  className="w-full aspect-[3/4] object-cover"
                />
              </div>

              <div
                data-manifesto-secondary-img
                className="col-span-6 col-start-7 -mt-24 sm:-mt-32 relative z-10 bg-[#FAF7F5] p-2 shadow-lg shadow-[#64133F]/10"
              >
                <img
                  src={CLINIC_INFO.assets.ownerPhoto}
                  alt="Raquel na recepção oficial da Clínica Bela em Formiga"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  width={960}
                  height={960}
                  className="w-full aspect-[4/4] object-cover object-top"
                />
              </div>
            </div>

            <p className="mt-4 text-[11px] text-[#5D4352]/85 text-right">
              Retrato conceitual da campanha e fotografia real da recepção Clínica Bela.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
