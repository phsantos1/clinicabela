import React from "react";
import { ArrowUpRight } from "lucide-react";
import { CLINIC_INFO } from "../content/clinic";

interface ContactProps {
  onOpenBooking: (treatmentName?: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="contato"
      aria-labelledby="contact-title"
      className="bg-[#F3E5ED] text-[#251C23] py-20 sm:py-28 border-t bela-hairline-light"
    >
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-xs tracking-[0.18em] uppercase text-[#85526E] font-medium mb-4">
              Localização e contato
            </p>
            <h2
              id="contact-title"
              className="font-display text-[#64133F] text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.0] tracking-[-0.02em] font-normal mb-6"
            >
              {CLINIC_INFO.name} em{" "}
              <span className="bela-signature-italic text-[#9B165C]">
                {CLINIC_INFO.city}
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#251C23]/80 max-w-lg leading-relaxed mb-8">
              {CLINIC_INFO.subtitle}. Atendimentos no {CLINIC_INFO.neighborhoodDisplay},{" "}
              {CLINIC_INFO.referenceLandmark.toLowerCase()}.
            </p>

            <button
              type="button"
              onClick={() => onOpenBooking("Avaliação geral")}
              className="text-sm font-semibold text-[#64133F] hover:text-[#9B165C] border-b border-[#64133F]/40 pb-1 transition-colors cursor-pointer"
            >
              Preparar solicitação de avaliação
            </button>
          </div>

          <div className="lg:col-span-6 divide-y divide-[#64133F]/15 border-t border-b border-[#64133F]/15">
            <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs tracking-[0.12em] uppercase text-[#85526E]">
                Cidade e região
              </span>
              <span className="font-display text-xl text-[#251C23]">
                {CLINIC_INFO.neighborhoodDisplay}
              </span>
            </div>

            <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs tracking-[0.12em] uppercase text-[#85526E]">
                Instagram oficial
              </span>
              <a
                href={CLINIC_INFO.socials.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-xl text-[#64133F] hover:text-[#9B165C]"
              >
                <span>{CLINIC_INFO.socials.instagramHandle}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs tracking-[0.12em] uppercase text-[#85526E]">
                Facebook oficial
              </span>
              <a
                href={CLINIC_INFO.socials.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-xl text-[#64133F] hover:text-[#9B165C]"
              >
                <span>{CLINIC_INFO.socials.facebookLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs tracking-[0.12em] uppercase text-[#85526E]">
                WhatsApp · Agendamentos
              </span>
              <a
                href={CLINIC_INFO.socials.whatsappChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-xl text-[#64133F] hover:text-[#9B165C]"
              >
                <span>{CLINIC_INFO.socials.whatsappDisplay}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs tracking-[0.12em] uppercase text-[#85526E]">
                Catálogo WhatsApp
              </span>
              <a
                href={CLINIC_INFO.socials.whatsappCatalogueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-xl text-[#64133F] hover:text-[#9B165C]"
              >
                <span>Consultar catálogo oficial</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-12 mt-12 pt-12 border-t border-[#64133F]/15">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-2xl text-[#64133F]">
                    Nossa Localização
                  </h3>
                  <p className="text-xs text-[#5D4352] mt-0.5">
                    Centro, Formiga — MG (próximo ao Colégio Losango)
                  </p>
                </div>
                <a
                  href="https://maps.google.com/?q=Formiga+MG+Colegio+Losango"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64133F] hover:text-[#9B165C] underline underline-offset-4"
                >
                  <span>Abrir no Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="w-full h-[380px] sm:h-[420px] bg-[#FAF7F5] border border-[#64133F]/20 overflow-hidden relative shadow-inner">
                <iframe
                  title="Mapa de localização da Clínica Bela em Formiga MG"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3725.35640243306!2d-45.4267!3d-20.4627!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDI3JzQ1LjciUyA0NcKwMjUnMzYuMSJX!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full grayscale-[25%] contrast-[105%]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
