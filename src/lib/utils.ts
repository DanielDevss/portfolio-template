import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function yearsSince(date: Date | string): number {

  const past = new Date(date);
  const now = new Date();
  let years = now.getFullYear() - past.getFullYear();

  const hasPassedAnniversary = now.getMonth() > past.getMonth() ||
    (now.getMonth() === past.getMonth() && now.getDate() >= past.getDate());

  if (!hasPassedAnniversary) {
    years--;
  }

  return years;
}