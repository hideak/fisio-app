"use client";

import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import type { PatientFormValues } from "../types";

interface PatientFormAddressProps {
  values: PatientFormValues;
  onChange: <K extends keyof PatientFormValues>(
    field: K,
    value: PatientFormValues[K]
  ) => void;
}

export default function PatientFormAddress({
  values,
  onChange,
}: PatientFormAddressProps) {
  return (
    <FieldGroup className="gap-4">
      <div className="grid grid-cols-3 gap-3">
        <Field className="gap-1.5">
          <FieldLabel htmlFor="patient-zip">CEP</FieldLabel>
          <Input
            id="patient-zip"
            inputMode="numeric"
            placeholder="00000-000"
            value={values.zipCode}
            onChange={(e) => onChange("zipCode", e.target.value)}
          />
        </Field>
        <Field className="col-span-2 gap-1.5">
          <FieldLabel htmlFor="patient-neighborhood">Bairro</FieldLabel>
          <Input
            id="patient-neighborhood"
            placeholder="Ex.: Itaim Bibi"
            value={values.neighborhood}
            onChange={(e) => onChange("neighborhood", e.target.value)}
          />
        </Field>
      </div>

      <div className="grid grid-cols-4 gap-3">
        <Field className="col-span-3 gap-1.5">
          <FieldLabel htmlFor="patient-street">Rua / Avenida</FieldLabel>
          <Input
            id="patient-street"
            placeholder="Rua Joaquim Floriano"
            value={values.street}
            onChange={(e) => onChange("street", e.target.value)}
          />
        </Field>
        <Field className="gap-1.5">
          <FieldLabel htmlFor="patient-number">Nº</FieldLabel>
          <Input
            id="patient-number"
            placeholder="412"
            value={values.number}
            onChange={(e) => onChange("number", e.target.value)}
          />
        </Field>
      </div>

      <Field className="gap-1.5">
        <FieldLabel htmlFor="patient-complement">Complemento</FieldLabel>
        <Input
          id="patient-complement"
          placeholder="Apto, bloco, sala..."
          value={values.complement}
          onChange={(e) => onChange("complement", e.target.value)}
        />
      </Field>

      <div className="grid grid-cols-4 gap-3">
        <Field className="col-span-3 gap-1.5">
          <FieldLabel htmlFor="patient-city">Cidade</FieldLabel>
          <Input
            id="patient-city"
            placeholder="São Paulo"
            value={values.city}
            onChange={(e) => onChange("city", e.target.value)}
          />
        </Field>
        <Field className="gap-1.5">
          <FieldLabel htmlFor="patient-state">UF</FieldLabel>
          <Input
            id="patient-state"
            placeholder="SP"
            value={values.state}
            onChange={(e) => onChange("state", e.target.value)}
          />
        </Field>
      </div>

      <Field className="gap-1.5">
        <FieldLabel htmlFor="patient-reference">
          Ponto de referência / acesso
        </FieldLabel>
        <Textarea
          id="patient-reference"
          placeholder="Ex.: Portaria 24h, interfone, estacionamento..."
          value={values.reference}
          onChange={(e) => onChange("reference", e.target.value)}
        />
      </Field>
    </FieldGroup>
  );
}
