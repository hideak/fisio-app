"use client";

import { Plus, ReceiptText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { FinancialTransaction, Patient } from "@/lib/data/types";

import TransactionCard from "./transaction-card";

interface TransactionsListProps {
  transactions: FinancialTransaction[];
  patientMap: Map<string, Patient>;
  isLoaded: boolean;
  hasAnyInMonth: boolean;
  onSelectTransaction: (id: string) => void;
  onCreateClick: () => void;
  onClearFilter: () => void;
}

export default function TransactionsList({
  transactions,
  patientMap,
  isLoaded,
  hasAnyInMonth,
  onSelectTransaction,
  onCreateClick,
  onClearFilter,
}: TransactionsListProps) {
  if (!isLoaded) {
    return (
      <div className="flex flex-col gap-2.5" aria-busy="true">
        <div className="h-20 animate-pulse rounded-xl bg-muted" />
        <div className="h-20 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  if (!hasAnyInMonth) {
    return (
      <Card className="items-center gap-3 px-6 py-10 text-center">
        <div className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
          <ReceiptText className="size-5" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-1">
          <p className="font-medium text-foreground">
            Nenhum lançamento neste mês
          </p>
          <p className="text-sm text-muted-foreground">
            Registre recebimentos de pacientes ou despesas do seu atendimento.
          </p>
        </div>
        <Button type="button" onClick={onCreateClick}>
          <Plus aria-hidden="true" />
          Novo lançamento
        </Button>
      </Card>
    );
  }

  if (transactions.length === 0) {
    return (
      <Card className="items-center gap-3 px-6 py-8 text-center">
        <p className="text-sm font-medium text-foreground">
          Nenhum lançamento para este filtro
        </p>
        <Button type="button" variant="outline" size="sm" onClick={onClearFilter}>
          Ver todos do mês
        </Button>
      </Card>
    );
  }

  return (
    <ul className="flex flex-col gap-2.5" aria-label="Movimentações do mês">
      {transactions.map((transaction) => (
        <li key={transaction.id}>
          <TransactionCard
            transaction={transaction}
            patient={
              transaction.patientId
                ? patientMap.get(transaction.patientId)
                : undefined
            }
            onSelect={onSelectTransaction}
          />
        </li>
      ))}
    </ul>
  );
}
