/**
 * Día operativo: con hora de corte N, el día D va de D N:00 a D+1 N:00.
 * Locales que cierran después de medianoche (ej. 15:00 → 02:00) ven todo el turno en un mismo día.
 * Debe coincidir con `businessDayStartHour` del backend (ver docs/API_CONTRACT.md).
 */
let startHour = 0;

export const MAX_BUSINESS_DAY_START_HOUR = 12;

export function setBusinessDayStartHour(hour: number | null | undefined) {
  startHour = Number.isInteger(hour) && hour! >= 0 && hour! <= MAX_BUSINESS_DAY_START_HOUR ? hour! : 0;
}

export function getBusinessDayStartHour() {
  return startHour;
}

/**
 * "Ahora" desplazado a su día operativo: su fecha (ymd) es la jornada en curso.
 * Úsalo en lugar de `new Date()` siempre que se calcule "hoy" para filtros y reportes.
 */
export function businessNow(): Date {
  return new Date(Date.now() - startHour * 60 * 60 * 1000);
}
