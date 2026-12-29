import type {
  FinancialTransaction,
  FinancialTransactionInput,
  Patient,
  TransactionType,
} from "@/lib/data/types";

import {
  PAYMENT_METHOD_LABELS,
  TRANSACTION_CATEGORY_LABELS,
} from "./constants";
import type {
  BreakdownItem,
  MonthlyComparisonPoint,
  MonthlyTotals,
  TransactionFilter,
  TransactionFormErrors,
  TransactionFormValues,
} from "./types";

export function getCurrentMonthKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function shiftMonthKey(monthKey: string, deltaMonths: number): string {
  const [year, month] = monthKey.split("-").map(Number);
  const next = new Date(year ?? 2026, (month ?? 1) - 1 + deltaMonths, 1);
  return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}`;
}

export function formatMonthLabel(monthKey: string): string {
  const [year, month] = monthKey.split("-").map(Number);
  const date = new Date(year ?? 2026, (month ?? 1) - 1, 1);
  const formatted = new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function formatShortMonth(monthKey: string): string {
  const [year, month] = monthKey.split("-").map(Number);
  const date = new Date(year ?? 2026, (month ?? 1) - 1, 1);
  const formatted = new Intl.DateTimeFormat("pt-BR", { month: "short" })
    .format(date)
    .replace(".", "");
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function formatCurrencyBRL(cents: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(cents / 100);
}

export function formatCentsToInput(cents: number): string {
  return (cents / 100).toFixed(2).replace(".", ",");
}

export function parseCurrencyToCents(value: string): number | null {
  const cleaned = value.trim().replace(/\./g, "").replace(",", ".");
  if (!cleaned) return null;
  const parsed = Number(cleaned);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return Math.round(parsed * 100);
}

export function formatDateBR(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

export function filterTransactions(
  items: FinancialTransaction[],
  filter: TransactionFilter
): FinancialTransaction[] {
  if (filter === "all") return items;
  if (filter === "pending") return items.filter((item) => item.status === "pending");
  return items.filter((item) => item.type === filter);
}

export function calculateMonthlyTotals(
  items: FinancialTransaction[]
): MonthlyTotals {
  let incomePaidCents = 0;
  let incomePendingCents = 0;
  let expensePaidCents = 0;
  let expensePendingCents = 0;

  for (const item of items) {
    if (item.type === "income") {
      if (item.status === "paid") incomePaidCents += item.amountCents;
      else incomePendingCents += item.amountCents;
    } else {
      if (item.status === "paid") expensePaidCents += item.amountCents;
      else expensePendingCents += item.amountCents;
    }
  }

  return {
    incomePaidCents,
    incomePendingCents,
    expensePaidCents,
    expensePendingCents,
    balanceCents: incomePaidCents - expensePaidCents,
    projectedBalanceCents:
      incomePaidCents + incomePendingCents - (expensePaidCents + expensePendingCents),
  };
}

function toBreakdownList(
  map: Map<string, { label: string; amountCents: number; count: number }>
): BreakdownItem[] {
  const total = Array.from(map.values()).reduce(
    (sum, item) => sum + item.amountCents,
    0
  );

  return Array.from(map.entries())
    .map(([key, value]) => ({
      key,
      label: value.label,
      amountCents: value.amountCents,
      count: value.count,
      percentage: total > 0 ? Math.round((value.amountCents / total) * 100) : 0,
    }))
    .sort((a, b) => b.amountCents - a.amountCents);
}

export function buildCategoryBreakdown(
  items: FinancialTransaction[],
  type: TransactionType
): BreakdownItem[] {
  const grouped = new Map<string, { label: string; amountCents: number; count: number }>();

  for (const item of items) {
    if (item.type !== type) continue;
    const current = grouped.get(item.category) ?? {
      label: TRANSACTION_CATEGORY_LABELS[item.category],
      amountCents: 0,
      count: 0,
    };
    current.amountCents += item.amountCents;
    current.count += 1;
    grouped.set(item.category, current);
  }

  return toBreakdownList(grouped);
}

export function buildPaymentMethodBreakdown(
  items: FinancialTransaction[]
): BreakdownItem[] {
  const grouped = new Map<string, { label: string; amountCents: number; count: number }>();

  for (const item of items) {
    if (item.type !== "income") continue;
    const current = grouped.get(item.paymentMethod) ?? {
      label: PAYMENT_METHOD_LABELS[item.paymentMethod],
      amountCents: 0,
      count: 0,
    };
    current.amountCents += item.amountCents;
    current.count += 1;
    grouped.set(item.paymentMethod, current);
  }

  return toBreakdownList(grouped);
}

export function buildTopPatientsBreakdown(
  items: FinancialTransaction[],
  patientMap: Map<string, Patient>
): BreakdownItem[] {
  const grouped = new Map<string, { label: string; amountCents: number; count: number }>();

  for (const item of items) {
    if (item.type !== "income" || !item.patientId) continue;
    const label = patientMap.get(item.patientId)?.fullName ?? "Paciente removido";
    const current = grouped.get(item.patientId) ?? {
      label,
      amountCents: 0,
      count: 0,
    };
    current.amountCents += item.amountCents;
    current.count += 1;
    grouped.set(item.patientId, current);
  }

  return toBreakdownList(grouped).slice(0, 5);
}

export function buildMonthlyComparison(
  allTransactions: FinancialTransaction[],
  anchorMonthKey: string,
  monthsCount = 4
): MonthlyComparisonPoint[] {
  const points: MonthlyComparisonPoint[] = [];

  for (let offset = -(monthsCount - 1); offset <= 0; offset += 1) {
    const monthKey = shiftMonthKey(anchorMonthKey, offset);
    const items = allTransactions.filter((item) => item.date.startsWith(monthKey));
    const incomeCents = items
      .filter((item) => item.type === "income")
      .reduce((sum, item) => sum + item.amountCents, 0);
    const expenseCents = items
      .filter((item) => item.type === "expense")
      .reduce((sum, item) => sum + item.amountCents, 0);

    points.push({
      monthKey,
      label: formatShortMonth(monthKey),
      incomeCents,
      expenseCents,
      balanceCents: incomeCents - expenseCents,
    });
  }

  return points;
}

export function buildInitialTransactionForm(
  transaction: FinancialTransaction | null,
  defaultDate: string
): TransactionFormValues {
  if (transaction) {
    return {
      type: transaction.type,
      status: transaction.status,
      category: transaction.category,
      description: transaction.description,
      amount: formatCentsToInput(transaction.amountCents),
      date: transaction.date,
      paymentMethod: transaction.paymentMethod,
      patientId: transaction.patientId ?? "",
      appointmentId: transaction.appointmentId,
      notes: transaction.notes,
    };
  }

  return {
    type: "income",
    status: "paid",
    category: "session",
    description: "",
    amount: "",
    date: defaultDate,
    paymentMethod: "pix",
    patientId: "",
    appointmentId: null,
    notes: "",
  };
}

export function formValuesToTransactionInput(
  values: TransactionFormValues
): FinancialTransactionInput {
  return {
    type: values.type,
    status: values.status,
    category: values.category,
    description: values.description.trim(),
    amountCents: parseCurrencyToCents(values.amount) ?? 0,
    date: values.date,
    paymentMethod: values.paymentMethod,
    patientId: values.type === "income" && values.patientId ? values.patientId : null,
    appointmentId: values.type === "income" ? values.appointmentId : null,
    notes: values.notes.trim(),
  };
}

export function validateTransactionForm(
  values: TransactionFormValues
): TransactionFormErrors {
  const errors: TransactionFormErrors = {};

  if (values.description.trim().length < 2) {
    errors.description = "Informe uma descrição para o lançamento.";
  }

  if (parseCurrencyToCents(values.amount) === null) {
    errors.amount = "Informe um valor maior que zero.";
  }

  if (!values.date) {
    errors.date = "Informe a data.";
  }

  return errors;
}
