import type {
  AttendanceLocation,
  PatientGender,
  PatientPlan,
  PatientStatus,
  PaymentMethod,
  VisitFrequency,
} from "@/lib/data/types";

import type {
  PatientFilterStatus,
  PatientFormTab,
  PatientFormValues,
  SelectOption,
} from "./types";

export const STATUS_LABELS: Record<PatientStatus, string> = {
  active: "Ativo",
  paused: "Em pausa",
  inactive: "Inativo",
};

export const STATUS_BADGE_CLASSES: Record<PatientStatus, string> = {
  active: "border-primary/25 bg-primary/10 text-primary",
  paused: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  inactive: "border-border bg-muted text-muted-foreground",
};

export interface PlanCatalogItem {
  value: PatientPlan;
  label: string;
  shortLabel: string;
  sessionsCount: number;
  sessionPriceCents: number;
  totalPriceCents: number;
  savingsCents: number;
  durationLabel: string;
  recommendedFrequency: VisitFrequency;
  sessionDurationMinutes: number;
}

export const PLAN_CATALOG: Record<PatientPlan, PlanCatalogItem> = {
  single_session: {
    value: "single_session",
    label: "Sessão avulsa",
    shortLabel: "Avulsa",
    sessionsCount: 1,
    sessionPriceCents: 15000,
    totalPriceCents: 15000,
    savingsCents: 0,
    durationLabel: "Atendimento individual",
    recommendedFrequency: "on_demand",
    sessionDurationMinutes: 50,
  },
  plan_8: {
    value: "plan_8",
    label: "Plano de 8 sessões",
    shortLabel: "8 sessões",
    sessionsCount: 8,
    sessionPriceCents: 14000,
    totalPriceCents: 112000,
    savingsCents: 8000,
    durationLabel: "4 semanas (2x/semana)",
    recommendedFrequency: "twice_a_week",
    sessionDurationMinutes: 50,
  },
  plan_10: {
    value: "plan_10",
    label: "Plano de 10 sessões",
    shortLabel: "10 sessões",
    sessionsCount: 10,
    sessionPriceCents: 13500,
    totalPriceCents: 135000,
    savingsCents: 15000,
    durationLabel: "5 semanas (2x/semana)",
    recommendedFrequency: "twice_a_week",
    sessionDurationMinutes: 50,
  },
};

export const PLAN_LABELS: Record<PatientPlan, string> = {
  single_session: PLAN_CATALOG.single_session.label,
  plan_8: PLAN_CATALOG.plan_8.label,
  plan_10: PLAN_CATALOG.plan_10.label,
};

export const FREQUENCY_LABELS: Record<VisitFrequency, string> = {
  once_a_week: "1x por semana",
  twice_a_week: "2x por semana",
  three_times_a_week: "3x por semana",
  biweekly: "Quinzenal",
  monthly: "Mensal",
  on_demand: "Sob demanda",
};

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  pix: "Pix",
  card: "Cartão",
  cash: "Dinheiro",
  transfer: "Transferência",
  insurance: "Convênio",
};

export const GENDER_LABELS: Record<PatientGender, string> = {
  female: "Feminino",
  male: "Masculino",
  other: "Outro",
  not_informed: "Prefiro não informar",
};

export const LOCATION_LABELS: Record<AttendanceLocation, string> = {
  clinic: "Consultório",
  home_care: "Domiciliar",
  hybrid: "Híbrido",
};

export const FILTER_OPTIONS: readonly SelectOption<PatientFilterStatus>[] = [
  { value: "all", label: "Todos" },
  { value: "active", label: "Ativos" },
  { value: "paused", label: "Em pausa" },
  { value: "inactive", label: "Inativos" },
];

export const STATUS_OPTIONS: readonly SelectOption<PatientStatus>[] = [
  { value: "active", label: STATUS_LABELS.active },
  { value: "paused", label: STATUS_LABELS.paused },
  { value: "inactive", label: STATUS_LABELS.inactive },
];

export const PLAN_OPTIONS: readonly SelectOption<PatientPlan>[] = [
  {
    value: "single_session",
    label: "Sessão avulsa — R$ 150,00 / sessão",
  },
  {
    value: "plan_8",
    label: "Plano de 8 sessões — R$ 140,00 / sessão",
  },
  {
    value: "plan_10",
    label: "Plano de 10 sessões — R$ 135,00 / sessão",
  },
];

export const FREQUENCY_OPTIONS: readonly SelectOption<VisitFrequency>[] = [
  { value: "once_a_week", label: FREQUENCY_LABELS.once_a_week },
  { value: "twice_a_week", label: FREQUENCY_LABELS.twice_a_week },
  { value: "three_times_a_week", label: FREQUENCY_LABELS.three_times_a_week },
  { value: "biweekly", label: FREQUENCY_LABELS.biweekly },
  { value: "monthly", label: FREQUENCY_LABELS.monthly },
  { value: "on_demand", label: FREQUENCY_LABELS.on_demand },
];

export const PAYMENT_METHOD_OPTIONS: readonly SelectOption<PaymentMethod>[] = [
  { value: "pix", label: PAYMENT_METHOD_LABELS.pix },
  { value: "card", label: PAYMENT_METHOD_LABELS.card },
  { value: "cash", label: PAYMENT_METHOD_LABELS.cash },
  { value: "transfer", label: PAYMENT_METHOD_LABELS.transfer },
  { value: "insurance", label: PAYMENT_METHOD_LABELS.insurance },
];

export const GENDER_OPTIONS: readonly SelectOption<PatientGender>[] = [
  { value: "not_informed", label: GENDER_LABELS.not_informed },
  { value: "female", label: GENDER_LABELS.female },
  { value: "male", label: GENDER_LABELS.male },
  { value: "other", label: GENDER_LABELS.other },
];

export const LOCATION_OPTIONS: readonly SelectOption<AttendanceLocation>[] = [
  { value: "clinic", label: LOCATION_LABELS.clinic },
  { value: "home_care", label: LOCATION_LABELS.home_care },
  { value: "hybrid", label: LOCATION_LABELS.hybrid },
];

export const FORM_TAB_OPTIONS: readonly SelectOption<PatientFormTab>[] = [
  { value: "personal", label: "Dados" },
  { value: "plan", label: "Plano" },
  { value: "address", label: "Endereço" },
  { value: "clinical", label: "Clínico" },
];

export const DEFAULT_FORM_VALUES: PatientFormValues = {
  fullName: "",
  birthDate: "",
  gender: "not_informed",
  cpf: "",
  phone: "",
  email: "",
  profession: "",
  status: "active",
  attendanceLocation: "home_care",
  plan: "plan_8",
  frequency: "twice_a_week",
  sessionValue: "140,00",
  paymentMethod: "pix",
  preferredSchedule: "",
  startDate: "",
  zipCode: "",
  street: "",
  number: "",
  complement: "",
  neighborhood: "",
  city: "",
  state: "",
  reference: "",
  emergencyName: "",
  emergencyPhone: "",
  emergencyRelationship: "",
  chiefComplaint: "",
  medicalHistory: "",
  restrictions: "",
  treatmentGoals: "",
  notes: "",
};

export const FIELD_TAB_MAP: Partial<Record<keyof PatientFormValues, PatientFormTab>> = {
  fullName: "personal",
  phone: "personal",
  email: "personal",
  cpf: "personal",
  sessionValue: "plan",
  zipCode: "address",
};
