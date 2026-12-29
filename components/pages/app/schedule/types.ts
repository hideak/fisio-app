import type { AppointmentStatus, AttendanceLocation } from "@/lib/data/types";

export type ScheduleViewMode = "day" | "upcoming";

export interface ScheduleDayOption {
  isoDate: string;
  weekdayShort: string;
  dayNumber: number;
  isToday: boolean;
  hasAppointments: boolean;
  appointmentCount: number;
}

export interface AppointmentFormValues {
  patientId: string;
  date: string;
  startTime: string;
  durationMinutes: number;
  location: AttendanceLocation;
  status: AppointmentStatus;
  sessionValue: string;
  notes: string;
}

export type AppointmentFormErrors = Partial<
  Record<keyof AppointmentFormValues, string>
>;

export interface ScheduleFeedback {
  message: string;
  tone: "success" | "info";
}

export interface GroupedAppointments {
  date: string;
  label: string;
  items: string[];
}
