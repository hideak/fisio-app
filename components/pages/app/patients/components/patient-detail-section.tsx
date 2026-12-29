import type { ReactNode } from "react";

interface PatientDetailSectionProps {
  title: string;
  children: ReactNode;
}

export function PatientDetailSection({
  title,
  children,
}: PatientDetailSectionProps) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
        {title}
      </h3>
      <div className="flex flex-col gap-2 rounded-lg border border-border/80 bg-muted/25 p-3">
        {children}
      </div>
    </section>
  );
}

interface DetailRowProps {
  label: string;
  value: string;
}

export function DetailRow({ label, value }: DetailRowProps) {
  if (!value.trim()) return null;

  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm whitespace-pre-line text-foreground">{value}</span>
    </div>
  );
}
