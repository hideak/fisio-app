import type {
  AttendanceLocation,
  PatientGender,
  PatientPlan,
  PatientStatus,
  PaymentMethod,
  VisitFrequency,
} from "@/lib/data/types";

export type PatientFilterStatus = "all" | PatientStatus;

export type PatientFormTab = "personal" | "plan" | "address" | "clinical";

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

export interface PatientFormValues {
  fullName: string;
  birthDate: string;
  gender: PatientGender;
  cpf: string;
  phone: string;
  email: string;
  profession: string;
  status: PatientStatus;
  attendanceLocation: AttendanceLocation;
  plan: PatientPlan;
  frequency: VisitFrequency;
  sessionValue: string;
  paymentMethod: PaymentMethod;
  preferredSchedule: string;
  startDate: string;
  zipCode: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
  reference: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelationship: string;
  chiefComplaint: string;
  medicalHistory: string;
  restrictions: string;
  treatmentGoals: string;
  notes: string;
}

export type PatientFormErrors = Partial<Record<keyof PatientFormValues, string>>;

export interface PatientFeedback {
  message: string;
  tone: "success" | "info";
}
