"use client";

import Link from "next/link";
import { Check, ChevronRight, MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Appointment, Patient } from "@/lib/data/types";
import { cn } from "@/lib/utils";

import {
  APPOINTMENT_STATUS_CLASSES,
  APPOINTMENT_STATUS_LABELS,
  calculateEndTime,
} from "../utils";

interface HomeTodayScheduleProps {
  isLoaded: boolean;
  appointments: Appointment[];
  patientMap: Map<string, Patient>;
  onConfirmAppointment: (appointment: Appointment) => void;
}

export default function HomeTodaySchedule({
  isLoaded,
  appointments,
  patientMap,
  onConfirmAppointment,
}: HomeTodayScheduleProps) {
  return (
    <Card size="sm">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-sm">Atendimentos de hoje</CardTitle>
        <Link
          href="/app/schedule"
          className="inline-flex items-center gap-0.5 text-xs font-medium text-primary hover:underline"
        >
          Ver agenda
          <ChevronRight className="size-3.5" aria-hidden="true" />
        </Link>
      </CardHeader>

      <CardContent className="gap-0 px-0">
        {!isLoaded ? (
          <div className="px-4 pb-2">
            <div className="h-14 animate-pulse rounded-lg bg-muted" />
          </div>
        ) : null}

        {isLoaded && appointments.length === 0 ? (
          <p className="px-4 py-3 text-sm text-muted-foreground">
            Nenhum atendimento marcado para hoje.
          </p>
        ) : null}

        {isLoaded && appointments.length > 0
          ? appointments.map((appointment, index) => {
              const patient = patientMap.get(appointment.patientId);
              const name = patient?.fullName ?? "Paciente removido";
              const neighborhood = patient?.address.neighborhood ?? "";
              const endTime = calculateEndTime(
                appointment.startTime,
                appointment.durationMinutes
              );

              return (
                <div key={appointment.id}>
                  {index > 0 ? <Separator /> : null}
                  <div className="flex items-center gap-3 px-4 py-3">
                    <div className="flex w-12 shrink-0 flex-col items-center rounded-md bg-muted/70 px-1 py-1.5 text-[11px] tabular-nums">
                      <span className="font-bold leading-none text-foreground">
                        {appointment.startTime}
                      </span>
                      <span className="mt-0.5 leading-none text-muted-foreground">
                        {endTime}
                      </span>
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-medium text-foreground">
                          {name}
                        </span>
                        <Badge
                          variant="outline"
                          className={cn(APPOINTMENT_STATUS_CLASSES[appointment.status])}
                        >
                          {APPOINTMENT_STATUS_LABELS[appointment.status]}
                        </Badge>
                      </div>
                      {neighborhood ? (
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="size-3" aria-hidden="true" />
                          {neighborhood}
                        </span>
                      ) : null}
                    </div>

                    {appointment.status === "scheduled" ? (
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        onClick={() => onConfirmAppointment(appointment)}
                      >
                        <Check aria-hidden="true" />
                        Confirmar
                      </Button>
                    ) : null}
                  </div>
                </div>
              );
            })
          : null}
      </CardContent>
    </Card>
  );
}
