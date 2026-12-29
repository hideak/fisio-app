"use client";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import {
  FREQUENCY_OPTIONS,
  LOCATION_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  PLAN_OPTIONS,
  STATUS_OPTIONS,
} from "../constants";
import type { PatientFormErrors, PatientFormValues } from "../types";
import {
  calculatePlanPricing,
  formatCurrencyBRL,
  parseCurrencyToCents,
} from "../utils";
import FormSelectField from "./form-select-field";

interface PatientFormPlanProps {
  values: PatientFormValues;
  errors: PatientFormErrors;
  onChange: <K extends keyof PatientFormValues>(
    field: K,
    value: PatientFormValues[K]
  ) => void;
}

export default function PatientFormPlan({
  values,
  errors,
  onChange,
}: PatientFormPlanProps) {
  const { meta, totalPackageCents, savingsCents } = calculatePlanPricing(
    values.plan,
    parseCurrencyToCents(values.sessionValue)
  );

  return (
    <FieldGroup className="gap-4">
      <div className="grid grid-cols-2 gap-3">
        <FormSelectField
          id="patient-status"
          label="Status"
          value={values.status}
          options={STATUS_OPTIONS}
          onChange={(value) => onChange("status", value)}
        />
        <FormSelectField
          id="patient-location"
          label="Modalidade"
          value={values.attendanceLocation}
          options={LOCATION_OPTIONS}
          onChange={(value) => onChange("attendanceLocation", value)}
        />
      </div>

      <FormSelectField
        id="patient-plan"
        label="Plano contratado"
        value={values.plan}
        options={PLAN_OPTIONS}
        onChange={(value) => onChange("plan", value)}
      />

      <div className="flex flex-col gap-1 rounded-lg border border-primary/25 bg-primary/5 p-3 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium text-foreground">{meta.label}</span>
          <span className="font-semibold text-primary">
            Total: {formatCurrencyBRL(totalPackageCents)}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-muted-foreground">
          <span>{meta.sessionDurationMinutes} min / sessão</span>
          <span>•</span>
          <span>{meta.durationLabel}</span>
          {savingsCents > 0 ? (
            <>
              <span>•</span>
              <span className="font-medium text-primary">
                Economia de {formatCurrencyBRL(savingsCents)}
              </span>
            </>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <FormSelectField
          id="patient-frequency"
          label="Frequência de visita"
          value={values.frequency}
          options={FREQUENCY_OPTIONS}
          onChange={(value) => onChange("frequency", value)}
        />
        <p className="text-xs text-muted-foreground">
          Ritmo ideal recomendado: 2x ou 3x por semana.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field className="gap-1.5" data-invalid={Boolean(errors.sessionValue)}>
          <FieldLabel htmlFor="patient-session-value">Valor / sessão (R$)</FieldLabel>
          <Input
            id="patient-session-value"
            inputMode="decimal"
            placeholder="140,00"
            value={values.sessionValue}
            aria-invalid={Boolean(errors.sessionValue)}
            onChange={(e) => onChange("sessionValue", e.target.value)}
          />
          <FieldError>{errors.sessionValue}</FieldError>
        </Field>

        <FormSelectField
          id="patient-payment-method"
          label="Pagamento"
          value={values.paymentMethod}
          options={PAYMENT_METHOD_OPTIONS}
          onChange={(value) => onChange("paymentMethod", value)}
        />
      </div>

      <Field className="gap-1.5">
        <FieldLabel htmlFor="patient-start-date">Início do acompanhamento</FieldLabel>
        <Input
          id="patient-start-date"
          type="date"
          value={values.startDate}
          onChange={(e) => onChange("startDate", e.target.value)}
        />
      </Field>

      <Field className="gap-1.5">
        <FieldLabel htmlFor="patient-preferred-schedule">
          Preferência de dias e horários
        </FieldLabel>
        <Input
          id="patient-preferred-schedule"
          placeholder="Ex.: Terças e quintas, às 09h"
          value={values.preferredSchedule}
          onChange={(e) => onChange("preferredSchedule", e.target.value)}
        />
      </Field>
    </FieldGroup>
  );
}
