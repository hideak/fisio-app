import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import type { MonthlyTotals } from "../types";
import { formatCurrencyBRL } from "../utils";

interface FinancesSummaryCardsProps {
  isLoaded: boolean;
  totals: MonthlyTotals;
}

export default function FinancesSummaryCards({
  isLoaded,
  totals,
}: FinancesSummaryCardsProps) {
  const placeholder = "—";
  const isPositiveBalance = totals.balanceCents >= 0;

  return (
    <section aria-label="Resumo financeiro do mês" className="flex flex-col gap-2.5">
      <Card
        size="sm"
        className="gap-1 border-primary/20 bg-primary/5 px-4 ring-primary/20"
      >
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Saldo líquido realizado</span>
          <Wallet className="size-4 text-primary" aria-hidden="true" />
        </div>
        <p
          className={cn(
            "text-2xl font-bold tabular-nums",
            !isLoaded
              ? "text-foreground"
              : isPositiveBalance
                ? "text-foreground"
                : "text-destructive"
          )}
        >
          {isLoaded ? formatCurrencyBRL(totals.balanceCents) : placeholder}
        </p>
        <p className="text-[11px] text-muted-foreground">
          Previsto com pendentes:{" "}
          <span className="font-medium text-foreground tabular-nums">
            {isLoaded ? formatCurrencyBRL(totals.projectedBalanceCents) : placeholder}
          </span>
        </p>
      </Card>

      <div className="grid grid-cols-2 gap-2.5">
        <Card size="sm" className="gap-1 px-3.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Receitas</span>
            <ArrowDownLeft
              className="size-4 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
          </div>
          <p className="text-base font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
            {isLoaded ? formatCurrencyBRL(totals.incomePaidCents) : placeholder}
          </p>
          <p className="text-[11px] text-muted-foreground tabular-nums">
            A receber:{" "}
            {isLoaded ? formatCurrencyBRL(totals.incomePendingCents) : placeholder}
          </p>
        </Card>

        <Card size="sm" className="gap-1 px-3.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Despesas</span>
            <ArrowUpRight
              className="size-4 text-destructive"
              aria-hidden="true"
            />
          </div>
          <p className="text-base font-bold tabular-nums text-destructive">
            {isLoaded ? formatCurrencyBRL(totals.expensePaidCents) : placeholder}
          </p>
          <p className="text-[11px] text-muted-foreground tabular-nums">
            A pagar:{" "}
            {isLoaded ? formatCurrencyBRL(totals.expensePendingCents) : placeholder}
          </p>
        </Card>
      </div>
    </section>
  );
}
