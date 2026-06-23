/**
 * NextPlay Collective — Utility functions
 */

import clsx, { type ClassValue } from "clsx";

/**
 * Class name combiner (uses clsx)
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Format number with K/M suffix
 * e.g., 1200 -> "1.2k", 3400000 -> "3.4M"
 */
export function formatNumber(num: number | undefined): string {
  if (!num) return "0";
  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1).replace(/\.0+$/, "") + "M";
  }
  if (num >= 1_000) {
    return (num / 1_000).toFixed(1).replace(/\.0+$/, "") + "k";
  }
  return num.toString();
}

/**
 * Format currency (USD)
 * e.g., 50000 -> "$50,000"
 */
export function formatCurrency(amount: number | undefined): string {
  if (!amount) return "$0";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

/**
 * Get Tailwind color class based on percentage (0-100)
 * used for match score visualization
 */
export function pctClass(pct: number | undefined): string {
  if (!pct) return "text-chalk-dim";
  if (pct >= 80) return "text-volt"; // green/lime for excellent
  if (pct >= 60) return "text-azure"; // blue for good
  if (pct >= 40) return "text-chalk"; // white for okay
  return "text-chalk-dim"; // dim for poor
}

/**
 * Get Tailwind background class based on percentage
 */
export function pctBgClass(pct: number | undefined): string {
  if (!pct) return "bg-chalk-dim/10";
  if (pct >= 80) return "bg-volt/20";
  if (pct >= 60) return "bg-azure/20";
  if (pct >= 40) return "bg-blaze/20";
  return "bg-chalk-dim/10";
}

/**
 * Abbreviate percentage for compact display (e.g., "94%" -> "94")
 */
export function abbreviatePct(pct: number): string {
  return `${Math.round(pct)}`;
}
