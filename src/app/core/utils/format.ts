const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const MONTHS_LONG = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

export function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** 22 jan 2024 */
export function formatDate(value: string | Date): string {
  const d = typeof value === 'string' ? parseIsoDate(value) : value;
  return `${String(d.getDate()).padStart(2, '0')} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

/** jan/2024 */
export function formatMonthYear(value: string | Date): string {
  const d = typeof value === 'string' ? parseIsoDate(value) : value;
  return `${MONTHS[d.getMonth()]}/${d.getFullYear()}`;
}

/** janeiro de 2024 */
export function formatMonthYearLong(value: string | Date): string {
  const d = typeof value === 'string' ? parseIsoDate(value) : value;
  return `${MONTHS_LONG[d.getMonth()]} de ${d.getFullYear()}`;
}

export function monthShort(index: number): string {
  return MONTHS[index];
}

/** Diferença em dias corridos entre duas datas ISO (inclusiva). */
export function daysBetween(startIso: string, endIso: string): number {
  const ms = parseIsoDate(endIso).getTime() - parseIsoDate(startIso).getTime();
  return Math.max(1, Math.round(ms / 86_400_000) + 1);
}

export function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

export function toIsoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
