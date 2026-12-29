"use client";

import Link from "next/link";
import { UserPlus } from "lucide-react";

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
import { Textarea } from "@/components/ui/textarea";
import type {
  Appointment,
  AppointmentInput,
  AppointmentStatus,
  AttendanceLocation,
  Patient,
} from "@/lib/data/types";

import {
  APPOINTMENT_STATUS_OPTIONS,
  DURATION_OPTIONS,
  LOCATION_OPTIONS,
  PLAN_SHORT_LABELS,
} from "../constants";
import { useAppointmentForm } from "../hooks/use-appointment-form";
import AppointmentTimeFields from "./appointment-time-fields";

interface AppointmentFormBodyProps {
  appointment: Appointment | null;
  defaultDate: string;
  patients: Patient[];
  appointments: Appointment[];
  onClose: () => void;
  onSubmit: (input: AppointmentInput) => void;
}

const SELECT_CLASS =
  "h-9 w-full rounded-md border border-input bg-background px-2.5 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30";

export default function AppointmentFormBody({
  appointment,
  defaultDate,
  patients,
  appointments,
  onClose,
  onSubmit,
}: AppointmentFormBodyProps) {
  const { values, errors, conflictingAppointment, setField, handleSubmit } =
    useAppointmentForm({
      appointment,
      defaultDate,
      patients,
      appointments,
      onSubmit,
    });

  const isEditing = appointment !== null;
  const title = isEditing ? "Editar agendamento" : "Novo agendamento";
  const description = isEditing
    ? "Ajuste horário, paciente, status ou observações."
    : "Escolha o paciente e o horário para marcar a sessão.";
  const conflictPatientName = conflictingAppointment
    ? patients.find((item) => item.id === conflictingAppointment.patientId)
        ?.fullName ?? "outro paciente"
    : "";

  if (patients.length === 0) {
    return (
      <>
        <SheetHeader className="border-b border-border/80 pr-12">
          <SheetTitle className="text-lg">{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <UserPlus className="size-6" aria-hidden="true" />
          </div>
          <p className="font-medium text-foreground">
            Cadastre um paciente primeiro
          </p>
          <p className="text-sm text-muted-foreground">
            Cadastre ao menos um paciente para criar um agendamento.
          </p>
          <Button render={<Link href="/app/patients" />} onClick={onClose}>
            Ir para Pacientes
          </Button>
        </div>
      </>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
      <SheetHeader className="border-b border-border/80 pr-12">
        <SheetTitle className="text-lg">{title}</SheetTitle>
        <SheetDescription>{description}</SheetDescription>
      </SheetHeader>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <FieldGroup className="gap-4">
          <Field className="gap-1.5" data-invalid={Boolean(errors.patientId)}>
            <FieldLabel htmlFor="apt-patient">Paciente *</FieldLabel>
            <select
              id="apt-patient"
              value={values.patientId}
              aria-invalid={Boolean(errors.patientId)}
              onChange={(event) => setField("patientId", event.target.value)}
              className={SELECT_CLASS}
            >
              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.fullName} ({PLAN_SHORT_LABELS[patient.plan]})
                </option>
              ))}
            </select>
            <FieldError>{errors.patientId}</FieldError>
          </Field>

          <AppointmentTimeFields
            date={values.date}
            startTime={values.startTime}
            dateError={errors.date}
            timeError={errors.startTime}
            conflictingAppointment={conflictingAppointment}
            conflictPatientName={conflictPatientName}
            onDateChange={(value) => setField("date", value)}
            onTimeChange={(value) => setField("startTime", value)}
          />

          <div className="grid grid-cols-2 gap-3">
            <Field className="gap-1.5">
              <FieldLabel htmlFor="apt-duration">Duração</FieldLabel>
              <select
                id="apt-duration"
                value={String(values.durationMinutes)}
                onChange={(e) => setField("durationMinutes", Number(e.target.value))}
                className={SELECT_CLASS}
              >
                {DURATION_OPTIONS.map((option) => (
                  <option key={option.value} value={String(option.value)}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field className="gap-1.5">
              <FieldLabel htmlFor="apt-location">Modalidade</FieldLabel>
              <select
                id="apt-location"
                value={values.location}
                onChange={(e) =>
                  setField("location", e.target.value as AttendanceLocation)
                }
                className={SELECT_CLASS}
              >
                {LOCATION_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field className="gap-1.5" data-invalid={Boolean(errors.sessionValue)}>
              <FieldLabel htmlFor="apt-value">Valor (R$)</FieldLabel>
              <Input
                id="apt-value"
                inputMode="decimal"
                placeholder="140,00"
                value={values.sessionValue}
                aria-invalid={Boolean(errors.sessionValue)}
                onChange={(e) => setField("sessionValue", e.target.value)}
              />
              <FieldError>{errors.sessionValue}</FieldError>
            </Field>

            <Field className="gap-1.5">
              <FieldLabel htmlFor="apt-status">Status</FieldLabel>
              <select
                id="apt-status"
                value={values.status}
                onChange={(e) =>
                  setField("status", e.target.value as AppointmentStatus)
                }
                className={SELECT_CLASS}
              >
                {APPOINTMENT_STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field className="gap-1.5">
            <FieldLabel htmlFor="apt-notes">Observações da sessão</FieldLabel>
            <Textarea
              id="apt-notes"
              placeholder="Ex.: levar faixas elásticas, reavaliar dor..."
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
          {isEditing ? "Salvar alterações" : "Confirmar"}
        </Button>
      </SheetFooter>
    </form>
  );
}
