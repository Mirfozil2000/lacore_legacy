import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
export const multiply = (x: number, y: number) =>
  Math.imul(x * 100, y * 100) / 10000;
