"use client";

import { Check, Clock, Pencil, Trash2 } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type {
  FinancialTransaction,
  Patient,
  TransactionStatus,
} from "@/lib/data/types";
import { cn } from "@/lib/utils";

import {
  PAYMENT_METHOD_LABELS,
  TRANSACTION_CATEGORY_LABELS,
  TRANSACTION_STATUS_CLASSES,
  TRANSACTION_STATUS_LABELS,
  TRANSACTION_TYPE_LABELS,
} from "../constants";
import { formatCurrencyBRL, formatDateBR } from "../utils";

interface TransactionDetailBodyProps {
  transaction: FinancialTransaction;
  patient: Patient | undefined;
  onEdit: (transaction: FinancialTransaction) => void;
  onStatusChange: (
    transaction: FinancialTransaction,
    status: TransactionStatus
  ) => void;
  onDelete: (id: string) => void;
}

export default function TransactionDetailBody({
  transaction,
  patient,
  onEdit,
  onStatusChange,
  onDelete,
}: TransactionDetailBodyProps) {
  const isIncome = transaction.type === "income";
  const isPaid = transaction.status === "paid";
  const nextStatus: TransactionStatus = isPaid ? "pending" : "paid";
  const toggleLabel = isPaid ? "Marcar como pendente" : "Marcar como pago";
  const ToggleIcon = isPaid ? Clock : Check;

  return (
    <>
      <SheetHeader className="border-b border-border/80 pr-12">
        <SheetTitle className="text-lg">{transaction.description}</SheetTitle>
        <SheetDescription className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <Badge
            variant="outline"
            className={cn(TRANSACTION_STATUS_CLASSES[transaction.status])}
          >
            {TRANSACTION_STATUS_LABELS[transaction.status]}
          </Badge>
          <span>{TRANSACTION_TYPE_LABELS[transaction.type]}</span>
          <span>•</span>
          <span>{formatDateBR(transaction.date)}</span>
        </SheetDescription>
      </SheetHeader>

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-4">
        <div className="flex items-center justify-between rounded-xl border border-border bg-muted/30 p-4">
          <span className="text-xs font-medium text-muted-foreground">Valor</span>
          <span
            className={cn(
              "text-2xl font-bold tabular-nums",
              isIncome
                ? "text-emerald-700 dark:text-emerald-400"
                : "text-destructive"
            )}
          >
            {isIncome ? "+" : "−"} {formatCurrencyBRL(transaction.amountCents)}
          </span>
        </div>

        <Button
          type="button"
          variant={isPaid ? "outline" : "default"}
          className="w-full"
          onClick={() => onStatusChange(transaction, nextStatus)}
        >
          <ToggleIcon aria-hidden="true" />
          {toggleLabel}
        </Button>

        <section className="flex flex-col gap-2 rounded-lg border border-border/80 bg-muted/25 p-3 text-sm">
          <DetailRow
            label="Categoria"
            value={TRANSACTION_CATEGORY_LABELS[transaction.category]}
          />
          <DetailRow
            label="Forma de pagamento"
            value={PAYMENT_METHOD_LABELS[transaction.paymentMethod]}
          />
          <DetailRow label="Data" value={formatDateBR(transaction.date)} />
          {patient ? <DetailRow label="Paciente" value={patient.fullName} /> : null}
          {transaction.notes ? (
            <DetailRow label="Observações" value={transaction.notes} />
          ) : null}
        </section>
      </div>

      <SheetFooter className="flex-row gap-2 border-t border-border/80 bg-background">
        <AlertDialog>
          <AlertDialogTrigger
            render={
              <Button variant="destructive" className="flex-1" type="button" />
            }
          >
            <Trash2 aria-hidden="true" />
            Excluir
          </AlertDialogTrigger>
          <AlertDialogContent size="sm">
            <AlertDialogHeader>
              <AlertDialogTitle>Excluir lançamento?</AlertDialogTitle>
              <AlertDialogDescription>
                “{transaction.description}” será removido permanentemente do seu
                controle financeiro.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction
                variant="destructive"
                onClick={() => onDelete(transaction.id)}
              >
                Excluir
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <Button
          type="button"
          className="flex-1"
          onClick={() => onEdit(transaction)}
        >
          <Pencil aria-hidden="true" />
          Editar
        </Button>
      </SheetFooter>
    </>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="whitespace-pre-line text-foreground">{value}</span>
    </div>
  );
}
