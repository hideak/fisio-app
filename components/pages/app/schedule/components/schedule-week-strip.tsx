"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import type { ScheduleDayOption } from "../types";
import { formatMonthYear } from "../utils";

interface ScheduleWeekStripProps {
  selectedDate: string;
  todayIso: string;
  weekDays: ScheduleDayOption[];
  onSelectDate: (isoDate: string) => void;
  onShiftWeek: (weeks: number) => void;
  onGoToToday: () => void;
}

export default function ScheduleWeekStrip({
  selectedDate,
  todayIso,
  weekDays,
  onSelectDate,
  onShiftWeek,
  onGoToToday,
}: ScheduleWeekStripProps) {
  const isTodaySelected = selectedDate === todayIso;
  const monthLabel = selectedDate ? formatMonthYear(selectedDate) : "";

  return (
    <Card size="sm" className="gap-3 px-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="truncate text-sm font-semibold text-foreground">
            {monthLabel}
          </span>
          {!isTodaySelected ? (
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={onGoToToday}
            >
              Hoje
            </Button>
          ) : null}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Semana anterior"
            onClick={() => onShiftWeek(-1)}
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Próxima semana"
            onClick={() => onShiftWeek(1)}
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div
        role="listbox"
        aria-label="Dias da semana"
        className="grid grid-cols-7 gap-1"
      >
        {weekDays.map((day) => {
          const isSelected = day.isoDate === selectedDate;
          return (
            <button
              key={day.isoDate}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => onSelectDate(day.isoDate)}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg py-2 transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                isSelected
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "hover:bg-muted text-foreground",
                !isSelected && day.isToday ? "ring-1 ring-primary/40" : null
              )}
            >
              <span
                className={cn(
                  "text-[10px] font-medium uppercase",
                  isSelected
                    ? "text-primary-foreground/85"
                    : "text-muted-foreground"
                )}
              >
                {day.weekdayShort}
              </span>
              <span className="text-sm font-semibold tabular-nums leading-none">
                {day.dayNumber}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "size-1 rounded-full",
                  !day.hasAppointments
                    ? "bg-transparent"
                    : isSelected
                      ? "bg-primary-foreground"
                      : "bg-primary"
                )}
              />
            </button>
          );
        })}
      </div>
    </Card>
  );
}
