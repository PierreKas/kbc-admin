export type Currency = "RWF" | "USD" | "EUR";
export type GivingMethod =
  | "NOT_DECIDED"
  | "MOBILE_MONEY"
  | "BANK_TRANSFER"
  | "CASH"
  | "OTHER";
export type PaymentFrequency = "ONE_TIME" | "INSTALMENTS" | "MONTHLY";

export interface Pledge {
  id: string;
  fullName: string;
  phoneNumber: string;
  email: string | null;
  amount: number;
  currency: Currency;
  givingMethod: GivingMethod;
  paymentFrequency: PaymentFrequency;
  createdAt: string;
}

export interface DailyCount {
  date: string;
  count: number;
}

export interface PledgeSummary {
  totalPledges: number;
  totalAmountByCurrency: Record<string, number>;
  countByCurrency: Record<string, number>;
  countByPaymentFrequency: Record<string, number>;
  countByGivingMethod: Record<string, number>;
  pledgesPerDay: DailyCount[];
  recentPledges: Pledge[];
}
