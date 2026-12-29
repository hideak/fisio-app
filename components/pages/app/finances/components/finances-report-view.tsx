import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import type { BreakdownItem, MonthlyComparisonPoint } from "../types";
import { formatCurrencyBRL } from "../utils";
import FinancesBreakdownCard from "./finances-breakdown-card";

interface FinancesReportViewProps {
  incomeByCategory: BreakdownItem[];
  expenseByCategory: BreakdownItem[];
  byPaymentMethod: BreakdownItem[];
  topPatients: BreakdownItem[];
  monthlyComparison: MonthlyComparisonPoint[];
}

export default function FinancesReportView({
  incomeByCategory,
  expenseByCategory,
  byPaymentMethod,
  topPatients,
  monthlyComparison,
}: FinancesReportViewProps) {
  const maxComparisonValue = Math.max(
    1,
    ...monthlyComparison.flatMap((item) => [item.incomeCents, item.expenseCents])
  );

  return (
    <div className="flex flex-col gap-3" aria-label="Relatórios financeiros">
      <Card size="sm">
        <CardHeader>
          <CardTitle className="text-sm">Comparativo dos últimos 4 meses</CardTitle>
        </CardHeader>
        <CardContent className="gap-3">
          {monthlyComparison.map((point) => {
            const incomeWidth = Math.round(
              (point.incomeCents / maxComparisonValue) * 100
            );
            const expenseWidth = Math.round(
              (point.expenseCents / maxComparisonValue) * 100
            );

            return (
              <div key={point.monthKey} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">{point.label}</span>
                  <span className="tabular-nums text-muted-foreground">
                    Saldo: {formatCurrencyBRL(point.balanceCents)}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${point.incomeCents > 0 ? Math.max(4, incomeWidth) : 0}%` }}
                      />
                    </div>
                    <span className="w-20 text-right text-[11px] tabular-nums text-emerald-700 dark:text-emerald-400">
                      {formatCurrencyBRL(point.incomeCents)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-destructive"
                        style={{ width: `${point.expenseCents > 0 ? Math.max(4, expenseWidth) : 0}%` }}
                      />
                    </div>
                    <span className="w-20 text-right text-[11px] tabular-nums text-destructive">
                      {formatCurrencyBRL(point.expenseCents)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="flex items-center gap-4 pt-1 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Receitas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-destructive" aria-hidden="true" />
              Despesas
            </span>
          </div>
        </CardContent>
      </Card>

      <FinancesBreakdownCard
        title="Receitas por categoria"
        emptyMessage="Nenhuma receita registrada neste mês."
        items={incomeByCategory}
        barClassName="bg-emerald-500"
      />

      <FinancesBreakdownCard
        title="Despesas por categoria"
        emptyMessage="Nenhuma despesa registrada neste mês."
        items={expenseByCategory}
        barClassName="bg-destructive"
      />

      <FinancesBreakdownCard
        title="Receitas por forma de pagamento"
        emptyMessage="Nenhum recebimento registrado neste mês."
        items={byPaymentMethod}
        barClassName="bg-primary"
      />

      <FinancesBreakdownCard
        title="Maiores receitas por paciente"
        emptyMessage="Nenhuma receita vinculada a pacientes neste mês."
        items={topPatients}
        barClassName="bg-primary"
      />
    </div>
  );
}
