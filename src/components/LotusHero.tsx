import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { CLINIC_INFO } from "../content/clinic";
import { ensureGsapRegistered } from "../motion/gsapRegistry";
import { LotusMotion } from "./LotusMotion";
import { MagneticButton } from "./MagneticButton";

interface LotusHeroProps {
  onOpenBooking: (treatmentName?: string) => void;
}

export const LotusHero: React.FC<LotusHeroProps> = ({ onOpenBooking }) => {
  const heroRef = useRef<HTMLElement>(null);
  const backLotusRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const frontLotusRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const heroEl = heroRef.current;
      if (!heroEl) return;

      const { gsap } = ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop:
            "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          isMobile:
            "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const conditions = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
            reduced: boolean;
          };

          if (conditions.reduced) return;

          const backPetals = heroEl.querySelectorAll("[data-lotus-petal^='bg-']");
          const frontPetals = heroEl.querySelectorAll("[data-lotus-petal^='fg-']");
          const headlineLines = heroEl.querySelectorAll("[data-hero-line]");
          const signatureFlourish = heroEl.querySelector<SVGPathElement>(
            "[data-hero-flourish]"
          );
          const fadeItems = heroEl.querySelectorAll("[data-hero-fade]");
          const frameLines = heroEl.querySelectorAll("[data-hero-rule]");

          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

          if (frameLines.length > 0) {
            tl.from(
              frameLines,
              {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 1.1,
                stagger: 0.1,
              },
              0.05
            );
          }

          if (backPetals.length > 0) {
            tl.from(
              backPetals,
              {
                scale: 0.65,
                opacity: 0,
                rotation: (i: number) => (i % 2 === 0 ? -10 : 10),
                duration: 1.5,
                stagger: 0.08,
              },
              0.08
            );
          }

          if (portraitWrapRef.current) {
            tl.from(
              portraitWrapRef.current,
              {
                opacity: 0,
                scale: 1.07,
                duration: 1.25,
                ease: "power2.out",
              },
              0.15
            );
          }

          if (headlineLines.length > 0) {
            tl.from(
              headlineLines,
              {
                yPercent: 112,
                opacity: 0,
                duration: 0.95,
                stagger: 0.15,
              },
              0.38
            );
          }

          if (signatureFlourish) {
            const length = signatureFlourish.getTotalLength();
            gsap.set(signatureFlourish, {
              strokeDasharray: length,
              strokeDashoffset: length,
            });
            tl.to(
              signatureFlourish,
              {
                strokeDashoffset: 0,
                duration: 1.0,
                ease: "power2.out",
              },
              0.78
            );
          }

          if (frontPetals.length > 0) {
            tl.from(
              frontPetals,
              {
                scale: 0.76,
                opacity: 0,
                rotation: -8,
                duration: 1.3,
                stagger: 0.1,
              },
              0.55
            );
          }

          if (fadeItems.length > 0) {
            tl.from(
              fadeItems,
              {
                y: 16,
                opacity: 0,
                duration: 0.8,
                stagger: 0.08,
              },
              0.88
            );
          }

          if (conditions.isDesktop) {
            const isFine = window.matchMedia("(pointer: fine)").matches;
            let cleanParallax: (() => void) | null = null;

            if (
              isFine &&
              backLotusRef.current &&
              portraitWrapRef.current &&
              frontLotusRef.current
            ) {
              const bx = gsap.quickTo(backLotusRef.current, "x", {
                duration: 0.7,
                ease: "power2.out",
              });
              const by = gsap.quickTo(backLotusRef.current, "y", {
                duration: 0.7,
                ease: "power2.out",
              });
              const px = gsap.quickTo(portraitWrapRef.current, "x", {
                duration: 0.8,
                ease: "power2.out",
              });
              const py = gsap.quickTo(portraitWrapRef.current, "y", {
                duration: 0.8,
                ease: "power2.out",
              });
              const fx = gsap.quickTo(frontLotusRef.current, "x", {
                duration: 0.65,
                ease: "power2.out",
              });
              const fy = gsap.quickTo(frontLotusRef.current, "y", {
                duration: 0.65,
                ease: "power2.out",
              });

              const onPointerMove = (e: PointerEvent) => {
                const nx = e.clientX / window.innerWidth - 0.5;
                const ny = e.clientY / window.innerHeight - 0.5;
                bx(nx * -12);
                by(ny * -8);
                px(nx * 14);
                py(ny * 10);
                fx(nx * 24);
                fy(ny * 16);
              };

              heroEl.addEventListener("pointermove", onPointerMove, {
                passive: true,
              });
              cleanParallax = () =>
                heroEl.removeEventListener("pointermove", onPointerMove);
            }

            if (portraitWrapRef.current && backLotusRef.current) {
              gsap.to(portraitWrapRef.current, {
                scale: 1.05,
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: heroEl,
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                },
              });

              gsap.to(backLotusRef.current, {
                yPercent: -8,
                ease: "none",
                scrollTrigger: {
                  trigger: heroEl,
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                },
              });
            }

            return () => {
              if (cleanParallax) cleanParallax();
            };
          }
        }
      );
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      id="inicio"
      aria-label="Abertura Clínica Bela — The Bloom Experience"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#2A0B1C] text-[#FAF7F5] flex flex-col justify-end md:justify-center"
    >
      {/* Layer 01 & 02: Deep Plum canvas + subtle directional light */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_35%,rgba(155,22,92,0.34),rgba(42,11,28,0.96)_68%)]"
      />

      {/* Layer 03: Background botanical SVG petals behind portrait */}
      <div
        ref={backLotusRef}
        aria-hidden="true"
        className="hidden md:block absolute right-[-4%] bottom-[-6%] w-[58vw] max-w-[820px] z-10 opacity-85"
      >
        <LotusMotion variant="hero-back" className="w-full h-auto" />
      </div>

      {/* Layer 04: Editorial Portrait */}
      <div
        ref={portraitWrapRef}
        className="absolute inset-0 z-20 pointer-events-none"
      >
        <img
          src={CLINIC_INFO.assets.heroDesktop}
          alt="Retrato editorial conceitual em seda bordô e pétalas de lótus — campanha The Bloom Experience"
          referrerPolicy="no-referrer"
          fetchPriority="high"
          width={1920}
          height={1080}
          className="hidden md:block w-full h-full object-cover object-[30%_center] -scale-x-100"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#2A0B1C] via-[#2A0B1C]/88 via-[36%] to-transparent to-[68%]"
        />

        <img
          src={CLINIC_INFO.assets.heroMobile}
          alt="Retrato editorial conceitual da campanha Clínica Bela — The Bloom Experience"
          referrerPolicy="no-referrer"
          fetchPriority="high"
          width={1080}
          height={1440}
          className="block md:hidden w-full h-full object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="block md:hidden absolute inset-0 bg-gradient-to-t from-[#251C23] via-[#251C23]/84 via-[40%] to-[#251C23]/28"
        />
      </div>

      {/* Layer 05: Foreground delicate lotus petal accents */}
      <div
        ref={frontLotusRef}
        aria-hidden="true"
        className="hidden lg:block absolute right-0 bottom-0 w-[34vw] max-w-[500px] z-30 opacity-90"
      >
        <LotusMotion variant="hero-front" className="w-full h-auto" />
      </div>

      {/* Layer 06 & 07: Editorial Typography, Calligraphic Flourish & CTAs */}
      <div className="relative z-40 w-full max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 pt-28 pb-16 md:py-24">
        <div className="max-w-[680px]">
          <div className="flex items-center gap-4 mb-5 md:mb-7" data-hero-fade>
            <span
              data-hero-rule
              className="hidden sm:block w-10 h-px bg-[#219E95]"
              aria-hidden="true"
            />
            <p className="text-xs sm:text-[13px] tracking-[0.18em] uppercase text-[#E9D0DF]/90 font-medium">
              {CLINIC_INFO.conceptTitle}
              <span className="mx-2.5 text-[#219E95]" aria-hidden="true">
                ·
              </span>
              {CLINIC_INFO.locationDisplay}
            </p>
          </div>

          <h1 className="font-display text-[#FAF7F5] leading-[0.93] tracking-[-0.025em] text-[clamp(3.15rem,9vw,7.5rem)] font-normal mb-6 md:mb-8">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block">
                A beleza
              </span>
            </span>
            <span className="block overflow-hidden pb-3 relative">
              <span
                data-hero-line
                className="inline-block relative bela-signature-italic text-[#E9D0DF] pl-2 sm:pl-6"
              >
                floresce
                <svg
                  viewBox="0 0 280 18"
                  fill="none"
                  aria-hidden="true"
                  className="w-[88%] h-3 mt-0.5 pointer-events-none"
                >
                  <path
                    data-hero-flourish
                    d="M3 12C68 3 165 2 276 11"
                    stroke="#219E95"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block">
                em você.
              </span>
            </span>
          </h1>

          <p
            data-hero-fade
            className="text-base sm:text-lg text-[#FAF7F5]/85 max-w-md leading-relaxed mb-8 md:mb-10"
          >
            {CLINIC_INFO.subtitle} em {CLINIC_INFO.city}, {CLINIC_INFO.state}.
          </p>

          <div
            data-hero-fade
            className="flex flex-wrap items-center gap-5 sm:gap-7"
          >
            <MagneticButton
              label="Agende sua avaliação"
              variant="light"
              onClick={() => onOpenBooking("Avaliação geral")}
            />
            <a
              href="#cuidados"
              className="text-sm font-medium text-[#FAF7F5]/90 hover:text-[#E9D0DF] border-b border-[#FAF7F5]/35 hover:border-[#E9D0DF] pb-1 transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Conheça nossos cuidados
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div
        data-hero-fade
        className="hidden md:flex items-center gap-3 absolute bottom-8 right-10 lg:right-14 z-40 text-[11px] tracking-[0.2em] uppercase text-[#FAF7F5]/75"
      >
        <span>Explorar</span>
        <span className="w-10 h-px bg-[#FAF7F5]/45 block" aria-hidden="true" />
      </div>
    </section>
  );
};
