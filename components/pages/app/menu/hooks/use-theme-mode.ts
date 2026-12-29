"use client";

import { useSyncExternalStore } from "react";

import {
  getThemeMode,
  setThemeMode,
  subscribeTheme,
  type ThemeMode,
} from "@/lib/theme";

function getServerSnapshot(): ThemeMode {
  return "system";
}

function subscribeHydration(): () => void {
  return () => undefined;
}

export function useThemeMode() {
  const themeMode = useSyncExternalStore(
    subscribeTheme,
    getThemeMode,
    getServerSnapshot
  );
  const isLoaded = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );

  return {
    themeMode,
    setThemeMode,
    isLoaded,
  };
}
