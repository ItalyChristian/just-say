export const HOUR_MS = 60 * 60 * 1000;
export const MINUTE_MS = 60 * 1000;

export const SLA_RISK_WINDOW_HOURS = 2;
export const SLA_RISK_WINDOW_MS = SLA_RISK_WINDOW_HOURS * HOUR_MS;

/**
 * Adiciona N horas a um timestamp (em ms).
 * @example
 * const deadline = addHours(now, 2); // daqui a 2h
 */
export function addHours(timestamp: number, hours: number): number {
  return timestamp + hours * HOUR_MS;
}

/**
 * Adiciona N minutos a um timestamp (em ms).
 */
export function addMinutes(timestamp: number, minutes: number): number {
  return timestamp + minutes * MINUTE_MS;
}

/**
 * Adiciona N dias a um timestamp (em ms).
 */
export function addDays(timestamp: number, days: number): number {
  return timestamp + days * 24 * HOUR_MS;
}

/**
 * Retorna `true` se o `deadline` está dentro da janela de risco (padrão: 2h).
 * Considera apenas prazos futuros (deadline > now).
 */
export function isWithinRiskWindow(
  deadlineMs: number,
  nowMs: number,
  windowMs: number = SLA_RISK_WINDOW_MS,
): boolean {
  return deadlineMs > nowMs && deadlineMs <= nowMs + windowMs;
}

/**
 * Retorna `true` se o `deadline` já passou em relação ao `now`.
 */
export function isOverdue(deadlineMs: number, nowMs: number): boolean {
  return deadlineMs < nowMs;
}
