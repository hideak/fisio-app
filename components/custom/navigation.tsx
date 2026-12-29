"use client";

import {
  CalendarClock,
  CircleDollarSign,
  House,
  Menu,
  User,
  type LucideIcon,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface NavItem {
  value: string;
  label: string;
  href: string;
  icon: LucideIcon;
}

const NAV_ITEMS: readonly NavItem[] = [
  { value: "home", label: "Início", href: "/app/home", icon: House },
  { value: "patients", label: "Pacientes", href: "/app/patients", icon: User },
  { value: "schedule", label: "Agenda", href: "/app/schedule", icon: CalendarClock },
  { value: "finances", label: "Finanças", href: "/app/finances", icon: CircleDollarSign },
  { value: "menu", label: "Menu", href: "/app/menu", icon: Menu },
];

function getActiveNavValue(pathname: string): string {
  const matchedItem = NAV_ITEMS.find((item) => pathname.startsWith(item.href));
  return matchedItem?.value ?? "home";
}

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const activeValue = getActiveNavValue(pathname);

  function handleValueChange(nextValue: string) {
    const targetItem = NAV_ITEMS.find((item) => item.value === nextValue);
    if (!targetItem || targetItem.value === activeValue) {
      return;
    }

    router.push(targetItem.href);
  }

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed right-0 bottom-0 left-0 flex justify-center bg-background/80 p-2 backdrop-blur-sm"
    >
      <div className="grow max-w-[480px]">
        <Tabs
          value={activeValue}
          onValueChange={(value) => handleValueChange(String(value))}
          className="flex flex-col"
        >
          <TabsList className="w-full group-data-horizontal/tabs:h-auto">
            {NAV_ITEMS.map(({ value, label, icon: Icon }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="flex flex-col gap-0.5 py-1.5"
              >
                <Icon className="size-5" aria-hidden="true" />
                <span className="text-[11px] leading-tight">{label}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </nav>
  );
}
