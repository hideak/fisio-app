"use client";

import { useState, type FormEvent } from "react";

import type {
  FinancialTransaction,
  FinancialTransactionInput,
  Patient,
  TransactionType,
} from "@/lib/data/types";

import type { TransactionFormErrors, TransactionFormValues } from "../types";
import {
  buildInitialTransactionForm,
  formatCentsToInput,
  formValuesToTransactionInput,
  validateTransactionForm,
} from "../utils";

interface UseTransactionFormParams {
  transaction: FinancialTransaction | null;
  defaultDate: string;
  patients: Patient[];
  onSubmit: (input: FinancialTransactionInput) => void;
}

export function useTransactionForm({
  transaction,
  defaultDate,
  patients,
  onSubmit,
}: UseTransactionFormParams) {
  const [values, setValues] = useState<TransactionFormValues>(() =>
    buildInitialTransactionForm(transaction, defaultDate)
  );
  const [errors, setErrors] = useState<TransactionFormErrors>({});

  function setType(nextType: TransactionType) {
    setValues((prev) => ({
      ...prev,
      type: nextType,
      category: nextType === "income" ? "session" : "transport",
      patientId: nextType === "income" ? prev.patientId : "",
    }));
  }

  function setField<K extends keyof TransactionFormValues>(
    field: K,
    nextValue: TransactionFormValues[K]
  ) {
    setValues((prev) => {
      if (field === "patientId" && typeof nextValue === "string" && nextValue) {
        const patient = patients.find((item) => item.id === nextValue);
        if (patient) {
          const firstName = patient.fullName.split(" ")[0] ?? patient.fullName;
          return {
            ...prev,
            patientId: patient.id,
            paymentMethod: patient.paymentMethod,
            amount:
              prev.amount || patient.sessionValueCents === null
                ? prev.amount
                : formatCentsToInput(patient.sessionValueCents),
            description: prev.description || `Atendimento — ${firstName}`,
          };
        }
      }

      return { ...prev, [field]: nextValue };
    });

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateTransactionForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit(formValuesToTransactionInput(values));
  }

  return {
    values,
    errors,
    setType,
    setField,
    handleSubmit,
  };
}
