import { formatDateBR } from "./dates";

export type PreferredPeriod = "Manhã" | "Tarde" | "Indiferente";

export interface AppointmentRequestInput {
  treatmentName: string;
  datePreferenceType: "specific" | "flexible";
  preferredDateISO: string;
  preferredPeriod: PreferredPeriod;
  firstName: string;
}

export function buildAppointmentMessage(input: AppointmentRequestInput): string {
  const cleanName = input.firstName.trim();
  const greetingLine = "Olá, equipe da Clínica Bela! Tudo bem?";
  const nameLine = cleanName ? `Meu nome é ${cleanName}.` : null;
  const intentLine = "Gostaria de consultar a disponibilidade para uma avaliação.";
  const procedureLine = `Procedimento de interesse: ${input.treatmentName || "Avaliação geral"}.`;

  const dateText =
    input.datePreferenceType === "specific" && input.preferredDateISO
      ? formatDateBR(input.preferredDateISO)
      : "A combinar";

  const dateLine = `Data de preferência: ${dateText}.`;
  const periodLine = `Período: ${input.preferredPeriod}.`;
  const closingLine = "Poderiam me informar os horários disponíveis?";

  return [
    greetingLine,
    nameLine,
    intentLine,
    procedureLine,
    dateLine,
    periodLine,
    closingLine,
  ]
    .filter((line): line is string => Boolean(line))
    .join("\n\n");
}

export function encodeWhatsAppText(message: string): string {
  return encodeURIComponent(message);
}

export function buildWhatsAppBookingUrl(
  message: string,
  phoneE164 = "553799524322"
): string {
  return `https://wa.me/${phoneE164}?text=${encodeWhatsAppText(message)}`;
}
