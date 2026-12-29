"use client";

import { ChevronRight, MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Appointment, Patient } from "@/lib/data/types";
import { cn } from "@/lib/utils";

import {
  APPOINTMENT_STATUS_CLASSES,
  APPOINTMENT_STATUS_LABELS,
  LOCATION_LABELS,
} from "../constants";
import { calculateEndTime } from "../utils";

interface AppointmentCardProps {
  appointment: Appointment;
  patient: Patient | undefined;
  onSelect: (id: string) => void;
}

export default function AppointmentCard({
  appointment,
  patient,
  onSelect,
}: AppointmentCardProps) {
  const endTime = calculateEndTime(
    appointment.startTime,
    appointment.durationMinutes
  );
  const patientName = patient?.fullName ?? "Paciente removido";
  const neighborhood = patient?.address.neighborhood ?? "";
  const isCancelled = appointment.status === "cancelled";

  return (
    <button
      type="button"
      onClick={() => onSelect(appointment.id)}
      className="w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Card
        size="sm"
        className={cn(
          "flex-row items-center gap-3 px-3.5 transition-colors hover:ring-primary/40",
          isCancelled ? "opacity-65" : null
        )}
      >
        <div className="flex w-13 shrink-0 flex-col items-center justify-center rounded-lg bg-muted/70 px-1.5 py-2 tabular-nums">
          <span className="text-sm font-bold leading-none text-foreground">
            {appointment.startTime}
          </span>
          <span className="mt-1 text-[11px] leading-none text-muted-foreground">
            {endTime}
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex items-start justify-between gap-2">
            <span
              className={cn(
                "truncate font-medium text-foreground",
                isCancelled ? "line-through" : null
              )}
            >
              {patientName}
            </span>
            <Badge
              variant="outline"
              className={cn(APPOINTMENT_STATUS_CLASSES[appointment.status])}
            >
              {APPOINTMENT_STATUS_LABELS[appointment.status]}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" aria-hidden="true" />
              {LOCATION_LABELS[appointment.location]}
              {neighborhood && appointment.location === "home_care"
                ? ` • ${neighborhood}`
                : ""}
            </span>
            <span>{appointment.durationMinutes} min</span>
          </div>

          {appointment.notes ? (
            <p className="truncate text-xs text-muted-foreground">
              {appointment.notes}
            </p>
          ) : null}
        </div>

        <ChevronRight
          className="size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
      </Card>
    </button>
  );
}
