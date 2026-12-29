"use client";

import { Sheet, SheetContent } from "@/components/ui/sheet";
import type {
  FinancialTransaction,
  Patient,
  TransactionStatus,
} from "@/lib/data/types";

import TransactionDetailBody from "./transaction-detail-body";

interface TransactionDetailSheetProps {
  transaction: FinancialTransaction | null;
  patient: Patient | undefined;
  onClose: () => void;
  onEdit: (transaction: FinancialTransaction) => void;
  onStatusChange: (
    transaction: FinancialTransaction,
    status: TransactionStatus
  ) => void;
  onDelete: (id: string) => void;
}

export default function TransactionDetailSheet({
  transaction,
  patient,
  onClose,
  onEdit,
  onStatusChange,
  onDelete,
}: TransactionDetailSheetProps) {
  return (
    <Sheet
      open={transaction !== null}
      onOpenChange={(open) => (!open ? onClose() : undefined)}
    >
      <SheetContent
        side="bottom"
        className="mx-auto flex h-[82dvh] w-full max-w-[480px] flex-col gap-0 rounded-t-2xl p-0"
      >
        {transaction ? (
          <TransactionDetailBody
            transaction={transaction}
            patient={patient}
            onEdit={onEdit}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
          />
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
