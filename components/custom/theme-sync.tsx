"use client";

import { useEffect } from "react";

import { applyTheme, getThemeMode, subscribeTheme } from "@/lib/theme";

export default function ThemeSync() {
  useEffect(() => {
    applyTheme(getThemeMode());
    return subscribeTheme(() => undefined);
  }, []);

  return null;
}
