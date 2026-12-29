"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type {
  FinancialTransaction,
  FinancialTransactionInput,
  Patient,
  PaymentMethod,
  TransactionCategory,
  TransactionStatus,
  TransactionType,
} from "@/lib/data/types";

import {
  EXPENSE_CATEGORY_OPTIONS,
  INCOME_CATEGORY_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
} from "../constants";
import { useTransactionForm } from "../hooks/use-transaction-form";

interface TransactionFormBodyProps {
  transaction: FinancialTransaction | null;
  defaultDate: string;
  patients: Patient[];
  onClose: () => void;
  onSubmit: (input: FinancialTransactionInput) => void;
}

const SELECT_CLASS =
  "h-9 w-full rounded-md border border-input bg-background px-2.5 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30";

export default function TransactionFormBody({
  transaction,
  defaultDate,
  patients,
  onClose,
  onSubmit,
}: TransactionFormBodyProps) {
  const { values, errors, setType, setField, handleSubmit } =
    useTransactionForm({
      transaction,
      defaultDate,
      patients,
      onSubmit,
    });

  const isEditing = transaction !== null;
  const isIncome = values.type === "income";
  const categoryOptions = isIncome
    ? INCOME_CATEGORY_OPTIONS
    : EXPENSE_CATEGORY_OPTIONS;

  return (
    <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
      <SheetHeader className="border-b border-border/80 pr-12">
        <SheetTitle className="text-lg">
          {isEditing ? "Editar lançamento" : "Novo lançamento"}
        </SheetTitle>
        <SheetDescription>
          Registre recebimentos de pacientes ou despesas do atendimento.
        </SheetDescription>
      </SheetHeader>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <FieldGroup className="gap-4">
          <Tabs
            value={values.type}
            onValueChange={(value) => setType(String(value) as TransactionType)}
            className="w-full"
          >
            <TabsList className="w-full">
              <TabsTrigger value="income">Receita</TabsTrigger>
              <TabsTrigger value="expense">Despesa</TabsTrigger>
            </TabsList>
          </Tabs>

          {isIncome && patients.length > 0 ? (
            <Field className="gap-1.5">
              <FieldLabel htmlFor="txn-patient">Paciente (opcional)</FieldLabel>
              <select
                id="txn-patient"
                value={values.patientId}
                onChange={(e) => setField("patientId", e.target.value)}
                className={SELECT_CLASS}
              >
                <option value="">Sem vínculo com paciente</option>
                {patients.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.fullName}
                  </option>
                ))}
              </select>
            </Field>
          ) : null}

          <Field className="gap-1.5" data-invalid={Boolean(errors.description)}>
            <FieldLabel htmlFor="txn-description">Descrição *</FieldLabel>
            <Input
              id="txn-description"
              placeholder={
                isIncome
                  ? "Ex.: Plano de 8 sessões — Mariana"
                  : "Ex.: Combustível, faixas elásticas..."
              }
              value={values.description}
              aria-invalid={Boolean(errors.description)}
              onChange={(e) => setField("description", e.target.value)}
            />
            <FieldError>{errors.description}</FieldError>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field className="gap-1.5" data-invalid={Boolean(errors.amount)}>
              <FieldLabel htmlFor="txn-amount">Valor (R$) *</FieldLabel>
              <Input
                id="txn-amount"
                inputMode="decimal"
                placeholder="150,00"
                value={values.amount}
                aria-invalid={Boolean(errors.amount)}
                onChange={(e) => setField("amount", e.target.value)}
              />
              <FieldError>{errors.amount}</FieldError>
            </Field>

            <Field className="gap-1.5" data-invalid={Boolean(errors.date)}>
              <FieldLabel htmlFor="txn-date">Data *</FieldLabel>
              <Input
                id="txn-date"
                type="date"
                value={values.date}
                aria-invalid={Boolean(errors.date)}
                onChange={(e) => setField("date", e.target.value)}
              />
              <FieldError>{errors.date}</FieldError>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field className="gap-1.5">
              <FieldLabel htmlFor="txn-category">Categoria</FieldLabel>
              <select
                id="txn-category"
                value={values.category}
                onChange={(e) =>
                  setField("category", e.target.value as TransactionCategory)
                }
                className={SELECT_CLASS}
              >
                {categoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field className="gap-1.5">
              <FieldLabel htmlFor="txn-status">Status</FieldLabel>
              <select
                id="txn-status"
                value={values.status}
                onChange={(e) =>
                  setField("status", e.target.value as TransactionStatus)
                }
                className={SELECT_CLASS}
              >
                <option value="paid">Pago</option>
                <option value="pending">Pendente</option>
              </select>
            </Field>
          </div>

          <Field className="gap-1.5">
            <FieldLabel htmlFor="txn-payment">Forma de pagamento</FieldLabel>
            <select
              id="txn-payment"
              value={values.paymentMethod}
              onChange={(e) =>
                setField("paymentMethod", e.target.value as PaymentMethod)
              }
              className={SELECT_CLASS}
            >
              {PAYMENT_METHOD_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Field>

          <Field className="gap-1.5">
            <FieldLabel htmlFor="txn-notes">Observações</FieldLabel>
            <Textarea
              id="txn-notes"
              placeholder="Detalhes do pagamento, comprovante ou anotação..."
              value={values.notes}
              onChange={(e) => setField("notes", e.target.value)}
            />
          </Field>
        </FieldGroup>
      </div>

      <SheetFooter className="flex-row gap-2 border-t border-border/80 bg-background">
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={onClose}
        >
          Cancelar
        </Button>
        <Button type="submit" className="flex-1">
          {isEditing ? "Salvar alterações" : "Salvar lançamento"}
        </Button>
      </SheetFooter>
    </form>
  );
}
