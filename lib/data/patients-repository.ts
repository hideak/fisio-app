import {
  readStorageItem,
  writeStorageItem,
} from "@/lib/data/storage";
import type {
  Patient,
  PatientInput,
  PatientPlan,
  PatientRepository,
} from "@/lib/data/types";

const PATIENTS_STORAGE_KEY = "fisio-app:v1:patients";

const LEGACY_PLAN_MAP: Record<string, PatientPlan> = {
  single_session: "single_session",
  plan_8: "plan_8",
  plan_10: "plan_10",
  package_4: "single_session",
  package_8: "plan_8",
  package_12: "plan_10",
  monthly: "plan_10",
  insurance: "single_session",
};

function normalizePatientPlan(plan: string): PatientPlan {
  return LEGACY_PLAN_MAP[plan] ?? "single_session";
}

function normalizePatient(patient: Patient): Patient {
  return {
    ...patient,
    plan: normalizePatientPlan(patient.plan),
  };
}

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedSnapshot: Patient[] = [];

function emitChange(): void {
  cachedRaw = undefined;
  listeners.forEach((listener) => listener());
}

function generatePatientId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `pat-${crypto.randomUUID()}`;
  }

  return `pat-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function sortByName(patients: Patient[]): Patient[] {
  return [...patients].sort((a, b) =>
    a.fullName.localeCompare(b.fullName, "pt-BR", { sensitivity: "base" })
  );
}

function readAllPatients(): Patient[] {
  const stored = readStorageItem<Patient[]>(PATIENTS_STORAGE_KEY, []);
  return Array.isArray(stored) ? stored.map(normalizePatient) : [];
}

function getCurrentRaw(): string | null {
  if (typeof window === "undefined" || typeof window.localStorage === "undefined") {
    return null;
  }

  try {
    return window.localStorage.getItem(PATIENTS_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getSnapshot(): Patient[] {
  const raw = getCurrentRaw();
  if (cachedRaw !== undefined && raw === cachedRaw) {
    return cachedSnapshot;
  }

  const patients = sortByName(readAllPatients());
  cachedRaw = getCurrentRaw();
  cachedSnapshot = patients;
  return cachedSnapshot;
}

export const patientsRepository: PatientRepository = {
  list(): Patient[] {
    return getSnapshot();
  },

  getById(id: string): Patient | null {
    return getSnapshot().find((patient) => patient.id === id) ?? null;
  },

  create(input: PatientInput): Patient {
    const now = new Date().toISOString();
    const newPatient: Patient = {
      ...input,
      id: generatePatientId(),
      createdAt: now,
      updatedAt: now,
    };

    const nextPatients = [...readAllPatients(), newPatient];
    writeStorageItem(PATIENTS_STORAGE_KEY, nextPatients);
    emitChange();
    return newPatient;
  },

  update(id: string, input: PatientInput): Patient {
    const patients = readAllPatients();
    const existingIndex = patients.findIndex((patient) => patient.id === id);

    if (existingIndex === -1) {
      throw new Error(`Paciente não encontrado para o id "${id}".`);
    }

    const updatedPatient: Patient = {
      ...input,
      id,
      createdAt: patients[existingIndex].createdAt,
      updatedAt: new Date().toISOString(),
    };

    const nextPatients = [...patients];
    nextPatients[existingIndex] = updatedPatient;
    writeStorageItem(PATIENTS_STORAGE_KEY, nextPatients);
    emitChange();
    return updatedPatient;
  },

  remove(id: string): boolean {
    const patients = readAllPatients();
    const nextPatients = patients.filter((patient) => patient.id !== id);

    if (nextPatients.length === patients.length) {
      return false;
    }

    writeStorageItem(PATIENTS_STORAGE_KEY, nextPatients);
    emitChange();
    return true;
  },

  subscribe(listener: () => void): () => void {
    listeners.add(listener);

    function handleStorageEvent(event: StorageEvent) {
      if (event.key === null || event.key === PATIENTS_STORAGE_KEY) {
        cachedRaw = undefined;
        listener();
      }
    }

    if (typeof window !== "undefined") {
      window.addEventListener("storage", handleStorageEvent);
    }

    return () => {
      listeners.delete(listener);
      if (typeof window !== "undefined") {
        window.removeEventListener("storage", handleStorageEvent);
      }
    };
  },
};
