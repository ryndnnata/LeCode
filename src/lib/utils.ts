import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function levelLabel(level: string) {
  switch (level) {
    case "pemula":
      return "Pemula";
    case "menengah":
      return "Menengah";
    case "mahir":
      return "Mahir";
    default:
      return level;
  }
}

export function levelTone(level: string) {
  switch (level) {
    case "pemula":
      return "text-emerald-500 bg-emerald-500/10 border-emerald-500/25";
    case "menengah":
      return "text-amber-500 bg-amber-500/10 border-amber-500/25";
    case "mahir":
      return "text-rose-500 bg-rose-500/10 border-rose-500/25";
    default:
      return "text-muted bg-surface-2 border-border";
  }
}

export function formatDate(value: string | undefined) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function pluralId(count: number, word: string) {
  return `${count} ${word}`;
}

export function difficultyOrder(level: string) {
  return level === "pemula" ? 0 : level === "menengah" ? 1 : 2;
}
