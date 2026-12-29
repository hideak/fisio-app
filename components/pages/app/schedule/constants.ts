import type {
  AppointmentStatus,
  AttendanceLocation,
  PatientPlan,
} from "@/lib/data/types";

export const DEFAULT_DURATION_MINUTES = 50;

export const DURATION_OPTIONS: readonly { value: number; label: string }[] = [
  { value: 30, label: "30 min" },
  { value: 45, label: "45 min" },
  { value: 50, label: "50 min (padrão)" },
  { value: 60, label: "60 min" },
  { value: 90, label: "90 min" },
];

export const QUICK_TIME_SLOTS: readonly string[] = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
];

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
  cancelled:
    "border-destructive/30 bg-destructive/10 text-destructive",
};

export const APPOINTMENT_STATUS_OPTIONS: readonly {
  value: AppointmentStatus;
  label: string;
}[] = [
  { value: "scheduled", label: APPOINTMENT_STATUS_LABELS.scheduled },
  { value: "confirmed", label: APPOINTMENT_STATUS_LABELS.confirmed },
  { value: "completed", label: APPOINTMENT_STATUS_LABELS.completed },
  { value: "no_show", label: APPOINTMENT_STATUS_LABELS.no_show },
  { value: "cancelled", label: APPOINTMENT_STATUS_LABELS.cancelled },
];

export const LOCATION_LABELS: Record<AttendanceLocation, string> = {
  clinic: "Consultório",
  home_care: "Domiciliar",
  hybrid: "Híbrido",
};

export const LOCATION_OPTIONS: readonly {
  value: AttendanceLocation;
  label: string;
}[] = [
  { value: "home_care", label: LOCATION_LABELS.home_care },
  { value: "clinic", label: LOCATION_LABELS.clinic },
  { value: "hybrid", label: LOCATION_LABELS.hybrid },
];

export const PLAN_SHORT_LABELS: Record<PatientPlan, string> = {
  single_session: "Sessão avulsa",
  plan_8: "Plano 8 sessões",
  plan_10: "Plano 10 sessões",
};

export const WEEKDAY_SHORT_LABELS: readonly string[] = [
  "Dom",
  "Seg",
  "Ter",
  "Qua",
  "Qui",
  "Sex",
  "Sáb",
];
