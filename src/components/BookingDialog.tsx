import React, { useEffect, useMemo, useRef, useState } from "react";
import { X, Check, Copy, ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { TREATMENTS } from "../content/treatments";
import { CLINIC_INFO } from "../content/clinic";
import { APP_CONFIG } from "../lib/config";
import { getTodaySaoPauloISO, isPastDateSaoPaulo } from "../lib/dates";
import {
  PreferredPeriod,
  buildAppointmentMessage,
  buildWhatsAppBookingUrl,
  encodeWhatsAppText,
} from "../lib/whatsapp";

interface BookingDialogProps {
  isOpen: boolean;
  initialTreatment: string;
  onClose: () => void;
}

const TOTAL_STEPS = 5;

export const BookingDialog: React.FC<BookingDialogProps> = ({
  isOpen,
  initialTreatment,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [step, setStep] = useState(1);
  const [treatmentName, setTreatmentName] = useState(
    initialTreatment || "Avaliação geral"
  );
  const [datePreferenceType, setDatePreferenceType] = useState<
    "flexible" | "specific"
  >("flexible");
  const [preferredDateISO, setPreferredDateISO] = useState("");
  const [dateError, setDateError] = useState("");
  const [preferredPeriod, setPreferredPeriod] =
    useState<PreferredPeriod>("Indiferente");
  const [firstName, setFirstName] = useState("");
  const [copied, setCopied] = useState(false);

  const todaySaoPaulo = useMemo(() => getTodaySaoPauloISO(), []);

  const treatmentOptions = useMemo(() => {
    const verifiedNames = TREATMENTS.filter(
      (t) => t.verified && t.approvedForPublication
    ).map((t) => t.name);
    const waxAreas =
      TREATMENTS.find((t) => t.id === "depilacao-a-cera")?.priceBreakdown?.flatMap(
        (group) =>
          group.items.map(
            (row) =>
              `Depilação a Cera (${group.group === "Masculino" ? "Masculino - " : ""}${row.area})`
          )
      ) ?? [];
    const combined = ["Avaliação geral", ...verifiedNames, ...waxAreas];
    if (initialTreatment && !combined.includes(initialTreatment)) {
      return [initialTreatment, ...combined];
    }
    return combined;
  }, [initialTreatment]);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setTreatmentName(initialTreatment || "Avaliação geral");
      setStep(1);
      setDateError("");
      setCopied(false);
    }
  }, [isOpen, initialTreatment]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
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
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  const generatedMessage = useMemo(
    () =>
      buildAppointmentMessage({
        treatmentName,
        datePreferenceType,
        preferredDateISO,
        preferredPeriod,
        firstName,
      }),
    [
      treatmentName,
      datePreferenceType,
      preferredDateISO,
      preferredPeriod,
      firstName,
    ]
  );

  const encodedQuery = useMemo(
    () => encodeWhatsAppText(generatedMessage),
    [generatedMessage]
  );

  const whatsappBookingUrl = useMemo(
    () =>
      buildWhatsAppBookingUrl(
        generatedMessage,
        CLINIC_INFO.socials.whatsappNumberE164
      ),
    [generatedMessage]
  );

  const handleNext = () => {
    if (step === 2 && datePreferenceType === "specific") {
      if (!preferredDateISO) {
        setDateError("Selecione uma data ou escolha “A combinar”.");
        return;
      }
      if (isPastDateSaoPaulo(preferredDateISO)) {
        setDateError(
          "Escolha uma data a partir de hoje (horário de Brasília)."
        );
        return;
      }
    }
    setDateError("");
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#251C23]/75 backdrop-blur-xs p-0 sm:p-6"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-dialog-title"
        data-encoded-preview-length={encodedQuery.length}
        className="w-full sm:max-w-[580px] max-h-[92svh] overflow-y-auto bg-[#FAF7F5] text-[#251C23] rounded-t-2xl sm:rounded-2xl shadow-2xl border border-[#64133F]/15"
      >
        {/* Top bar */}
        <div className="px-6 sm:px-8 pt-6 pb-4 border-b bela-hairline-light flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#85526E] font-medium mb-1">
              Solicitação guiada · Etapa {step} de {TOTAL_STEPS}
            </p>
            <h2
              id="booking-dialog-title"
              className="font-display text-2xl sm:text-3xl text-[#64133F] font-normal"
            >
              Agende sua avaliação
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de solicitação"
            className="w-10 h-10 rounded-full border border-[#64133F]/20 inline-flex items-center justify-center text-[#64133F] hover:bg-[#64133F]/5 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Progress indicator */}
        <div className="h-1 w-full bg-[#E9D0DF]" aria-hidden="true">
          <div
            className="h-full bg-[#219E95] transition-all duration-300"
            style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
          />
        </div>

        {/* Body */}
        <div className="px-6 sm:px-8 py-6">
          {step === 1 && (
            <div>
              <label
                htmlFor="booking-treatment-select"
                className="block font-display text-xl text-[#251C23] mb-2"
              >
                Qual cuidado desperta seu interesse?
              </label>
              <p className="text-xs text-[#5D4352] mb-4">
                Você pode escolher um procedimento do catálogo ou iniciar com uma
                avaliação geral.
              </p>
              <select
                id="booking-treatment-select"
                value={treatmentName}
                onChange={(e) => setTreatmentName(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white border border-[#64133F]/25 text-sm text-[#251C23] focus:border-[#219E95]"
              >
                {treatmentOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          )}

          {step === 2 && (
            <div>
              <p className="font-display text-xl text-[#251C23] mb-2">
                Qual a sua preferência de data?
              </p>
              <p className="text-xs text-[#5D4352] mb-4">
                Os horários disponíveis são confirmados diretamente pela equipe da
                Clínica Bela.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <button
                  type="button"
                  onClick={() => {
                    setDatePreferenceType("flexible");
                    setDateError("");
                  }}
                  className={`p-3.5 rounded-lg border text-left text-sm cursor-pointer transition-colors ${
                    datePreferenceType === "flexible"
                      ? "border-[#64133F] bg-[#F3E5ED] text-[#64133F] font-medium"
                      : "border-[#64133F]/20 bg-white text-[#251C23]"
                  }`}
                >
                  A combinar com a equipe
                </button>
                <button
                  type="button"
                  onClick={() => setDatePreferenceType("specific")}
                  className={`p-3.5 rounded-lg border text-left text-sm cursor-pointer transition-colors ${
                    datePreferenceType === "specific"
                      ? "border-[#64133F] bg-[#F3E5ED] text-[#64133F] font-medium"
                      : "border-[#64133F]/20 bg-white text-[#251C23]"
                  }`}
                >
                  Escolher uma data
                </button>
              </div>

              {datePreferenceType === "specific" && (
                <div>
                  <label
                    htmlFor="booking-date-input"
                    className="block text-xs font-medium text-[#5D4352] mb-1.5"
                  >
                    Data desejada
                  </label>
                  <input
                    id="booking-date-input"
                    type="date"
                    min={todaySaoPaulo}
                    value={preferredDateISO}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPreferredDateISO(val);
                      if (isPastDateSaoPaulo(val)) {
                        setDateError(
                          "Escolha uma data a partir de hoje (horário de Brasília)."
                        );
                      } else {
                        setDateError("");
                      }
                    }}
                    className="w-full px-4 py-3 rounded-lg bg-white border border-[#64133F]/25 text-sm text-[#251C23]"
                  />
                </div>
              )}

              {dateError && (
                <p
                  role="alert"
                  className="mt-2.5 text-xs font-medium text-[#9B165C]"
                >
                  {dateError}
                </p>
              )}
            </div>
          )}

          {step === 3 && (
            <div>
              <p className="font-display text-xl text-[#251C23] mb-2">
                Qual período costuma ser melhor para você?
              </p>
              <p className="text-xs text-[#5D4352] mb-4">
                Essa preferência ajuda a equipe a sugerir opções compatíveis.
              </p>
              <div className="grid grid-cols-3 gap-3">
                {(["Manhã", "Tarde", "Indiferente"] as const).map((period) => (
                  <button
                    key={period}
                    type="button"
                    onClick={() => setPreferredPeriod(period)}
                    className={`py-3 px-3 rounded-lg border text-sm text-center cursor-pointer transition-colors ${
                      preferredPeriod === period
                        ? "border-[#64133F] bg-[#64133F] text-[#FAF7F5] font-medium"
                        : "border-[#64133F]/20 bg-white text-[#251C23] hover:bg-[#F3E5ED]/60"
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <label
                htmlFor="booking-first-name"
                className="block font-display text-xl text-[#251C23] mb-2"
              >
                Como gostaria de ser chamada? (Opcional)
              </label>
              <p className="text-xs text-[#5D4352] mb-4">
                Informe apenas seu primeiro nome, se desejar incluí-lo na mensagem.
                Nenhum dado é armazenado.
              </p>
              <input
                id="booking-first-name"
                type="text"
                maxLength={60}
                placeholder="Ex.: Mariana"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white border border-[#64133F]/25 text-sm text-[#251C23]"
              />
            </div>
          )}

          {step === 5 && (
            <div>
              <p className="font-display text-xl text-[#251C23] mb-2">
                Revise sua mensagem preparada
              </p>
              <p className="text-xs text-[#5D4352] mb-4">
                Envie sua solicitação diretamente para o WhatsApp oficial da Clínica
                Bela ({CLINIC_INFO.socials.whatsappDisplay}) ou copie o texto abaixo.
              </p>

              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm bg-white border border-[#64133F]/15 rounded-lg p-4 text-[#251C23] leading-relaxed mb-5">
                {generatedMessage}
              </pre>

              <div className="flex flex-wrap items-center gap-3 mb-4">
                <a
                  href={whatsappBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#64133F] text-[#FAF7F5] text-xs sm:text-sm font-medium hover:bg-[#9B165C] transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enviar pelo WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#64133F]/25 text-[#64133F] text-xs sm:text-sm font-medium hover:bg-[#F3E5ED] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Mensagem copiada</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copiar mensagem</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5D4352]">
                <span>WhatsApp oficial: {CLINIC_INFO.socials.whatsappDisplay}</span>
                <a
                  href={CLINIC_INFO.socials.whatsappCatalogueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#64133F] underline underline-offset-4 hover:text-[#9B165C]"
                >
                  Ver catálogo no WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Footer controls */}
        <div className="px-6 sm:px-8 py-4 border-t bela-hairline-light flex items-center justify-between gap-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5D4352] hover:text-[#64133F] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Voltar</span>
            </button>
          ) : (
            <span className="text-xs text-[#5D4352]">
              WhatsApp {APP_CONFIG.WHATSAPP_BOOKING_DISPLAY}
            </span>
          )}

          {step < TOTAL_STEPS ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#64133F] text-[#FAF7F5] text-xs sm:text-sm font-medium hover:bg-[#9B165C] transition-colors cursor-pointer"
            >
              <span>Continuar</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-[#64133F]/25 text-xs sm:text-sm font-medium text-[#64133F] hover:bg-[#F3E5ED] transition-colors cursor-pointer"
            >
              Concluir
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
