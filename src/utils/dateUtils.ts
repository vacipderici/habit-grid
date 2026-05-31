export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayKey(): string {
  return toDateKey(new Date());
}

export function daysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function getDaysOfMonth(year: number, month: number): Date[] {
  const count = daysInMonth(year, month);
  return Array.from({ length: count }, (_, i) => new Date(year, month, i + 1));
}

export function getWeekDays(year: number, month: number, weekOffset: number): Date[] {
  const allDays = getDaysOfMonth(year, month);
  const start = weekOffset * 7;
  return allDays.slice(start, start + 7);
}

export function totalWeeks(year: number, month: number): number {
  return Math.ceil(daysInMonth(year, month) / 7);
}

export function formatMonthYear(year: number, month: number): string {
  return new Date(year, month, 1).toLocaleString("default", {
    month: "long",
    year: "numeric",
  });
}

export function dayLabel(date: Date): string {
  return String(date.getDate());
}

export function shortDayName(date: Date): string {
  return date.toLocaleString("default", { weekday: "short" }).slice(0, 2);
}

export function checkKey(goalId: string, date: Date): string {
  return `${goalId}:${toDateKey(date)}`;
}
