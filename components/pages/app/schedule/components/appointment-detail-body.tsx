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
import type { Appointment, AppointmentStatus, Patient } from "@/lib/data/types";
import { cn } from "@/lib/utils";

import {
  APPOINTMENT_STATUS_CLASSES,
  APPOINTMENT_STATUS_LABELS,
  APPOINTMENT_STATUS_OPTIONS,
  LOCATION_LABELS,
  PLAN_SHORT_LABELS,
} from "../constants";
import {
  calculateEndTime,
  formatCurrencyBRL,
  formatShortDateBR,
  getInitials,
  getWhatsAppReminderUrl,
} from "../utils";

interface AppointmentDetailBodyProps {
  appointment: Appointment;
  patient: Patient | undefined;
  onEdit: (appointment: Appointment) => void;
  onStatusChange: (appointment: Appointment, status: AppointmentStatus) => void;
  onDelete: (id: string) => void;
}

export default function AppointmentDetailBody({
  appointment,
  patient,
  onEdit,
  onStatusChange,
  onDelete,
}: AppointmentDetailBodyProps) {
  const patientName = patient?.fullName ?? "Paciente removido";
  const endTime = calculateEndTime(
    appointment.startTime,
    appointment.durationMinutes
  );
  const whatsAppUrl = patient
    ? getWhatsAppReminderUrl(patient, appointment)
    : null;
  const phoneDigits = patient ? patient.phone.replace(/\D/g, "") : "";
  const telHref = phoneDigits.length >= 10 ? `tel:+55${phoneDigits}` : null;
  const addressLine = patient
    ? [
        [patient.address.street, patient.address.number].filter(Boolean).join(", "),
        patient.address.complement,
        patient.address.neighborhood,
        [patient.address.city, patient.address.state].filter(Boolean).join("/"),
      ]
        .filter(Boolean)
        .join(" • ")
    : "";

  return (
    <>
      <SheetHeader className="border-b border-border/80 pr-12">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary"
          >
            {getInitials(patientName)}
          </div>
          <div className="min-w-0 flex-1">
            <SheetTitle className="truncate text-lg">{patientName}</SheetTitle>
            <SheetDescription className="flex flex-wrap items-center gap-1.5 pt-0.5">
              <Badge
                variant="outline"
                className={cn(APPOINTMENT_STATUS_CLASSES[appointment.status])}
              >
                {APPOINTMENT_STATUS_LABELS[appointment.status]}
              </Badge>
              <span>
                {formatShortDateBR(appointment.date)} • {appointment.startTime}–
                {endTime}
              </span>
            </SheetDescription>
          </div>
        </div>
      </SheetHeader>

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-4">
        {whatsAppUrl || telHref ? (
          <div className="flex gap-2">
            {whatsAppUrl ? (
              <Button
                variant="outline"
                className="flex-1"
                render={<a href={whatsAppUrl} target="_blank" rel="noreferrer" />}
              >
                <MessageCircle aria-hidden="true" />
                Confirmar no WhatsApp
              </Button>
            ) : null}
            {telHref ? (
              <Button variant="outline" render={<a href={telHref} />}>
                <Phone aria-hidden="true" />
                Ligar
              </Button>
            ) : null}
          </div>
        ) : null}

        <section className="flex flex-col gap-2">
          <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Status do atendimento
          </h3>
          <div className="flex flex-wrap gap-1.5 rounded-lg border border-border/80 bg-muted/25 p-3">
            {APPOINTMENT_STATUS_OPTIONS.map((option) => {
              const isCurrent = appointment.status === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => onStatusChange(appointment, option.value)}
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
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Detalhes da sessão
          </h3>
          <div className="flex flex-col gap-2 rounded-lg border border-border/80 bg-muted/25 p-3 text-sm">
            <DetailItem
              label="Data e horário"
              value={`${formatShortDateBR(appointment.date)} • ${appointment.startTime} às ${endTime} (${appointment.durationMinutes} min)`}
            />
            <DetailItem
              label="Modalidade"
              value={LOCATION_LABELS[appointment.location]}
            />
            {patient ? (
              <DetailItem
                label="Plano do paciente"
                value={PLAN_SHORT_LABELS[patient.plan]}
              />
            ) : null}
            <DetailItem
              label="Valor da sessão"
              value={formatCurrencyBRL(appointment.sessionValueCents)}
            />
            {addressLine && appointment.location === "home_care" ? (
              <DetailItem label="Endereço" value={addressLine} />
            ) : null}
            {patient?.address.reference && appointment.location === "home_care" ? (
              <DetailItem
                label="Acesso / referência"
                value={patient.address.reference}
              />
            ) : null}
            {appointment.notes ? (
              <DetailItem label="Observações" value={appointment.notes} />
            ) : null}
          </div>
        </section>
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
              <AlertDialogTitle>Excluir agendamento?</AlertDialogTitle>
              <AlertDialogDescription>
                O atendimento de {patientName} em{" "}
                {formatShortDateBR(appointment.date)} às {appointment.startTime}{" "}
                será removido da agenda.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction
                variant="destructive"
                onClick={() => onDelete(appointment.id)}
              >
                Excluir
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <Button
          type="button"
          className="flex-1"
          onClick={() => onEdit(appointment)}
        >
          <Pencil aria-hidden="true" />
          Editar
        </Button>
      </SheetFooter>
    </>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="whitespace-pre-line text-foreground">{value}</span>
    </div>
  );
}
