import Link from "next/link";
import { CalendarClock, CircleDollarSign, Clock, Users } from "lucide-react";

import { Card } from "@/components/ui/card";

import { formatCurrencyBRL, formatDuration } from "../utils";

interface HomeStatsGridProps {
  isLoaded: boolean;
  todayCount: number;
  todayTotalMinutes: number;
  activePatientsCount: number;
  patientsTotal: number;
  receivedThisMonthCents: number;
  pendingIncomeTotalCents: number;
  pendingIncomeCount: number;
}

export default function HomeStatsGrid({
  isLoaded,
  todayCount,
  todayTotalMinutes,
  activePatientsCount,
  patientsTotal,
  receivedThisMonthCents,
  pendingIncomeTotalCents,
  pendingIncomeCount,
}: HomeStatsGridProps) {
  const placeholder = "—";
  const todayHint =
    todayCount > 0 ? `${formatDuration(todayTotalMinutes)} previstos` : "Dia livre";
  const pendingHint =
    pendingIncomeCount === 1
      ? "1 cobrança aberta"
      : `${pendingIncomeCount} cobranças abertas`;

  return (
    <section
      aria-label="Resumo rápido"
      className="grid grid-cols-2 gap-2.5"
    >
      <Link href="/app/schedule" className="rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <Card size="sm" className="h-full gap-1.5 px-3.5 transition-colors hover:ring-primary/40">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Hoje</span>
            <CalendarClock className="size-4 text-primary" aria-hidden="true" />
          </div>
          <p className="text-2xl font-bold tabular-nums text-foreground">
            {isLoaded ? todayCount : placeholder}
          </p>
          <p className="text-[11px] text-muted-foreground">
            {isLoaded ? todayHint : placeholder}
          </p>
        </Card>
      </Link>

      <Link href="/app/patients" className="rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <Card size="sm" className="h-full gap-1.5 px-3.5 transition-colors hover:ring-primary/40">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Pacientes ativos</span>
            <Users className="size-4 text-primary" aria-hidden="true" />
          </div>
          <p className="text-2xl font-bold tabular-nums text-foreground">
            {isLoaded ? activePatientsCount : placeholder}
          </p>
          <p className="text-[11px] text-muted-foreground">
            {isLoaded ? `${patientsTotal} cadastrados` : placeholder}
          </p>
        </Card>
      </Link>

      <Link href="/app/finances" className="rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <Card size="sm" className="h-full gap-1.5 px-3.5 transition-colors hover:ring-primary/40">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Recebido no mês</span>
            <CircleDollarSign className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          </div>
          <p className="text-lg font-bold tabular-nums text-foreground">
            {isLoaded ? formatCurrencyBRL(receivedThisMonthCents) : placeholder}
          </p>
          <p className="text-[11px] text-muted-foreground">Caixa confirmado</p>
        </Card>
      </Link>

      <Link href="/app/finances" className="rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <Card size="sm" className="h-full gap-1.5 px-3.5 transition-colors hover:ring-primary/40">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>A receber</span>
            <Clock className="size-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          </div>
          <p className="text-lg font-bold tabular-nums text-foreground">
            {isLoaded ? formatCurrencyBRL(pendingIncomeTotalCents) : placeholder}
          </p>
          <p className="text-[11px] text-muted-foreground">
            {isLoaded ? pendingHint : placeholder}
          </p>
        </Card>
      </Link>
    </section>
  );
}
