import type { Appointment, AppointmentStatus } from "@/lib/data/types";

export const APPOINTMENT_STATUS_LABELS: Record<AppointmentStatus, string> = {
  scheduled: "Agendado",
  confirmed: "Confirmado",
  completed: "Concluído",
  no_show: "Faltou",
  cancelled: "Cancelado",
};

export const APPOINTMENT_STATUS_CLASSES: Record<AppointmentStatus, string> = {
  scheduled: "border-border bg-muted text-foreground",
  confirmed: "border-primary/30 bg-primary/10 text-primary",
  completed:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  no_show:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  cancelled: "border-destructive/30 bg-destructive/10 text-destructive",
};

export function getTodayIsoDate(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getCurrentMonthPrefix(): string {
  return getTodayIsoDate().slice(0, 7);
}

export function getGreetingText(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Bom dia, Dra. Shan";
  if (hour < 18) return "Boa tarde, Dra. Shan";
  return "Boa noite, Dra. Shan";
}

export function formatTodaySubtitle(): string {
  const formatted = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  }).format(new Date());

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function formatCurrencyBRL(cents: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(cents / 100);
}

export function formatShortDateBR(isoDate: string): string {
  const [, month, day] = isoDate.split("-");
  if (!month || !day) return isoDate;
  return `${day}/${month}`;
}

export function formatDuration(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes} min`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h${String(minutes).padStart(2, "0")}`;
}

export function calculateEndTime(startTime: string, durationMinutes: number): string {
  const [hours, minutes] = startTime.split(":").map(Number);
  const total = ((hours ?? 0) * 60 + (minutes ?? 0) + durationMinutes) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

export function getNextAppointment(appointments: Appointment[]): Appointment | null {
  return (
    appointments.find(
      (item) => item.status === "confirmed" || item.status === "scheduled"
    ) ?? null
  );
}
