"use client";

import { AlertTriangle } from "lucide-react";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { Appointment } from "@/lib/data/types";
import { cn } from "@/lib/utils";

import { QUICK_TIME_SLOTS } from "../constants";
import { calculateEndTime } from "../utils";

interface AppointmentTimeFieldsProps {
  date: string;
  startTime: string;
  dateError?: string;
  timeError?: string;
  conflictingAppointment: Appointment | null;
  conflictPatientName: string;
  onDateChange: (value: string) => void;
  onTimeChange: (value: string) => void;
}

export default function AppointmentTimeFields({
  date,
  startTime,
  dateError,
  timeError,
  conflictingAppointment,
  conflictPatientName,
  onDateChange,
  onTimeChange,
}: AppointmentTimeFieldsProps) {
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <Field className="gap-1.5" data-invalid={Boolean(dateError)}>
          <FieldLabel htmlFor="apt-date">Data *</FieldLabel>
          <Input
            id="apt-date"
            type="date"
            value={date}
            aria-invalid={Boolean(dateError)}
            onChange={(e) => onDateChange(e.target.value)}
          />
          <FieldError>{dateError}</FieldError>
        </Field>

        <Field className="gap-1.5" data-invalid={Boolean(timeError)}>
          <FieldLabel htmlFor="apt-time">Horário *</FieldLabel>
          <Input
            id="apt-time"
            type="time"
            value={startTime}
            aria-invalid={Boolean(timeError)}
            onChange={(e) => onTimeChange(e.target.value)}
          />
          <FieldError>{timeError}</FieldError>
        </Field>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          Horários rápidos
        </span>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_TIME_SLOTS.map((slot) => {
            const isSelected = startTime === slot;
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onTimeChange(slot)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-xs font-medium tabular-nums transition-colors",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                )}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      {conflictingAppointment ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-300"
        >
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            Atenção: este horário conflita com{" "}
            <strong>{conflictPatientName}</strong> (
            {conflictingAppointment.startTime}–
            {calculateEndTime(
              conflictingAppointment.startTime,
              conflictingAppointment.durationMinutes
            )}
            ).
          </span>
        </div>
      ) : null}
    </>
  );
}
