"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import { formatMonthLabel } from "../utils";

interface FinancesMonthSelectorProps {
  activeMonthKey: string;
  currentMonthKey: string;
  onShiftMonth: (delta: number) => void;
  onGoToCurrentMonth: () => void;
}

export default function FinancesMonthSelector({
  activeMonthKey,
  currentMonthKey,
  onShiftMonth,
  onGoToCurrentMonth,
}: FinancesMonthSelectorProps) {
  const isCurrentMonth = activeMonthKey === currentMonthKey;
  const label = activeMonthKey ? formatMonthLabel(activeMonthKey) : "";

  return (
    <Card size="sm" className="flex-row items-center justify-between px-3">
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label="Mês anterior"
        onClick={() => onShiftMonth(-1)}
      >
        <ChevronLeft aria-hidden="true" />
      </Button>

      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-foreground">{label}</span>
        {!isCurrentMonth ? (
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={onGoToCurrentMonth}
          >
            Atual
          </Button>
        ) : null}
      </div>

      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label="Próximo mês"
        onClick={() => onShiftMonth(1)}
      >
        <ChevronRight aria-hidden="true" />
      </Button>
    </Card>
  );
}
