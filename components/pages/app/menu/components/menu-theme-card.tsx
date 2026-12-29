"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ThemeMode } from "@/lib/theme";

import { THEME_MODE_DESCRIPTIONS, THEME_OPTIONS } from "../constants";
import { useThemeMode } from "../hooks/use-theme-mode";

export default function MenuThemeCard() {
  const { themeMode, setThemeMode, isLoaded } = useThemeMode();
  const activeValue = isLoaded ? themeMode : "system";

  function handleThemeChange(nextValue: string) {
    if (nextValue === "light" || nextValue === "dark" || nextValue === "system") {
      setThemeMode(nextValue as ThemeMode);
    }
  }

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle className="text-sm text-muted-foreground">
          Aparência
        </CardTitle>
        <CardDescription className="text-xs">
          {THEME_MODE_DESCRIPTIONS[activeValue]}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs
          value={activeValue}
          onValueChange={(value) => handleThemeChange(String(value))}
          className="w-full"
        >
          <TabsList className="w-full group-data-horizontal/tabs:h-auto" aria-label="Selecionar tema">
            {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
              <TabsTrigger key={value} value={value} className="gap-1.5 py-2">
                <Icon className="size-4" aria-hidden="true" />
                <span>{label}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </CardContent>
    </Card>
  );
}
