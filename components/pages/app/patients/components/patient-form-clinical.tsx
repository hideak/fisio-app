"use client";

import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

import type { PatientFormValues } from "../types";

interface PatientFormClinicalProps {
  values: PatientFormValues;
  onChange: <K extends keyof PatientFormValues>(
    field: K,
    value: PatientFormValues[K]
  ) => void;
}

export default function PatientFormClinical({
  values,
  onChange,
}: PatientFormClinicalProps) {
  return (
    <FieldGroup className="gap-4">
      <Field className="gap-1.5">
        <FieldLabel htmlFor="patient-complaint">Queixa principal</FieldLabel>
        <Textarea
          id="patient-complaint"
          placeholder="Descreva a dor, limitação ou motivo da fisioterapia..."
          value={values.chiefComplaint}
          onChange={(e) => onChange("chiefComplaint", e.target.value)}
        />
      </Field>

      <Field className="gap-1.5">
        <FieldLabel htmlFor="patient-history">
          Histórico médico e lesões
        </FieldLabel>
        <Textarea
          id="patient-history"
          placeholder="Cirurgias, diagnósticos, exames, medicações em uso..."
          value={values.medicalHistory}
          onChange={(e) => onChange("medicalHistory", e.target.value)}
        />
      </Field>

      <Field className="gap-1.5">
        <FieldLabel htmlFor="patient-restrictions">
          Restrições e contraindicações
        </FieldLabel>
        <Textarea
          id="patient-restrictions"
          placeholder="Cuidados, movimentos a evitar, alergias..."
          value={values.restrictions}
          onChange={(e) => onChange("restrictions", e.target.value)}
        />
      </Field>

      <Field className="gap-1.5">
        <FieldLabel htmlFor="patient-goals">
          Objetivos do tratamento
        </FieldLabel>
        <Textarea
          id="patient-goals"
          placeholder="Ex.: reduzir dor, reabilitação trauma-ortopédica, Pilates ou Dry Needling..."
          value={values.treatmentGoals}
          onChange={(e) => onChange("treatmentGoals", e.target.value)}
        />
      </Field>

      <Field className="gap-1.5">
        <FieldLabel htmlFor="patient-notes">Observações gerais</FieldLabel>
        <Textarea
          id="patient-notes"
          placeholder="Preferências de atendimento, equipamentos domiciliares, recados..."
          value={values.notes}
          onChange={(e) => onChange("notes", e.target.value)}
        />
      </Field>
    </FieldGroup>
  );
}
