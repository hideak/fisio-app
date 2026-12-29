"use client";

import { CalendarCheck2, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Appointment, Patient } from "@/lib/data/types";

import { formatCurrencyBRL, formatDateBR } from "../utils";

interface FinancesUnbilledBannerProps {
  appointments: Appointment[];
  patientMap: Map<string, Patient>;
  onRegister: (appointment: Appointment) => void;
}

export default function FinancesUnbilledBanner({
  appointments,
  patientMap,
  onRegister,
}: FinancesUnbilledBannerProps) {
  if (appointments.length === 0) return null;

  return (
    <Card size="sm" className="border-amber-500/30 bg-amber-500/5 ring-amber-500/20">
      <CardHeader className="pb-1">
        <CardTitle className="flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
          <CalendarCheck2 className="size-4" aria-hidden="true" />
          Atendimentos concluídos sem lançamento ({appointments.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="gap-2">
        {appointments.slice(0, 3).map((appointment) => {
          const patientName =
            patientMap.get(appointment.patientId)?.fullName ?? "Paciente";
          const amountCents = appointment.sessionValueCents ?? 15000;

          return (
            <div
              key={appointment.id}
              className="flex items-center justify-between gap-2 rounded-lg border border-border/70 bg-background px-3 py-2"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-foreground">
                  {patientName}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {formatDateBR(appointment.date)} • {formatCurrencyBRL(amountCents)}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={() => onRegister(appointment)}
              >
                <Plus aria-hidden="true" />
                Lançar
              </Button>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
