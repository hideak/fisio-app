import { readStorageItem, writeStorageItem } from "@/lib/data/storage";

export type ThemeMode = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "fisio-app:v1:theme";

const VALID_MODES: readonly ThemeMode[] = ["light", "dark", "system"];
const listeners = new Set<() => void>();

let cachedMode: ThemeMode | null = null;

function isValidThemeMode(value: unknown): value is ThemeMode {
  return typeof value === "string" && VALID_MODES.includes(value as ThemeMode);
}

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined" || !window.matchMedia) {
    return "light";
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function resolveTheme(mode: ThemeMode): ResolvedTheme {
  return mode === "system" ? getSystemTheme() : mode;
}

export function applyTheme(mode: ThemeMode): void {
  if (typeof document === "undefined") {
    return;
  }

  const resolved = resolveTheme(mode);
  const root = document.documentElement;
  root.classList.toggle("dark", resolved === "dark");
  root.style.colorScheme = resolved;
}

export function getThemeMode(): ThemeMode {
  if (typeof window === "undefined") {
    return "system";
  }

  if (cachedMode !== null) {
    return cachedMode;
  }

  const stored = readStorageItem<unknown>(THEME_STORAGE_KEY, "system");
  cachedMode = isValidThemeMode(stored) ? stored : "system";
  return cachedMode;
}

function emitThemeChange(): void {
  listeners.forEach((listener) => listener());
}

export function setThemeMode(mode: ThemeMode): void {
  cachedMode = mode;
  writeStorageItem(THEME_STORAGE_KEY, mode);
  applyTheme(mode);
  emitThemeChange();
}

export function subscribeTheme(listener: () => void): () => void {
  listeners.add(listener);

  const mediaQuery =
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-color-scheme: dark)")
      : null;

  function handleSystemChange() {
    if (getThemeMode() === "system") {
      applyTheme("system");
      listener();
    }
  }

  function handleStorageEvent(event: StorageEvent) {
    if (event.key !== null && event.key !== THEME_STORAGE_KEY) {
      return;
    }

    cachedMode = null;
    applyTheme(getThemeMode());
    listener();
  }

  mediaQuery?.addEventListener("change", handleSystemChange);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorageEvent);
  }

  return () => {
    listeners.delete(listener);
    mediaQuery?.removeEventListener("change", handleSystemChange);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorageEvent);
    }
  };
}

export const THEME_INIT_SCRIPT = `
(() => {
  try {
    const raw = window.localStorage.getItem("${THEME_STORAGE_KEY}");
    const parsed = raw ? JSON.parse(raw) : "system";
    const mode = parsed === "light" || parsed === "dark" || parsed === "system" ? parsed : "system";
    const isDark = mode === "dark" || (mode === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  } catch {
    // Ignore storage access errors in restricted contexts.
  }
})();
`;
