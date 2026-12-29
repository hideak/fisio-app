"use client";

import { MessageCircle, Pencil, Phone, Trash2 } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { Patient, PatientStatus } from "@/lib/data/types";
import { cn } from "@/lib/utils";

import {
  PLAN_LABELS,
  STATUS_BADGE_CLASSES,
  STATUS_LABELS,
  STATUS_OPTIONS,
} from "../constants";
import { getInitials, getWhatsAppUrl, onlyDigits } from "../utils";
import PatientDetailInfoSections from "./patient-detail-info-sections";
import { PatientDetailSection } from "./patient-detail-section";

interface PatientDetailBodyProps {
  patient: Patient;
  onEdit: (patient: Patient) => void;
  onStatusChange: (patient: Patient, status: PatientStatus) => void;
  onDelete: (id: string) => void;
}

export default function PatientDetailBody({
  patient,
  onEdit,
  onStatusChange,
  onDelete,
}: PatientDetailBodyProps) {
  const whatsAppUrl = getWhatsAppUrl(patient.phone);
  const telHref = `tel:+55${onlyDigits(patient.phone)}`;

  return (
    <>
      <SheetHeader className="border-b border-border/80 pr-12">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary"
          >
            {getInitials(patient.fullName)}
          </div>
          <div className="min-w-0 flex-1">
            <SheetTitle className="truncate text-lg">{patient.fullName}</SheetTitle>
            <SheetDescription className="flex flex-wrap items-center gap-1.5 pt-0.5">
              <Badge
                variant="outline"
                className={cn(STATUS_BADGE_CLASSES[patient.status])}
              >
                {STATUS_LABELS[patient.status]}
              </Badge>
              <span>{PLAN_LABELS[patient.plan]}</span>
            </SheetDescription>
          </div>
        </div>
      </SheetHeader>

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-4">
        <div className="flex gap-2">
          {whatsAppUrl ? (
            <Button
              variant="outline"
              className="flex-1"
              render={<a href={whatsAppUrl} target="_blank" rel="noreferrer" />}
            >
              <MessageCircle aria-hidden="true" />
              WhatsApp
            </Button>
          ) : null}
          <Button variant="outline" className="flex-1" render={<a href={telHref} />}>
            <Phone aria-hidden="true" />
            Ligar
          </Button>
        </div>

        <PatientDetailSection title="Status rápido">
          <div className="flex flex-wrap gap-1.5">
            {STATUS_OPTIONS.map((option) => {
              const isCurrent = patient.status === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => onStatusChange(patient, option.value)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                    isCurrent
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </PatientDetailSection>

        <PatientDetailInfoSections patient={patient} />
      </div>

      <SheetFooter className="flex-row gap-2 border-t border-border/80 bg-background">
        <AlertDialog>
          <AlertDialogTrigger
            render={
              <Button variant="destructive" className="flex-1" type="button" />
            }
          >
            <Trash2 aria-hidden="true" />
            Excluir
          </AlertDialogTrigger>
          <AlertDialogContent size="sm">
            <AlertDialogHeader>
              <AlertDialogTitle>Excluir paciente?</AlertDialogTitle>
              <AlertDialogDescription>
                Os dados de {patient.fullName} serão removidos permanentemente
                deste dispositivo.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction
                variant="destructive"
                onClick={() => onDelete(patient.id)}
              >
                Excluir
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <Button
          type="button"
          className="flex-1"
          onClick={() => onEdit(patient)}
        >
          <Pencil aria-hidden="true" />
          Editar
        </Button>
      </SheetFooter>
    </>
  );
}
