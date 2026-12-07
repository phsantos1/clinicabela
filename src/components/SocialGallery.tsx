import React, { useRef, useState } from "react";
import { Instagram, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { CLINIC_INFO } from "../content/clinic";
import { GALLERY_ITEMS } from "../content/gallery";
import { ensureGsapRegistered } from "../motion/gsapRegistry";
import { MagneticButton } from "./MagneticButton";

export const SocialGallery: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inviteVideoRef = useRef<HTMLVideoElement>(null);
  const [invitePlaying, setInvitePlaying] = useState(false);
  const [inviteMuted, setInviteMuted] = useState(true);
  const [sliderValue, setSliderValue] = useState(55);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const { gsap } = ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = el.querySelectorAll("[data-gallery-card]");
        if (cards.length > 0) {
          gsap.from(cards, {
            y: 22,
            duration: 0.75,
            stagger: 0.06,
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

  const toggleInvitePlay = () => {
    const vid = inviteVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setInvitePlaying(true);
    } else {
      vid.pause();
      setInvitePlaying(false);
    }
  };

  const toggleInviteMute = () => {
    const vid = inviteVideoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setInviteMuted(vid.muted);
  };

  return (
    <section
      ref={sectionRef}
      id="galeria"
      aria-labelledby="gallery-title"
      className="relative bg-[#251C23] text-[#FAF7F5] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b bela-hairline-dark">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#E9D0DF]/80 font-medium mb-4">
              {CLINIC_INFO.socials.instagramHandle} · Registros reais
            </p>
            <h2
              id="gallery-title"
              className="font-display text-[#FAF7F5] text-[clamp(2.5rem,5.5vw,4.9rem)] leading-[0.98] tracking-[-0.02em] font-normal"
            >
              O universo{" "}
              <span className="bela-signature-italic text-[#E9D0DF]">Bela.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <MagneticButton
              label="Acompanhe a Clínica Bela"
              variant="light"
              href={CLINIC_INFO.socials.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            />
          </div>
        </div>

        {/* Asymmetric photographic gallery using 100% real clinic media */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 pt-12">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              data-gallery-card
              className={`${item.spanClass} group`}
            >
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden bg-[#1A1318] mb-3.5"
              >
                <img
                  src={item.imagePath}
                  alt={item.caption}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className={`w-full ${item.aspectClass} object-cover ${
                    item.objectPositionClass ?? "object-center"
                  } transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                />
              </a>
              <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-display text-lg text-[#FAF7F5] block">
                    {item.title}
                  </span>
                  <span className="text-xs text-[#FAF7F5]/72 block mt-0.5">
                    {item.caption}
                  </span>
                </div>
                <span className="text-[11px] text-[#219E95] shrink-0">
                  {item.originLabel}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Interactive Comparison + Official Instagram Reel Strip */}
        <div className="mt-16 pt-12 border-t bela-hairline-dark grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Interactive Before/After Eyebrow Comparison Slider */}
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.16em] uppercase text-[#219E95] font-medium mb-3">
              Comparativo autêntico · Design de sobrancelhas
            </p>
            <h3 className="font-display text-3xl sm:text-4xl text-[#FAF7F5] mb-3">
              Beleza em cada detalhe
            </h3>
            <p className="text-sm text-[#FAF7F5]/75 leading-relaxed mb-6 max-w-xl">
              Arraste o controle para comparar o registro real antes e depois do
              design de sobrancelhas realizado na Clínica Bela.
            </p>

            <div className="relative overflow-hidden aspect-[6/5] max-w-2xl bg-[#1A1318] select-none">
              <img
                src={CLINIC_INFO.assets.beforeEyebrow}
                alt="Registro real antes do design de sobrancelhas"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
              >
                <img
                  src={CLINIC_INFO.assets.afterEyebrow}
                  alt="Registro real depois do design de sobrancelhas"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 w-px bg-[#FAF7F5]"
                style={{ left: `${sliderValue}%` }}
              />
              <span className="absolute bottom-3 left-3 text-[11px] font-medium text-[#FAF7F5] bg-[#251C23]/80 px-2.5 py-1">
                Depois
              </span>
              <span className="absolute bottom-3 right-3 text-[11px] font-medium text-[#FAF7F5] bg-[#251C23]/80 px-2.5 py-1">
                Antes
              </span>
            </div>

            <div className="mt-4 max-w-2xl flex items-center gap-4">
              <label
                htmlFor="brow-compare-range"
                className="text-xs text-[#E9D0DF] shrink-0"
              >
                Comparar registro
              </label>
              <input
                id="brow-compare-range"
                type="range"
                min={5}
                max={95}
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                className="w-full accent-[#219E95] cursor-pointer"
              />
            </div>
          </div>

          {/* Right: Official Instagram Reel belonging inside #galeria */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.16em] uppercase text-[#E9D0DF]/80 font-medium mb-3">
              Reel oficial · Instagram
            </p>
            <div className="relative bg-[#1A1318] overflow-hidden max-w-[340px]">
              <video
                ref={inviteVideoRef}
                src={CLINIC_INFO.assets.videoInvite}
                poster={CLINIC_INFO.assets.ownerPhoto}
                muted={inviteMuted}
                playsInline
                loop
                onPlay={() => setInvitePlaying(true)}
                onPause={() => setInvitePlaying(false)}
                aria-label="Reel oficial da Clínica Bela apresentando limpeza de pele, massagem relaxante e depilação a laser"
                className="w-full aspect-[9/16] object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1A1318]/90 to-transparent pointer-events-none"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                <button
                  type="button"
                  onClick={toggleInvitePlay}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FAF7F5] text-[#251C23] text-xs font-medium hover:bg-[#E9D0DF] transition-colors cursor-pointer"
                >
                  {invitePlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pausar reel</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Assistir reel</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleInviteMute}
                  aria-label={inviteMuted ? "Ativar áudio" : "Silenciar áudio"}
                  className="w-9 h-9 rounded-full bg-[#251C23]/80 text-[#FAF7F5] inline-flex items-center justify-center hover:bg-[#64133F] transition-colors cursor-pointer"
                >
                  {inviteMuted ? (
                    <VolumeX className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <a
              href={CLINIC_INFO.socials.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#E9D0DF] hover:text-[#FAF7F5] underline underline-offset-4"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              <span>Abrir perfil oficial {CLINIC_INFO.socials.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
