import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import type { BreakdownItem } from "../types";
import { formatCurrencyBRL } from "../utils";

interface FinancesBreakdownCardProps {
  title: string;
  emptyMessage: string;
  items: BreakdownItem[];
  barClassName?: string;
}

export default function FinancesBreakdownCard({
  title,
  emptyMessage,
  items,
  barClassName = "bg-primary",
}: FinancesBreakdownCardProps) {
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle className="text-sm">{title}</CardTitle>
      </CardHeader>
      <CardContent className="gap-3">
        {items.length === 0 ? (
          <p className="text-xs text-muted-foreground">{emptyMessage}</p>
        ) : (
          items.map((item) => (
            <div key={item.key} className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="truncate font-medium text-foreground">
                  {item.label}
                </span>
                <span className="shrink-0 tabular-nums text-muted-foreground">
                  <strong className="text-foreground">
                    {formatCurrencyBRL(item.amountCents)}
                  </strong>{" "}
                  ({item.percentage}%)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={cn("h-full rounded-full transition-all", barClassName)}
                  style={{ width: `${Math.max(4, item.percentage)}%` }}
                />
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
