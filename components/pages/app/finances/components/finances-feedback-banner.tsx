"use client";

import { CheckCircle2, Info, X } from "lucide-react";

import { cn } from "@/lib/utils";

import type { FinancesFeedback } from "../types";

interface FinancesFeedbackBannerProps {
  feedback: FinancesFeedback | null;
  onDismiss: () => void;
}

export default function FinancesFeedbackBanner({
  feedback,
  onDismiss,
}: FinancesFeedbackBannerProps) {
  if (!feedback) return null;

  const isSuccess = feedback.tone === "success";
  const Icon = isSuccess ? CheckCircle2 : Info;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs font-medium",
        isSuccess
          ? "border-primary/30 bg-primary/10 text-primary"
          : "border-border bg-muted text-foreground"
      )}
    >
      <span className="inline-flex items-center gap-1.5">
        <Icon className="size-4 shrink-0" aria-hidden="true" />
        {feedback.message}
      </span>
      <button
        type="button"
        aria-label="Fechar aviso"
        onClick={onDismiss}
        className="rounded-sm p-0.5 opacity-70 transition-opacity hover:opacity-100"
      >
        <X className="size-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
