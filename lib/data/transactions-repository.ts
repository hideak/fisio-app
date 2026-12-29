import {
  readStorageItem,
  writeStorageItem,
} from "@/lib/data/storage";
import type {
  FinancialTransaction,
  FinancialTransactionInput,
  TransactionRepository,
} from "@/lib/data/types";

const TRANSACTIONS_STORAGE_KEY = "fisio-app:v1:transactions";

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedSnapshot: FinancialTransaction[] = [];

function emitChange(): void {
  cachedRaw = undefined;
  listeners.forEach((listener) => listener());
}

function generateTransactionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `txn-${crypto.randomUUID()}`;
  }

  return `txn-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function sortByDateDesc(
  items: FinancialTransaction[]
): FinancialTransaction[] {
  return [...items].sort((a, b) => {
    const dateCompare = b.date.localeCompare(a.date);
    if (dateCompare !== 0) return dateCompare;
    return b.createdAt.localeCompare(a.createdAt);
  });
}

function readAllTransactions(): FinancialTransaction[] {
  const stored = readStorageItem<FinancialTransaction[]>(
    TRANSACTIONS_STORAGE_KEY,
    []
  );
  return Array.isArray(stored) ? stored : [];
}

function getCurrentRaw(): string | null {
  if (typeof window === "undefined" || typeof window.localStorage === "undefined") {
    return null;
  }

  try {
    return window.localStorage.getItem(TRANSACTIONS_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getSnapshot(): FinancialTransaction[] {
  const raw = getCurrentRaw();
  if (cachedRaw !== undefined && raw === cachedRaw) {
    return cachedSnapshot;
  }

  const sorted = sortByDateDesc(readAllTransactions());
  cachedRaw = getCurrentRaw();
  cachedSnapshot = sorted;
  return cachedSnapshot;
}

export const transactionsRepository: TransactionRepository = {
  list(): FinancialTransaction[] {
    return getSnapshot();
  },

  getById(id: string): FinancialTransaction | null {
    return getSnapshot().find((item) => item.id === id) ?? null;
  },

  create(input: FinancialTransactionInput): FinancialTransaction {
    const now = new Date().toISOString();
    const newItem: FinancialTransaction = {
      ...input,
      id: generateTransactionId(),
      createdAt: now,
      updatedAt: now,
    };

    const next = [...readAllTransactions(), newItem];
    writeStorageItem(TRANSACTIONS_STORAGE_KEY, next);
    emitChange();
    return newItem;
  },

  update(id: string, input: FinancialTransactionInput): FinancialTransaction {
    const items = readAllTransactions();
    const existingIndex = items.findIndex((item) => item.id === id);

    if (existingIndex === -1) {
      throw new Error(`Lançamento não encontrado para o id "${id}".`);
    }

    const updated: FinancialTransaction = {
      ...input,
      id,
      createdAt: items[existingIndex].createdAt,
      updatedAt: new Date().toISOString(),
    };

    const next = [...items];
    next[existingIndex] = updated;
    writeStorageItem(TRANSACTIONS_STORAGE_KEY, next);
    emitChange();
    return updated;
  },

  remove(id: string): boolean {
    const items = readAllTransactions();
    const next = items.filter((item) => item.id !== id);

    if (next.length === items.length) {
      return false;
    }

    writeStorageItem(TRANSACTIONS_STORAGE_KEY, next);
    emitChange();
    return true;
  },

  subscribe(listener: () => void): () => void {
    listeners.add(listener);

    function handleStorageEvent(event: StorageEvent) {
      if (event.key === null || event.key === TRANSACTIONS_STORAGE_KEY) {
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
