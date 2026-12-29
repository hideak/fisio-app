"use client";

import { Sheet, SheetContent } from "@/components/ui/sheet";
import type {
  FinancialTransaction,
  FinancialTransactionInput,
  Patient,
} from "@/lib/data/types";

import TransactionFormBody from "./transaction-form-body";

interface TransactionFormSheetProps {
  open: boolean;
  transaction: FinancialTransaction | null;
  defaultDate: string;
  patients: Patient[];
  onClose: () => void;
  onSubmit: (input: FinancialTransactionInput) => void;
}

export default function TransactionFormSheet({
  open,
  transaction,
  defaultDate,
  patients,
  onClose,
  onSubmit,
}: TransactionFormSheetProps) {
  const formKey = `${transaction?.id ?? "new"}-${defaultDate}-${open ? "open" : "closed"}`;

  return (
    <Sheet open={open} onOpenChange={(nextOpen) => (!nextOpen ? onClose() : undefined)}>
      <SheetContent
        side="bottom"
        className="mx-auto flex h-[90dvh] w-full max-w-[480px] flex-col gap-0 rounded-t-2xl p-0"
      >
        <TransactionFormBody
          key={formKey}
          transaction={transaction}
          defaultDate={defaultDate}
          patients={patients}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      </SheetContent>
    </Sheet>
  );
}
