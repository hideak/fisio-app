"use client";

import { useMemo, useState, type FormEvent } from "react";

import type { Appointment, AppointmentInput, Patient } from "@/lib/data/types";

import type { AppointmentFormErrors, AppointmentFormValues } from "../types";
import {
  buildInitialAppointmentForm,
  findConflictingAppointment,
  formatCentsToInput,
  formValuesToAppointmentInput,
  validateAppointmentForm,
} from "../utils";

interface UseAppointmentFormParams {
  appointment: Appointment | null;
  defaultDate: string;
  patients: Patient[];
  appointments: Appointment[];
  onSubmit: (input: AppointmentInput) => void;
}

export function useAppointmentForm({
  appointment,
  defaultDate,
  patients,
  appointments,
  onSubmit,
}: UseAppointmentFormParams) {
  const [values, setValues] = useState<AppointmentFormValues>(() =>
    buildInitialAppointmentForm(appointment, defaultDate, patients)
  );
  const [errors, setErrors] = useState<AppointmentFormErrors>({});

  const conflictingAppointment = useMemo(() => {
    if (!values.date || !/^\d{2}:\d{2}$/.test(values.startTime)) {
      return null;
    }

    return findConflictingAppointment(
      {
        id: appointment?.id,
        date: values.date,
        startTime: values.startTime,
        durationMinutes: values.durationMinutes,
      },
      appointments
    );
  }, [appointment?.id, appointments, values.date, values.durationMinutes, values.startTime]);

  function setField<K extends keyof AppointmentFormValues>(
    field: K,
    nextValue: AppointmentFormValues[K]
  ) {
    setValues((prev) => {
      if (field === "patientId") {
        const selected = patients.find((item) => item.id === nextValue);
        if (selected) {
          return {
            ...prev,
            patientId: selected.id,
            location: selected.attendanceLocation,
            sessionValue: formatCentsToInput(selected.sessionValueCents),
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
    const validationErrors = validateAppointmentForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit(formValuesToAppointmentInput(values));
  }

  return {
    values,
    errors,
    conflictingAppointment,
    setField,
    handleSubmit,
  };
}
