import type {
  PaymentMethod,
  TransactionCategory,
  TransactionStatus,
  TransactionType,
} from "@/lib/data/types";

export type FinancesTab = "transactions" | "reports";

export type TransactionFilter = "all" | "income" | "expense" | "pending";

export interface TransactionFormValues {
  type: TransactionType;
  status: TransactionStatus;
  category: TransactionCategory;
  description: string;
  amount: string;
  date: string;
  paymentMethod: PaymentMethod;
  patientId: string;
  appointmentId: string | null;
  notes: string;
}

export type TransactionFormErrors = Partial<
  Record<keyof TransactionFormValues, string>
>;

export interface FinancesFeedback {
  message: string;
  tone: "success" | "info";
}

export interface MonthlyTotals {
  incomePaidCents: number;
  incomePendingCents: number;
  expensePaidCents: number;
  expensePendingCents: number;
  balanceCents: number;
  projectedBalanceCents: number;
}

export interface BreakdownItem {
  key: string;
  label: string;
  amountCents: number;
  percentage: number;
  count: number;
}

export interface MonthlyComparisonPoint {
  monthKey: string;
  label: string;
  incomeCents: number;
  expenseCents: number;
  balanceCents: number;
}
