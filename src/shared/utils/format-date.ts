import {
  TIMEZONE_ABBREVIATIONS,
  TIMEZONE_CITY_NAMES,
} from "@/entities/user/user-locale.enum";
import { formatInTimeZone } from "date-fns-tz";

/** Fuso padrão quando o usuário não tem `zoneinfo` definido. */
const DEFAULT_TIMEZONE = "America/Sao_Paulo";

/**
 * Formata um timestamp para exibição de data + hora completa.
 * Ex: "03/11/2026 às 18:00"
 */
export function formatDateTime(
  date: string | Date,
  timezone: string = DEFAULT_TIMEZONE,
): string {
  return formatInTimeZone(new Date(date), timezone, "dd/MM 'às' HH:mm");
}

/**
 * Formata um timestamp para exibição apenas do horário.
 * Ex: "18:00"
 */
export function formatTime(
  date: string | Date,
  timezone: string = DEFAULT_TIMEZONE,
): string {
  return formatInTimeZone(new Date(date), timezone, "HH:mm");
}

/**
 * Formata um timestamp para chave de agrupamento (dia).
 * Ex: "2026-11-03"
 */
export function formatDateKey(
  date: string | Date,
  timezone: string = DEFAULT_TIMEZONE,
): string {
  return formatInTimeZone(new Date(date), timezone, "yyyy-MM-dd");
}

/**
 * Formata um timestamp para exibição de data por extenso.
 * Ex: "03 de novembro de 2026"
 */
export function formatDateLong(
  date: string | Date,
  timezone: string = DEFAULT_TIMEZONE,
): string {
  return formatInTimeZone(new Date(date), timezone, "dd 'de' MMMM 'de' yyyy");
}

/**
 * Retorna a abreviação do fuso (ex: "BRT", "WET").
 * Usa o mapa local; se não encontrar, tenta via Intl.
 */
export function getTimeZoneAbbreviation(timezone: string): string {
  if (TIMEZONE_ABBREVIATIONS[timezone]) {
    return TIMEZONE_ABBREVIATIONS[timezone];
  }

  try {
    const parts = new Intl.DateTimeFormat("pt-BR", {
      timeZone: timezone,
      timeZoneName: "short",
    }).formatToParts(new Date());
    return parts.find((p) => p.type === "timeZoneName")?.value ?? timezone;
  } catch {
    return timezone;
  }
}

/**
 * Retorna o nome da cidade do fuso (ex: "Brasília", "Lisboa").
 */
export function getTimeZoneCity(timezone: string): string {
  return TIMEZONE_CITY_NAMES[timezone] ?? timezone.split("/").pop() ?? timezone;
}

/**
 * Formata data + hora + abreviação do fuso.
 * Ex: "03/11/2026 às 18:00 BRT"
 */
export function formatDateTimeWithTz(
  date: string | Date,
  timezone: string = DEFAULT_TIMEZONE,
  options?: { showCity?: boolean },
): string {
  const formatted = formatDateTime(date, timezone);
  const tzLabel = options?.showCity
    ? getTimeZoneCity(timezone)
    : getTimeZoneAbbreviation(timezone);
  return `${formatted} ${tzLabel}`;
}
