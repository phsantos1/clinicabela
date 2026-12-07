import React, { useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { CLINIC_INFO } from "../content/clinic";
import { ensureGsapRegistered } from "../motion/gsapRegistry";

export const AboutClinic: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const { gsap } = ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const photo = el.querySelector("[data-about-photo]");
        if (photo) {
          gsap.from(photo, {
            clipPath: "inset(0% 10% 0% 0%)",
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: photo,
              start: "top 80%",
              once: true,
            },
          });
        }
      });
    },
    { scope: sectionRef }
  );

  const handleTogglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="clinica"
      aria-labelledby="about-title"
      className="relative bg-[#FAF7F5] text-[#251C23] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Authentic clinic photography / video presentation */}
          <div className="lg:col-span-6">
            <div
              data-about-photo
              className="relative bg-[#F3E5ED] overflow-hidden group cursor-pointer shadow-lg"
              onClick={() => setShowVideo((v) => !v)}
            >
              {!showVideo ? (
                <div className="relative w-full aspect-[4/4]">
                  <img
                    src={CLINIC_INFO.assets.ownerPhoto}
                    alt="Raquel na recepção oficial da Clínica Bela em Formiga, Minas Gerais"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-102"
                  />
                  <div className="absolute inset-0 bg-[#251C23]/25 group-hover:bg-[#251C23]/35 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-[#64133F] text-[#FAF7F5] flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform">
                      <Play className="w-7 h-7 ml-0.5" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 bg-[#251C23]/80 backdrop-blur-sm text-[#FAF7F5] px-4 py-2.5 text-xs font-medium flex items-center justify-between">
                    <span>Assistir vídeo institucional</span>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </div>
              ) : (
                <div className="relative bg-[#251C23]">
                  <video
                    ref={videoRef}
                    src={CLINIC_INFO.assets.videoWhyBela}
                    poster={CLINIC_INFO.assets.ownerPhoto}
                    muted={isMuted}
                    autoPlay
                    playsInline
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    className="w-full aspect-[4/4] object-cover object-top"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FAF7F5] text-[#251C23] text-xs font-medium cursor-pointer"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Pausar</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Reproduzir</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (videoRef.current) {
                          videoRef.current.muted = !videoRef.current.muted;
                          setIsMuted(videoRef.current.muted);
                        }
                      }}
                      className="w-9 h-9 rounded-full bg-[#251C23]/75 text-[#FAF7F5] inline-flex items-center justify-center cursor-pointer"
                      aria-label={isMuted ? "Ativar som" : "Silenciar"}
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#5D4352]">
                Fotografia e vídeo autênticos da recepção e equipe da Clínica Bela.
              </p>
              <button
                type="button"
                onClick={() => setShowVideo((v) => !v)}
                className="text-xs font-medium text-[#64133F] hover:text-[#9B165C] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                {showVideo
                  ? "Ver fotografia da recepção"
                  : "Assistir vídeo institucional"}
              </button>
            </div>
          </div>

          {/* Right: Institutional verified information */}
          <div className="lg:col-span-6">
            <p className="text-xs tracking-[0.18em] uppercase text-[#85526E] font-medium mb-5">
              A clínica
            </p>
            <h2
              id="about-title"
              className="font-display text-[#64133F] text-[clamp(2.5rem,5.2vw,4.8rem)] leading-[0.98] tracking-[-0.02em] font-normal mb-7"
            >
              Conheça a{" "}
              <span className="bela-signature-italic text-[#9B165C]">Bela.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#251C23]/85 leading-[1.7] mb-8">
              No centro de Formiga, pertinho do Colégio Losango, a Clínica Bela
              conduz cada atendimento com foco em pontualidade, acolhimento e cuidado
              individualizado em estética avançada e bem-estar.
            </p>

            {/* 4 Pillars directly spoken in official clinic reel */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 py-6 border-t border-b bela-hairline-light mb-8">
              {CLINIC_INFO.verifiedHighlightsFromReels.map((pillar, index) => (
                <div key={pillar} className="flex items-baseline gap-3">
                  <span className="text-xs font-medium tabular-nums text-[#219E95] shrink-0">
                    0{index + 1}.
                  </span>
                  <p className="text-sm font-medium text-[#251C23] leading-snug">
                    {pillar}
                  </p>
                </div>
              ))}
            </div>

            {/* Official logo reference lockup */}
            <div className="flex flex-wrap items-center gap-5">
              <div className="bg-white border border-[#64133F]/10 px-4 py-2.5 inline-flex items-center">
                <img
                  src={CLINIC_INFO.assets.officialLogo}
                  alt="Logotipo oficial Clínica Bela — Estética Avançada e Bem Estar"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-11 w-auto object-contain"
                />
              </div>
              <span className="text-xs text-[#5D4352] max-w-xs leading-relaxed">
                Identidade original da Clínica Bela utilizada como referência visual
                para esta proposta digital.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
