"use client";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { GENDER_OPTIONS } from "../constants";
import type { PatientFormErrors, PatientFormValues } from "../types";
import FormSelectField from "./form-select-field";

interface PatientFormPersonalProps {
  values: PatientFormValues;
  errors: PatientFormErrors;
  onChange: <K extends keyof PatientFormValues>(
    field: K,
    value: PatientFormValues[K]
  ) => void;
}

export default function PatientFormPersonal({
  values,
  errors,
  onChange,
}: PatientFormPersonalProps) {
  return (
    <FieldGroup className="gap-5">
      <Field className="gap-1.5" data-invalid={Boolean(errors.fullName)}>
        <FieldLabel htmlFor="patient-full-name">Nome completo *</FieldLabel>
        <Input
          id="patient-full-name"
          placeholder="Ex.: Mariana Costa Almeida"
          value={values.fullName}
          aria-invalid={Boolean(errors.fullName)}
          onChange={(e) => onChange("fullName", e.target.value)}
        />
        <FieldError>{errors.fullName}</FieldError>
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field className="gap-1.5">
          <FieldLabel htmlFor="patient-birth-date">Nascimento</FieldLabel>
          <Input
            id="patient-birth-date"
            type="date"
            value={values.birthDate}
            onChange={(e) => onChange("birthDate", e.target.value)}
          />
        </Field>

        <FormSelectField
          id="patient-gender"
          label="Sexo"
          value={values.gender}
          options={GENDER_OPTIONS}
          onChange={(value) => onChange("gender", value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field className="gap-1.5" data-invalid={Boolean(errors.phone)}>
          <FieldLabel htmlFor="patient-phone">Telefone / WhatsApp *</FieldLabel>
          <Input
            id="patient-phone"
            inputMode="tel"
            placeholder="(19) 99999-9999"
            value={values.phone}
            aria-invalid={Boolean(errors.phone)}
            onChange={(e) => onChange("phone", e.target.value)}
          />
          <FieldError>{errors.phone}</FieldError>
        </Field>

        <Field className="gap-1.5" data-invalid={Boolean(errors.cpf)}>
          <FieldLabel htmlFor="patient-cpf">CPF</FieldLabel>
          <Input
            id="patient-cpf"
            inputMode="numeric"
            placeholder="000.000.000-00"
            value={values.cpf}
            aria-invalid={Boolean(errors.cpf)}
            onChange={(e) => onChange("cpf", e.target.value)}
          />
          <FieldError>{errors.cpf}</FieldError>
        </Field>
      </div>

      <Field className="gap-1.5" data-invalid={Boolean(errors.email)}>
        <FieldLabel htmlFor="patient-email">E-mail</FieldLabel>
        <Input
          id="patient-email"
          type="email"
          placeholder="paciente@email.com"
          value={values.email}
          aria-invalid={Boolean(errors.email)}
          onChange={(e) => onChange("email", e.target.value)}
        />
        <FieldError>{errors.email}</FieldError>
      </Field>

      <Field className="gap-1.5">
        <FieldLabel htmlFor="patient-profession">Profissão</FieldLabel>
        <Input
          id="patient-profession"
          placeholder="Ex.: Arquiteta, Professor..."
          value={values.profession}
          onChange={(e) => onChange("profession", e.target.value)}
        />
      </Field>

      <FieldSet className="gap-3 rounded-lg border border-border/80 bg-muted/30 p-3">
        <FieldLegend variant="label" className="mb-0 text-muted-foreground">
          Contato de emergência
        </FieldLegend>
        <Field className="gap-1.5">
          <FieldLabel htmlFor="patient-emergency-name">Nome</FieldLabel>
          <Input
            id="patient-emergency-name"
            placeholder="Nome do responsável ou familiar"
            value={values.emergencyName}
            onChange={(e) => onChange("emergencyName", e.target.value)}
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field className="gap-1.5">
            <FieldLabel htmlFor="patient-emergency-phone">Telefone</FieldLabel>
            <Input
              id="patient-emergency-phone"
              inputMode="tel"
              placeholder="(19) 99999-9999"
              value={values.emergencyPhone}
              onChange={(e) => onChange("emergencyPhone", e.target.value)}
            />
          </Field>
          <Field className="gap-1.5">
            <FieldLabel htmlFor="patient-emergency-rel">Vínculo</FieldLabel>
            <Input
              id="patient-emergency-rel"
              placeholder="Cônjuge, mãe..."
              value={values.emergencyRelationship}
              onChange={(e) => onChange("emergencyRelationship", e.target.value)}
            />
          </Field>
        </div>
      </FieldSet>
    </FieldGroup>
  );
}
