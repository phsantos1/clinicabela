import { APP_CONFIG } from "./config";

/**
 * Returns today's date as YYYY-MM-DD in America/Sao_Paulo timezone.
 */
export function getTodaySaoPauloISO(): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: APP_CONFIG.TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(new Date());
}

/**
 * Checks whether a YYYY-MM-DD date string is strictly in the past
 * relative to today in America/Sao_Paulo.
 */
export function isPastDateSaoPaulo(dateISO: string): boolean {
  if (!dateISO) return false;
  const todayISO = getTodaySaoPauloISO();
  return dateISO < todayISO;
}

/**
 * Formats a YYYY-MM-DD date string to Brazilian format (DD/MM/YYYY).
 */
export function formatDateBR(dateISO: string): string {
  if (!dateISO || !/^\d{4}-\d{2}-\d{2}$/.test(dateISO)) {
    return "A combinar";
  }
  const [year, month, day] = dateISO.split("-");
  return `${day}/${month}/${year}`;
}
