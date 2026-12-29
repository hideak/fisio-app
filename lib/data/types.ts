export type PatientStatus = "active" | "paused" | "inactive";

export type PatientPlan = "single_session" | "plan_8" | "plan_10";

export type VisitFrequency =
  | "once_a_week"
  | "twice_a_week"
  | "three_times_a_week"
  | "biweekly"
  | "monthly"
  | "on_demand";

export type PaymentMethod = "pix" | "card" | "cash" | "transfer" | "insurance";

export type PatientGender = "female" | "male" | "other" | "not_informed";

export type AttendanceLocation = "clinic" | "home_care" | "hybrid";

export interface PatientAddress {
  zipCode: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
  reference: string;
}

export interface PatientEmergencyContact {
  name: string;
  phone: string;
  relationship: string;
}

export interface Patient {
  id: string;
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
  sessionValueCents: number | null;
  paymentMethod: PaymentMethod;
  preferredSchedule: string;
  startDate: string;
  address: PatientAddress;
  emergencyContact: PatientEmergencyContact;
  chiefComplaint: string;
  medicalHistory: string;
  restrictions: string;
  treatmentGoals: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type PatientInput = Omit<Patient, "id" | "createdAt" | "updatedAt">;

export interface PatientRepository {
  list(): Patient[];
  getById(id: string): Patient | null;
  create(input: PatientInput): Patient;
  update(id: string, input: PatientInput): Patient;
  remove(id: string): boolean;
  subscribe(listener: () => void): () => void;
}

export type AppointmentStatus =
  | "scheduled"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "no_show";

export interface Appointment {
  id: string;
  patientId: string;
  date: string;
  startTime: string;
  durationMinutes: number;
  location: AttendanceLocation;
  status: AppointmentStatus;
  sessionValueCents: number | null;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type AppointmentInput = Omit<Appointment, "id" | "createdAt" | "updatedAt">;

export interface AppointmentRepository {
  list(): Appointment[];
  getById(id: string): Appointment | null;
  create(input: AppointmentInput): Appointment;
  update(id: string, input: AppointmentInput): Appointment;
  remove(id: string): boolean;
  subscribe(listener: () => void): () => void;
}

export type TransactionType = "income" | "expense";

export type TransactionStatus = "paid" | "pending";

export type IncomeCategory =
  | "session"
  | "package"
  | "evaluation"
  | "other_income";

export type ExpenseCategory =
  | "transport"
  | "materials"
  | "equipment"
  | "education"
  | "taxes"
  | "marketing"
  | "other_expense";

export type TransactionCategory = IncomeCategory | ExpenseCategory;

export interface FinancialTransaction {
  id: string;
  type: TransactionType;
  status: TransactionStatus;
  category: TransactionCategory;
  description: string;
  amountCents: number;
  date: string;
  paymentMethod: PaymentMethod;
  patientId: string | null;
  appointmentId: string | null;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type FinancialTransactionInput = Omit<
  FinancialTransaction,
  "id" | "createdAt" | "updatedAt"
>;

export interface TransactionRepository {
  list(): FinancialTransaction[];
  getById(id: string): FinancialTransaction | null;
  create(input: FinancialTransactionInput): FinancialTransaction;
  update(id: string, input: FinancialTransactionInput): FinancialTransaction;
  remove(id: string): boolean;
  subscribe(listener: () => void): () => void;
}
