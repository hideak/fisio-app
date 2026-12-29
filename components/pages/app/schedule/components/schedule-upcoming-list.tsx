"use client";

import { CalendarCheck2 } from "lucide-react";

import { Card } from "@/components/ui/card";
import type { Appointment, Patient } from "@/lib/data/types";

import { formatDayHeading } from "../utils";
import AppointmentCard from "./appointment-card";

interface UpcomingGroup {
  date: string;
  items: Appointment[];
}

interface ScheduleUpcomingListProps {
  groups: UpcomingGroup[];
  todayIso: string;
  patientMap: Map<string, Patient>;
  isLoaded: boolean;
  onSelectAppointment: (id: string) => void;
}

export default function ScheduleUpcomingList({
  groups,
  todayIso,
  patientMap,
  isLoaded,
  onSelectAppointment,
}: ScheduleUpcomingListProps) {
  if (!isLoaded) {
    return (
      <div className="flex flex-col gap-2.5" aria-busy="true">
        <div className="h-20 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  if (groups.length === 0) {
    return (
      <Card className="items-center gap-3 px-6 py-10 text-center">
        <div className="flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <CalendarCheck2 className="size-5" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-1">
          <p className="font-medium text-foreground">
            Sem atendimentos futuros
          </p>
          <p className="text-sm text-muted-foreground">
            Agende seus próximos horários para vê-los organizados aqui.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-4" aria-label="Próximos atendimentos">
      {groups.map((group) => (
        <section key={group.date} className="flex flex-col gap-2">
          <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            {formatDayHeading(group.date, todayIso)}
          </h3>
          <ul className="flex flex-col gap-2">
            {group.items.map((appointment) => (
              <li key={appointment.id}>
                <AppointmentCard
                  appointment={appointment}
                  patient={patientMap.get(appointment.patientId)}
                  onSelect={onSelectAppointment}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
