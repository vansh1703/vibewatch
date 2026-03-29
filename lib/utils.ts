import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRuntime(minutes: number, type: "movie" | "series"): string {
  if (type === "series") return `${minutes} ep${minutes !== 1 ? "s" : ""}`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m > 0 ? `${m}m` : ""}`.trim() : `${m}m`;
}

export function getRatingColor(rating: number): string {
  if (rating >= 8.5) return "#a78bfa";
  if (rating >= 7.5) return "#34d399";
  if (rating >= 6.5) return "#fbbf24";
  return "#f87171";
}

export function truncate(str: string, length: number): string {
  return str.length > length ? str.slice(0, length) + "…" : str;
}

export function delay(ms: number): Promise<void> {
  return new Promise((res) => setTimeout(res, ms));
}