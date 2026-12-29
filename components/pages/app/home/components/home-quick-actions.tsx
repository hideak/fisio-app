import Link from "next/link";
import { CalendarClock, CircleDollarSign, Settings, UserPlus } from "lucide-react";

const QUICK_ACTIONS = [
  { href: "/app/schedule", label: "Agenda", icon: CalendarClock },
  { href: "/app/patients", label: "Pacientes", icon: UserPlus },
  { href: "/app/finances", label: "Finanças", icon: CircleDollarSign },
  { href: "/app/menu", label: "Menu", icon: Settings },
] as const;

export default function HomeQuickActions() {
  return (
    <section aria-label="Atalhos rápidos" className="grid grid-cols-4 gap-2">
      {QUICK_ACTIONS.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className="flex flex-col items-center gap-1.5 rounded-xl border border-border bg-card px-2 py-3 text-xs font-medium text-foreground shadow-xs transition-colors hover:border-primary/40 hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary"
          >
            <Icon className="size-4" />
          </span>
          <span>{label}</span>
        </Link>
      ))}
    </section>
  );
}
