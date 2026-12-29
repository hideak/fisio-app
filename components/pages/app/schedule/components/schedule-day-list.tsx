"use client";

import { CalendarPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Appointment, Patient } from "@/lib/data/types";

import AppointmentCard from "./appointment-card";

interface ScheduleDayListProps {
  appointments: Appointment[];
  patientMap: Map<string, Patient>;
  isLoaded: boolean;
  onSelectAppointment: (id: string) => void;
  onCreateClick: () => void;
}

export default function ScheduleDayList({
  appointments,
  patientMap,
  isLoaded,
  onSelectAppointment,
  onCreateClick,
}: ScheduleDayListProps) {
  if (!isLoaded) {
    return (
      <div className="flex flex-col gap-2.5" aria-busy="true" aria-label="Carregando agenda">
        <div className="h-20 animate-pulse rounded-xl bg-muted" />
        <div className="h-20 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <Card className="items-center gap-3 px-6 py-10 text-center">
        <div className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CalendarPlus className="size-5" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-1">
          <p className="font-medium text-foreground">
            Nenhum atendimento neste dia
          </p>
          <p className="text-sm text-muted-foreground">
            Toque abaixo para agendar um paciente neste dia.
          </p>
        </div>
        <Button type="button" onClick={onCreateClick}>
          <CalendarPlus aria-hidden="true" />
          Agendar neste dia
        </Button>
      </Card>
    );
  }

  return (
    <ul className="flex flex-col gap-2.5" aria-label="Atendimentos do dia">
      {appointments.map((appointment) => (
        <li key={appointment.id}>
          <AppointmentCard
            appointment={appointment}
            patient={patientMap.get(appointment.patientId)}
            onSelect={onSelectAppointment}
          />
        </li>
      ))}
    </ul>
  );
}
