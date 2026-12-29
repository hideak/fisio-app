import Link from "next/link";
import { ChevronRight } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { MENU_LINKS } from "../constants";

export default function MenuNavigationCard() {
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle className="text-sm text-muted-foreground">
          Navegação rápida
        </CardTitle>
      </CardHeader>
      <CardContent className="gap-0 px-0">
        {MENU_LINKS.map(({ href, label, description, icon: Icon }, index) => (
          <div key={href}>
            {index > 0 ? <Separator /> : null}
            <Link
              href={href}
              className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:outline-none"
            >
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
              >
                <Icon className="size-4" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-sm font-medium text-foreground">
                  {label}
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  {description}
                </span>
              </span>
              <ChevronRight
                className="size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
            </Link>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
