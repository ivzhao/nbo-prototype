import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function readinessBadgeClass(score: number): string {
  if (score >= 80) return "bg-emerald-100 text-emerald-700 border-transparent"
  if (score >= 60) return "bg-amber-100 text-amber-700 border-transparent"
  return "bg-red-100 text-red-700 border-transparent"
}
