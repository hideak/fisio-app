"use client";

import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { FinancialTransaction, Patient } from "@/lib/data/types";
import { cn } from "@/lib/utils";

import {
  PAYMENT_METHOD_LABELS,
  TRANSACTION_CATEGORY_LABELS,
  TRANSACTION_STATUS_CLASSES,
  TRANSACTION_STATUS_LABELS,
} from "../constants";
import { formatCurrencyBRL, formatDateBR } from "../utils";

interface TransactionCardProps {
  transaction: FinancialTransaction;
  patient: Patient | undefined;
  onSelect: (id: string) => void;
}

export default function TransactionCard({
  transaction,
  patient,
  onSelect,
}: TransactionCardProps) {
  const isIncome = transaction.type === "income";
  const Icon = isIncome ? ArrowDownLeft : ArrowUpRight;
  const amountPrefix = isIncome ? "+" : "−";
  const metaParts = [
    patient?.fullName ?? null,
    TRANSACTION_CATEGORY_LABELS[transaction.category],
    PAYMENT_METHOD_LABELS[transaction.paymentMethod],
  ].filter(Boolean);

  return (
    <button
      type="button"
      onClick={() => onSelect(transaction.id)}
      className="w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Card
        size="sm"
        className="flex-row items-center gap-3 px-3.5 transition-colors hover:ring-primary/40"
      >
        <div
          aria-hidden="true"
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-lg",
            isIncome
              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
              : "bg-destructive/10 text-destructive"
          )}
        >
          <Icon className="size-4" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate text-sm font-medium text-foreground">
            {transaction.description}
          </span>
          <span className="truncate text-[11px] text-muted-foreground">
            {metaParts.join(" • ")}
          </span>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="text-[11px] text-muted-foreground tabular-nums">
              {formatDateBR(transaction.date)}
            </span>
            <Badge
              variant="outline"
              className={cn(TRANSACTION_STATUS_CLASSES[transaction.status])}
            >
              {TRANSACTION_STATUS_LABELS[transaction.status]}
            </Badge>
          </div>
        </div>

        <span
          className={cn(
            "shrink-0 text-sm font-semibold tabular-nums",
            isIncome
              ? "text-emerald-700 dark:text-emerald-400"
              : "text-destructive"
          )}
        >
          {amountPrefix} {formatCurrencyBRL(transaction.amountCents)}
        </span>
      </Card>
    </button>
  );
}
