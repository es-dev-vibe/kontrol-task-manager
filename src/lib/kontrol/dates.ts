import type { DateFormatId, PeriodPreset, Status } from "./types.ts";

export function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function toLocalISODate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function todayISO(now = new Date()): string {
  return toLocalISODate(now);
}

export function isValidISODate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day || month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

export function parseLocalISODate(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year || 1970, (month || 1) - 1, day || 1);
}

export function addDays(isoDate: string, days: number): string {
  const date = parseLocalISODate(isoDate);
  date.setDate(date.getDate() + days);
  return toLocalISODate(date);
}

export function instantOnDate(isoDate: string, hours: number, minutes = 0): string {
  const date = parseLocalISODate(isoDate);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
}

export function localDateOfInstant(instant: string): string {
  const date = new Date(instant);
  if (Number.isNaN(date.getTime())) return "";
  return toLocalISODate(date);
}

export function startOfWeek(isoDate: string): string {
  const date = parseLocalISODate(isoDate);
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + diff);
  return toLocalISODate(date);
}

export function endOfWeek(isoDate: string): string {
  return addDays(startOfWeek(isoDate), 6);
}

export function startOfMonth(isoDate: string): string {
  const date = parseLocalISODate(isoDate);
  return toLocalISODate(new Date(date.getFullYear(), date.getMonth(), 1));
}

export function endOfMonth(isoDate: string): string {
  const date = parseLocalISODate(isoDate);
  return toLocalISODate(new Date(date.getFullYear(), date.getMonth() + 1, 0));
}

export function inRange(isoDate: string, from: string, to: string): boolean {
  return isoDate >= from && isoDate <= to;
}

const MONTHS = [
  "января",
  "февраля",
  "марта",
  "апреля",
  "мая",
  "июня",
  "июля",
  "августа",
  "сентября",
  "октября",
  "ноября",
  "декабря",
];

export function formatDate(isoDate: string, format: DateFormatId): string {
  if (!isValidISODate(isoDate)) return isoDate || "—";
  const [year, month, day] = isoDate.split("-").map(Number);
  if (format === "iso") return isoDate;
  if (format === "long") return `${day} ${MONTHS[(month || 1) - 1]} ${year}`;
  return `${pad(day || 0)}.${pad(month || 0)}.${year}`;
}

export function formatDateTime(instant: string, format: DateFormatId): string {
  const date = new Date(instant);
  if (Number.isNaN(date.getTime())) return "—";
  const clock = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  return `${formatDate(toLocalISODate(date), format)}, ${clock}`;
}

export function periodRange(
  preset: PeriodPreset,
  customFrom: string,
  customTo: string,
  today = todayISO(),
): { from: string; to: string } | null {
  if (preset === "week") return { from: startOfWeek(today), to: endOfWeek(today) };
  if (preset === "month") return { from: startOfMonth(today), to: endOfMonth(today) };
  if (preset === "30") return { from: addDays(today, -29), to: today };
  if (!isValidISODate(customFrom) || !isValidISODate(customTo) || customFrom > customTo) return null;
  return { from: customFrom, to: customTo };
}

export type DueGroup = "overdue" | "today" | "soon" | "later";

export function dueGroup(dueDate: string, status: Status | string, today = todayISO()): DueGroup | null {
  if (status === "done") return null;
  if (dueDate < today) return "overdue";
  if (dueDate === today) return "today";
  if (dueDate <= addDays(today, 3)) return "soon";
  return "later";
}

export function isOverdue(dueDate: string, status: Status | string, today = todayISO()): boolean {
  return status !== "done" && isValidISODate(dueDate) && dueDate < today;
}
