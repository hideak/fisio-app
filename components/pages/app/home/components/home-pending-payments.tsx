"use client";

import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { FinancialTransaction, Patient } from "@/lib/data/types";

import { formatCurrencyBRL, formatShortDateBR } from "../utils";

interface HomePendingPaymentsProps {
  isLoaded: boolean;
  items: FinancialTransaction[];
  patientMap: Map<string, Patient>;
  onMarkPaid: (transaction: FinancialTransaction) => void;
}

export default function HomePendingPayments({
  isLoaded,
  items,
  patientMap,
  onMarkPaid,
}: HomePendingPaymentsProps) {
  const visibleItems = items.slice(0, 3);

  return (
    <Card size="sm">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-sm">Pagamentos pendentes</CardTitle>
        <Link
          href="/app/finances"
          className="inline-flex items-center gap-0.5 text-xs font-medium text-primary hover:underline"
        >
          Ver finanças
          <ChevronRight className="size-3.5" aria-hidden="true" />
        </Link>
      </CardHeader>

      <CardContent className="gap-0 px-0">
        {!isLoaded ? (
          <div className="px-4 pb-2">
            <div className="h-12 animate-pulse rounded-lg bg-muted" />
          </div>
        ) : null}

        {isLoaded && visibleItems.length === 0 ? (
          <p className="px-4 py-3 text-sm text-muted-foreground">
            Tudo em dia! Nenhum recebimento pendente.
          </p>
        ) : null}

        {isLoaded && visibleItems.length > 0
          ? visibleItems.map((item, index) => {
              const patientName = item.patientId
                ? patientMap.get(item.patientId)?.fullName
                : null;
              const subtitle = [patientName, formatShortDateBR(item.date)]
                .filter(Boolean)
                .join(" • ");

              return (
                <div key={item.id}>
                  {index > 0 ? <Separator /> : null}
                  <div className="flex items-center justify-between gap-2 px-4 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">
                        {item.description}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {subtitle}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-sm font-semibold tabular-nums text-foreground">
                        {formatCurrencyBRL(item.amountCents)}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-xs"
                        aria-label={`Marcar ${item.description} como pago`}
                        onClick={() => onMarkPaid(item)}
                      >
                        <Check aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })
          : null}
      </CardContent>
    </Card>
  );
}
