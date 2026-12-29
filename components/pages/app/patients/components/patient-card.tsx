"use client";

import { CalendarClock, ChevronRight, MapPin, Phone } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Patient } from "@/lib/data/types";
import { cn } from "@/lib/utils";

import {
  FREQUENCY_LABELS,
  LOCATION_LABELS,
  PLAN_LABELS,
  STATUS_BADGE_CLASSES,
  STATUS_LABELS,
} from "../constants";
import { calculateAge, getInitials } from "../utils";

interface PatientCardProps {
  patient: Patient;
  onSelect: (id: string) => void;
}

export default function PatientCard({ patient, onSelect }: PatientCardProps) {
  const age = calculateAge(patient.birthDate);
  const subtitleParts = [
    age !== null ? `${age} anos` : null,
    patient.phone,
  ].filter(Boolean);

  return (
    <button
      type="button"
      onClick={() => onSelect(patient.id)}
      className="w-full text-left focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 rounded-xl"
    >
      <Card
        size="sm"
        className="flex-row items-center gap-3 px-3.5 transition-colors hover:ring-primary/40"
      >
        <div
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary"
        >
          {getInitials(patient.fullName)}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex items-start justify-between gap-2">
            <span className="truncate font-medium text-foreground">
              {patient.fullName}
            </span>
            <Badge
              variant="outline"
              className={cn(STATUS_BADGE_CLASSES[patient.status])}
            >
              {STATUS_LABELS[patient.status]}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <CalendarClock className="size-3.5" aria-hidden="true" />
              {PLAN_LABELS[patient.plan]} • {FREQUENCY_LABELS[patient.frequency]}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" aria-hidden="true" />
              {LOCATION_LABELS[patient.attendanceLocation]}
            </span>
          </div>

          {subtitleParts.length > 0 ? (
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Phone className="size-3" aria-hidden="true" />
              {subtitleParts.join(" • ")}
            </span>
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
