import {
  CalendarClock,
  CircleDollarSign,
  House,
  Monitor,
  Moon,
  Sun,
  User,
  type LucideIcon,
} from "lucide-react";

import type { ThemeMode } from "@/lib/theme";

export interface MenuLinkItem {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
}

export interface ThemeOption {
  value: ThemeMode;
  label: string;
  icon: LucideIcon;
}

export const MENU_LINKS: readonly MenuLinkItem[] = [
  {
    href: "/app/home",
    label: "Início",
    description: "Resumo dos atendimentos do dia",
    icon: House,
  },
  {
    href: "/app/patients",
    label: "Pacientes",
    description: "Cadastros, planos e observações",
    icon: User,
  },
  {
    href: "/app/schedule",
    label: "Agenda",
    description: "Horários e marcações",
    icon: CalendarClock,
  },
  {
    href: "/app/finances",
    label: "Finanças",
    description: "Recebimentos e despesas",
    icon: CircleDollarSign,
  },
];

export const THEME_OPTIONS: readonly ThemeOption[] = [
  { value: "light", label: "Claro", icon: Sun },
  { value: "dark", label: "Escuro", icon: Moon },
  { value: "system", label: "Sistema", icon: Monitor },
];

export const THEME_MODE_DESCRIPTIONS: Record<ThemeMode, string> = {
  light: "Tema claro ativado.",
  dark: "Tema escuro ativado.",
  system: "Seguindo o padrão do seu dispositivo.",
};
