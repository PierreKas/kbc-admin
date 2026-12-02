import type { Currency, GivingMethod, PaymentFrequency } from "./types";

export const CURRENCY_LABEL: Record<Currency, string> = {
  RWF: "RWF",
  USD: "USD",
  EUR: "EUR",
};

export const GIVING_METHOD_LABEL: Record<GivingMethod, string> = {
  NOT_DECIDED: "Not decided yet",
  MOBILE_MONEY: "Mobile Money",
  BANK_TRANSFER: "Bank transfer",
  CASH: "Cash",
  OTHER: "Other",
};

export const PAYMENT_FREQUENCY_LABEL: Record<PaymentFrequency, string> = {
  ONE_TIME: "One-time",
  INSTALMENTS: "Instalments",
  MONTHLY: "Monthly",
};

export function money(amount: number, currency: string): string {
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${currency} ${formatted}`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0]!.charAt(0).toUpperCase();
  return (parts[0]!.charAt(0) + parts[parts.length - 1]!.charAt(0)).toUpperCase();
}
