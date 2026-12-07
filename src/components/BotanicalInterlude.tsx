import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { CLINIC_INFO } from "../content/clinic";
import { ensureGsapRegistered } from "../motion/gsapRegistry";
import { LotusMotion } from "./LotusMotion";

export const BotanicalInterlude: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const { gsap } = ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const bgImg = el.querySelector("[data-interlude-bg]");
        const petals = el.querySelectorAll("[data-lotus-petal^='c-']");
        const phrase = el.querySelectorAll("[data-interlude-word]");

        if (bgImg) {
          gsap.fromTo(
            bgImg,
            { scale: 1.09 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (petals.length > 0) {
          gsap.from(petals, {
            scale: 0.78,
            duration: 1.2,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          });
        }

        if (phrase.length > 0) {
          gsap.from(phrase, {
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
      aria-label="Interlúdio botânico The Bloom Experience"
      className="relative w-full min-h-[62svh] sm:min-h-[70svh] flex items-center justify-center overflow-hidden bg-[#460B2B] text-[#FAF7F5]"
    >
      <img
        data-interlude-bg
        src={CLINIC_INFO.assets.silkBackground}
        alt="Textura conceitual de seda bordô e magenta"
        referrerPolicy="no-referrer"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#251C23]/48"
      />

      {/* Lotus Motion SVG motif */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center opacity-70 pointer-events-none"
      >
        <LotusMotion
          variant="interlude"
          className="w-[85vw] max-w-[680px] h-auto"
        />
      </div>

      <div className="relative z-10 text-center px-6 py-20 max-w-4xl mx-auto">
        <p className="text-xs tracking-[0.22em] uppercase text-[#E9D0DF] mb-6">
          Estética Avançada e Bem-Estar
        </p>
        <h2 className="font-display text-[clamp(2.9rem,8vw,6.8rem)] leading-[0.95] tracking-[-0.025em] font-normal">
          <span className="block overflow-hidden pb-1">
            <span data-interlude-word className="block">
              Sua beleza.
            </span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span
              data-interlude-word
              className="block bela-signature-italic text-[#E9D0DF]"
            >
              Sua essência.
            </span>
          </span>
        </h2>
      </div>
    </section>
  );
};
