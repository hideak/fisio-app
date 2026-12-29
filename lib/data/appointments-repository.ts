import {
  readStorageItem,
  writeStorageItem,
} from "@/lib/data/storage";
import type {
  Appointment,
  AppointmentInput,
  AppointmentRepository,
} from "@/lib/data/types";

const APPOINTMENTS_STORAGE_KEY = "fisio-app:v1:appointments";

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedSnapshot: Appointment[] = [];

function emitChange(): void {
  cachedRaw = undefined;
  listeners.forEach((listener) => listener());
}

function generateAppointmentId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `apt-${crypto.randomUUID()}`;
  }

  return `apt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function sortChronologically(appointments: Appointment[]): Appointment[] {
  return [...appointments].sort((a, b) => {
    const dateCompare = a.date.localeCompare(b.date);
    if (dateCompare !== 0) return dateCompare;
    return a.startTime.localeCompare(b.startTime);
  });
}

function readAllAppointments(): Appointment[] {
  const stored = readStorageItem<Appointment[]>(APPOINTMENTS_STORAGE_KEY, []);
  return Array.isArray(stored) ? stored : [];
}

function getCurrentRaw(): string | null {
  if (typeof window === "undefined" || typeof window.localStorage === "undefined") {
    return null;
  }

  try {
    return window.localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getSnapshot(): Appointment[] {
  const raw = getCurrentRaw();
  if (cachedRaw !== undefined && raw === cachedRaw) {
    return cachedSnapshot;
  }

  const sorted = sortChronologically(readAllAppointments());
  cachedRaw = getCurrentRaw();
  cachedSnapshot = sorted;
  return cachedSnapshot;
}

export const appointmentsRepository: AppointmentRepository = {
  list(): Appointment[] {
    return getSnapshot();
  },

  getById(id: string): Appointment | null {
    return getSnapshot().find((item) => item.id === id) ?? null;
  },

  create(input: AppointmentInput): Appointment {
    const now = new Date().toISOString();
    const newAppointment: Appointment = {
      ...input,
      id: generateAppointmentId(),
      createdAt: now,
      updatedAt: now,
    };

    const next = [...readAllAppointments(), newAppointment];
    writeStorageItem(APPOINTMENTS_STORAGE_KEY, next);
    emitChange();
    return newAppointment;
  },

  update(id: string, input: AppointmentInput): Appointment {
    const items = readAllAppointments();
    const existingIndex = items.findIndex((item) => item.id === id);

    if (existingIndex === -1) {
      throw new Error(`Agendamento não encontrado para o id "${id}".`);
    }

    const updated: Appointment = {
      ...input,
      id,
      createdAt: items[existingIndex].createdAt,
      updatedAt: new Date().toISOString(),
    };

    const next = [...items];
    next[existingIndex] = updated;
    writeStorageItem(APPOINTMENTS_STORAGE_KEY, next);
    emitChange();
    return updated;
  },

  remove(id: string): boolean {
    const items = readAllAppointments();
    const next = items.filter((item) => item.id !== id);

    if (next.length === items.length) {
      return false;
    }

    writeStorageItem(APPOINTMENTS_STORAGE_KEY, next);
    emitChange();
    return true;
  },

  subscribe(listener: () => void): () => void {
    listeners.add(listener);

    function handleStorageEvent(event: StorageEvent) {
      if (event.key === null || event.key === APPOINTMENTS_STORAGE_KEY) {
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
