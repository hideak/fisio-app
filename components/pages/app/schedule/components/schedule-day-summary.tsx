"use client";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Appointment } from "@/lib/data/types";

import { formatDayHeading, formatTotalDuration } from "../utils";

interface ScheduleDaySummaryProps {
  selectedDate: string;
  todayIso: string;
  dayAppointments: Appointment[];
  onCreateClick: () => void;
}

export default function ScheduleDaySummary({
  selectedDate,
  todayIso,
  dayAppointments,
  onCreateClick,
}: ScheduleDaySummaryProps) {
  const activeAppointments = dayAppointments.filter(
    (item) => item.status !== "cancelled"
  );
  const totalMinutes = activeAppointments.reduce(
    (sum, item) => sum + item.durationMinutes,
    0
  );
  const countLabel =
    activeAppointments.length === 1
      ? "1 atendimento"
      : `${activeAppointments.length} atendimentos`;
  const summaryText =
    activeAppointments.length > 0
      ? `${countLabel} • ${formatTotalDuration(totalMinutes)}`
      : "Dia livre";

  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex min-w-0 flex-col">
        <h2 className="truncate text-sm font-semibold text-foreground">
          {selectedDate ? formatDayHeading(selectedDate, todayIso) : ""}
        </h2>
        <p className="text-xs text-muted-foreground">{summaryText}</p>
      </div>

      <Button type="button" onClick={onCreateClick} className="shrink-0">
        <Plus aria-hidden="true" />
        Agendar
      </Button>
    </div>
  );
}
