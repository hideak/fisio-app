import type {
  Patient,
  PatientAddress,
  PatientInput,
  PatientPlan,
} from "@/lib/data/types";

import { DEFAULT_FORM_VALUES, FIELD_TAB_MAP, PLAN_CATALOG } from "./constants";
import type {
  PatientFilterStatus,
  PatientFormErrors,
  PatientFormTab,
  PatientFormValues,
} from "./types";

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function filterPatients(
  patients: Patient[],
  searchQuery: string,
  statusFilter: PatientFilterStatus
): Patient[] {
  const normalizedQuery = normalizeText(searchQuery);

  return patients.filter((patient) => {
    const matchesStatus = statusFilter === "all" || patient.status === statusFilter;
    const matchesName =
      normalizedQuery.length === 0 ||
      normalizeText(patient.fullName).includes(normalizedQuery);

    return matchesStatus && matchesName;
  });
}

export function formatPhoneInput(value: string): string {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }

  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function formatCpfInput(value: string): string {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) {
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  }

  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

export function formatCepInput(value: string): string {
  const digits = onlyDigits(value).slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

export function parseCurrencyToCents(value: string): number | null {
  const cleaned = value.trim().replace(/\./g, "").replace(",", ".");
  if (!cleaned) return null;

  const parsed = Number(cleaned);
  if (!Number.isFinite(parsed) || parsed < 0) return null;

  return Math.round(parsed * 100);
}

export function formatCentsToInput(cents: number | null): string {
  if (cents === null) return "";
  return (cents / 100).toFixed(2).replace(".", ",");
}

export function formatCurrencyBRL(cents: number | null): string {
  if (cents === null) return "Não informado";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(cents / 100);
}

export function formatDateBR(isoDate: string): string {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

export function calculateAge(birthDate: string): number | null {
  if (!birthDate) return null;
  const parsed = new Date(`${birthDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;

  const today = new Date();
  let age = today.getFullYear() - parsed.getFullYear();
  const monthDiff = today.getMonth() - parsed.getMonth();
  const hasNotHadBirthday =
    monthDiff < 0 || (monthDiff === 0 && today.getDate() < parsed.getDate());

  if (hasNotHadBirthday) age -= 1;
  return age >= 0 ? age : null;
}

export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getWhatsAppUrl(phone: string): string | null {
  const digits = onlyDigits(phone);
  if (digits.length < 10) return null;
  const withCountry = digits.startsWith("55") ? digits : `55${digits}`;
  return `https://wa.me/${withCountry}`;
}

export function formatFullAddress(address: PatientAddress): string {
  const streetLine = [address.street, address.number].filter(Boolean).join(", ");
  const withComplement = address.complement
    ? `${streetLine} - ${address.complement}`
    : streetLine;
  const cityState = [address.city, address.state].filter(Boolean).join("/");
  return [withComplement, address.neighborhood, cityState, address.zipCode]
    .filter(Boolean)
    .join(" • ");
}

export function patientToFormValues(patient: Patient | null): PatientFormValues {
  if (!patient) return { ...DEFAULT_FORM_VALUES };

  return {
    fullName: patient.fullName,
    birthDate: patient.birthDate,
    gender: patient.gender,
    cpf: patient.cpf,
    phone: patient.phone,
    email: patient.email,
    profession: patient.profession,
    status: patient.status,
    attendanceLocation: patient.attendanceLocation,
    plan: patient.plan,
    frequency: patient.frequency,
    sessionValue: formatCentsToInput(patient.sessionValueCents),
    paymentMethod: patient.paymentMethod,
    preferredSchedule: patient.preferredSchedule,
    startDate: patient.startDate,
    zipCode: patient.address.zipCode,
    street: patient.address.street,
    number: patient.address.number,
    complement: patient.address.complement,
    neighborhood: patient.address.neighborhood,
    city: patient.address.city,
    state: patient.address.state,
    reference: patient.address.reference,
    emergencyName: patient.emergencyContact.name,
    emergencyPhone: patient.emergencyContact.phone,
    emergencyRelationship: patient.emergencyContact.relationship,
    chiefComplaint: patient.chiefComplaint,
    medicalHistory: patient.medicalHistory,
    restrictions: patient.restrictions,
    treatmentGoals: patient.treatmentGoals,
    notes: patient.notes,
  };
}

export function formValuesToPatientInput(values: PatientFormValues): PatientInput {
  return {
    fullName: values.fullName.trim(),
    birthDate: values.birthDate,
    gender: values.gender,
    cpf: values.cpf.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
    profession: values.profession.trim(),
    status: values.status,
    attendanceLocation: values.attendanceLocation,
    plan: values.plan,
    frequency: values.frequency,
    sessionValueCents: parseCurrencyToCents(values.sessionValue),
    paymentMethod: values.paymentMethod,
    preferredSchedule: values.preferredSchedule.trim(),
    startDate: values.startDate,
    address: {
      zipCode: values.zipCode.trim(),
      street: values.street.trim(),
      number: values.number.trim(),
      complement: values.complement.trim(),
      neighborhood: values.neighborhood.trim(),
      city: values.city.trim(),
      state: values.state.trim().toUpperCase(),
      reference: values.reference.trim(),
    },
    emergencyContact: {
      name: values.emergencyName.trim(),
      phone: values.emergencyPhone.trim(),
      relationship: values.emergencyRelationship.trim(),
    },
    chiefComplaint: values.chiefComplaint.trim(),
    medicalHistory: values.medicalHistory.trim(),
    restrictions: values.restrictions.trim(),
    treatmentGoals: values.treatmentGoals.trim(),
    notes: values.notes.trim(),
  };
}

export function validatePatientForm(values: PatientFormValues): PatientFormErrors {
  const errors: PatientFormErrors = {};
  const phoneDigits = onlyDigits(values.phone);
  const cpfDigits = onlyDigits(values.cpf);
  const emailTrimmed = values.email.trim();

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Informe o nome completo do paciente.";
  }

  if (phoneDigits.length < 10) {
    errors.phone = "Informe um telefone válido com DDD.";
  }

  if (emailTrimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = "Informe um e-mail válido.";
  }

  if (cpfDigits.length > 0 && cpfDigits.length !== 11) {
    errors.cpf = "O CPF deve ter 11 dígitos.";
  }

  if (values.sessionValue.trim() && parseCurrencyToCents(values.sessionValue) === null) {
    errors.sessionValue = "Informe um valor válido (ex.: 180,00).";
  }

  return errors;
}

export function getFirstErrorTab(errors: PatientFormErrors): PatientFormTab | null {
  const keys = Object.keys(errors) as Array<keyof PatientFormValues>;
  for (const key of keys) {
    const tab = FIELD_TAB_MAP[key];
    if (tab) return tab;
  }

  return null;
}

export function calculatePlanPricing(
  plan: PatientPlan,
  customSessionCents: number | null
) {
  const meta = PLAN_CATALOG[plan];
  const sessionCents = customSessionCents ?? meta.sessionPriceCents;
  const totalPackageCents = sessionCents * meta.sessionsCount;
  const singleBaseTotalCents =
    PLAN_CATALOG.single_session.sessionPriceCents * meta.sessionsCount;
  const savingsCents = Math.max(0, singleBaseTotalCents - totalPackageCents);

  return {
    meta,
    sessionCents,
    totalPackageCents,
    savingsCents,
  };
}
