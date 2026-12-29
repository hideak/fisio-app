"use client";

import { useState, type FormEvent } from "react";

import type { Patient, PatientInput, PatientPlan } from "@/lib/data/types";

import { PLAN_CATALOG } from "../constants";
import type {
  PatientFormErrors,
  PatientFormTab,
  PatientFormValues,
} from "../types";
import {
  formatCentsToInput,
  formatCepInput,
  formatCpfInput,
  formatPhoneInput,
  formValuesToPatientInput,
  getFirstErrorTab,
  patientToFormValues,
  validatePatientForm,
} from "../utils";

type FieldFormatter = (value: string) => string;

const FIELD_FORMATTERS: Partial<Record<keyof PatientFormValues, FieldFormatter>> = {
  phone: formatPhoneInput,
  emergencyPhone: formatPhoneInput,
  cpf: formatCpfInput,
  zipCode: formatCepInput,
  state: (value) => value.replace(/[^a-zA-Z]/g, "").slice(0, 2).toUpperCase(),
};

interface UsePatientFormParams {
  initialPatient: Patient | null;
  onSubmit: (input: PatientInput) => void;
}

export function usePatientForm({ initialPatient, onSubmit }: UsePatientFormParams) {
  const [values, setValues] = useState<PatientFormValues>(() =>
    patientToFormValues(initialPatient)
  );
  const [errors, setErrors] = useState<PatientFormErrors>({});
  const [activeTab, setActiveTab] = useState<PatientFormTab>("personal");

  function setField<K extends keyof PatientFormValues>(
    field: K,
    rawValue: PatientFormValues[K]
  ) {
    const formatter = FIELD_FORMATTERS[field];
    const nextValue =
      formatter && typeof rawValue === "string"
        ? (formatter(rawValue) as PatientFormValues[K])
        : rawValue;

    setValues((prev) => {
      if (field === "plan") {
        const planMeta = PLAN_CATALOG[nextValue as PatientPlan];
        return {
          ...prev,
          plan: planMeta.value,
          sessionValue: formatCentsToInput(planMeta.sessionPriceCents),
          frequency: planMeta.recommendedFrequency,
        };
      }

      return { ...prev, [field]: nextValue };
    });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validatePatientForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstTab = getFirstErrorTab(validationErrors);
      if (firstTab) setActiveTab(firstTab);
      return;
    }

    onSubmit(formValuesToPatientInput(values));
  }

  return {
    values,
    errors,
    activeTab,
    setActiveTab,
    setField,
    handleSubmit,
  };
}
