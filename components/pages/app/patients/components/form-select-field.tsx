"use client";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { cn } from "@/lib/utils";

import type { SelectOption } from "../types";

interface FormSelectFieldProps<T extends string> {
  id: string;
  label: string;
  value: T;
  options: readonly SelectOption<T>[];
  error?: string;
  onChange: (value: T) => void;
  className?: string;
}

export default function FormSelectField<T extends string>({
  id,
  label,
  value,
  options,
  error,
  onChange,
  className,
}: FormSelectFieldProps<T>) {
  return (
    <Field data-invalid={Boolean(error)} className={cn("gap-1.5", className)}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <select
        id={id}
        value={value}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange(event.target.value as T)}
        className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <FieldError>{error}</FieldError>
    </Field>
  );
}
