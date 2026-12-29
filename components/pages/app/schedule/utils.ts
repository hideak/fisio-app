import type {
  Appointment,
  AppointmentInput,
  Patient,
} from "@/lib/data/types";

import {
  DEFAULT_DURATION_MINUTES,
  WEEKDAY_SHORT_LABELS,
} from "./constants";
import type {
  AppointmentFormErrors,
  AppointmentFormValues,
  ScheduleDayOption,
} from "./types";

export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getTodayIsoDate(): string {
  return toIsoDate(new Date());
}

export function parseIsoDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, (month ?? 1) - 1, day ?? 1);
}

export function addDays(isoDate: string, days: number): string {
  const date = parseIsoDate(isoDate);
  date.setDate(date.getDate() + days);
  return toIsoDate(date);
}

export function getWeekStartIso(isoDate: string): string {
  const date = parseIsoDate(isoDate);
  const weekday = date.getDay();
  const diffToMonday = weekday === 0 ? -6 : 1 - weekday;
  date.setDate(date.getDate() + diffToMonday);
  return toIsoDate(date);
}

export function buildWeekDays(
  anchorIsoDate: string,
  appointments: Appointment[],
  todayIso: string
): ScheduleDayOption[] {
  const weekStart = getWeekStartIso(anchorIsoDate);
  const countByDate = new Map<string, number>();

  for (const appointment of appointments) {
    if (appointment.status === "cancelled") continue;
    countByDate.set(
      appointment.date,
      (countByDate.get(appointment.date) ?? 0) + 1
    );
  }

  return Array.from({ length: 7 }, (_, index) => {
    const isoDate = addDays(weekStart, index);
    const parsed = parseIsoDate(isoDate);
    const appointmentCount = countByDate.get(isoDate) ?? 0;

    return {
      isoDate,
      weekdayShort: WEEKDAY_SHORT_LABELS[parsed.getDay()],
      dayNumber: parsed.getDate(),
      isToday: isoDate === todayIso,
      hasAppointments: appointmentCount > 0,
      appointmentCount,
    };
  });
}

export function formatMonthYear(isoDate: string): string {
  const date = parseIsoDate(isoDate);
  const formatted = new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(date);

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function formatDayHeading(isoDate: string, todayIso: string): string {
  if (isoDate === todayIso) {
    return `Hoje • ${formatShortDateBR(isoDate)}`;
  }
  if (isoDate === addDays(todayIso, 1)) {
    return `Amanhã • ${formatShortDateBR(isoDate)}`;
  }
  if (isoDate === addDays(todayIso, -1)) {
    return `Ontem • ${formatShortDateBR(isoDate)}`;
  }

  const formatted = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  }).format(parseIsoDate(isoDate));

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function formatShortDateBR(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return (hours ?? 0) * 60 + (minutes ?? 0);
}

export function calculateEndTime(startTime: string, durationMinutes: number): string {
  const total = timeToMinutes(startTime) + durationMinutes;
  const wrapped = ((total % 1440) + 1440) % 1440;
  const hours = String(Math.floor(wrapped / 60)).padStart(2, "0");
  const minutes = String(wrapped % 60).padStart(2, "0");
  return `${hours}:${minutes}`;
}

export function formatTotalDuration(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes} min`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h${String(minutes).padStart(2, "0")}`;
}

export function formatCurrencyBRL(cents: number | null): string {
  if (cents === null) return "Não informado";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(cents / 100);
}

export function formatCentsToInput(cents: number | null): string {
  if (cents === null) return "";
  return (cents / 100).toFixed(2).replace(".", ",");
}

export function parseCurrencyToCents(value: string): number | null {
  const cleaned = value.trim().replace(/\./g, "").replace(",", ".");
  if (!cleaned) return null;
  const parsed = Number(cleaned);
  if (!Number.isFinite(parsed) || parsed < 0) return null;
  return Math.round(parsed * 100);
}

export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getWhatsAppReminderUrl(
  patient: Patient,
  appointment: Appointment
): string | null {
  const digits = patient.phone.replace(/\D/g, "");
  if (digits.length < 10) return null;
  const withCountry = digits.startsWith("55") ? digits : `55${digits}`;
  const firstName = patient.fullName.trim().split(/\s+/)[0] ?? "";
  const message = `Olá, ${firstName}! Passando para confirmar nosso atendimento de fisioterapia no dia ${formatShortDateBR(appointment.date)} às ${appointment.startTime}.`;
  return `https://wa.me/${withCountry}?text=${encodeURIComponent(message)}`;
}

export function findConflictingAppointment(
  candidate: {
    id?: string;
    date: string;
    startTime: string;
    durationMinutes: number;
  },
  appointments: Appointment[]
): Appointment | null {
  const candidateStart = timeToMinutes(candidate.startTime);
  const candidateEnd = candidateStart + candidate.durationMinutes;

  return (
    appointments.find((existing) => {
      if (existing.id === candidate.id) return false;
      if (existing.date !== candidate.date) return false;
      if (existing.status === "cancelled") return false;

      const existingStart = timeToMinutes(existing.startTime);
      const existingEnd = existingStart + existing.durationMinutes;
      return candidateStart < existingEnd && candidateEnd > existingStart;
    }) ?? null
  );
}

export function buildInitialAppointmentForm(
  appointment: Appointment | null,
  defaultDate: string,
  patients: Patient[]
): AppointmentFormValues {
  if (appointment) {
    return {
      patientId: appointment.patientId,
      date: appointment.date,
      startTime: appointment.startTime,
      durationMinutes: appointment.durationMinutes,
      location: appointment.location,
      status: appointment.status,
      sessionValue: formatCentsToInput(appointment.sessionValueCents),
      notes: appointment.notes,
    };
  }

  const defaultPatient =
    patients.find((item) => item.status === "active") ?? patients[0] ?? null;

  return {
    patientId: defaultPatient?.id ?? "",
    date: defaultDate,
    startTime: "09:00",
    durationMinutes: DEFAULT_DURATION_MINUTES,
    location: defaultPatient?.attendanceLocation ?? "home_care",
    status: "scheduled",
    sessionValue: formatCentsToInput(defaultPatient?.sessionValueCents ?? 14000),
    notes: "",
  };
}

export function formValuesToAppointmentInput(
  values: AppointmentFormValues
): AppointmentInput {
  return {
    patientId: values.patientId,
    date: values.date,
    startTime: values.startTime,
    durationMinutes: values.durationMinutes,
    location: values.location,
    status: values.status,
    sessionValueCents: parseCurrencyToCents(values.sessionValue),
    notes: values.notes.trim(),
  };
}

export function validateAppointmentForm(
  values: AppointmentFormValues
): AppointmentFormErrors {
  const errors: AppointmentFormErrors = {};

  if (!values.patientId) {
    errors.patientId = "Selecione um paciente.";
  }

  if (!values.date) {
    errors.date = "Informe a data do atendimento.";
  }

  if (!/^\d{2}:\d{2}$/.test(values.startTime)) {
    errors.startTime = "Informe um horário válido.";
  }

  if (values.sessionValue.trim() && parseCurrencyToCents(values.sessionValue) === null) {
    errors.sessionValue = "Informe um valor válido (ex.: 140,00).";
  }

  return errors;
}
