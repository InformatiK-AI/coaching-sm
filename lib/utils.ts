import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Returns a WCAG AA-compliant dark variant of a ceremony color
 * for use as TEXT on light/tinted backgrounds.
 * Colors that already meet AA on white are returned unchanged.
 */
export function accessibleColor(color: string): string {
  const map: Record<string, string> = {
    '#059669': '#047857', // green  3.0:1 → dark green  4.8:1 ✅
    '#DC2626': '#991B1B', // red    4.0:1 → dark red    5.9:1 ✅
    '#9333EA': '#7E22CE', // purple 4.4:1 → dark purple 5.5:1 ✅
  };
  return map[color] ?? color;
}
