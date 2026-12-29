"use client";

import { Plus, Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

import { FILTER_OPTIONS } from "../constants";
import type { PatientFilterStatus } from "../types";

interface PatientsToolbarProps {
  searchQuery: string;
  statusFilter: PatientFilterStatus;
  totalCount: number;
  visibleCount: number;
  onSearchChange: (value: string) => void;
  onStatusFilterChange: (value: PatientFilterStatus) => void;
  onCreateClick: () => void;
}

export default function PatientsToolbar({
  searchQuery,
  statusFilter,
  totalCount,
  visibleCount,
  onSearchChange,
  onStatusFilterChange,
  onCreateClick,
}: PatientsToolbarProps) {
  const countLabel =
    visibleCount === totalCount
      ? `${totalCount} paciente${totalCount === 1 ? "" : "s"}`
      : `${visibleCount} de ${totalCount} pacientes`;

  return (
    <section className="flex flex-col gap-3" aria-label="Busca e filtros de pacientes">
      <div className="flex items-center gap-2">
        <InputGroup className="flex-1 bg-card">
          <InputGroupAddon align="inline-start">
            <Search aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            value={searchQuery}
            placeholder="Buscar paciente por nome..."
            aria-label="Buscar paciente por nome"
            onChange={(event) => onSearchChange(event.target.value)}
          />
          {searchQuery ? (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-xs"
                aria-label="Limpar busca"
                onClick={() => onSearchChange("")}
              >
                <X aria-hidden="true" />
              </InputGroupButton>
            </InputGroupAddon>
          ) : null}
        </InputGroup>

        <Button onClick={onCreateClick} className="shrink-0">
          <Plus aria-hidden="true" />
          Novo
        </Button>
      </div>

      <div className="flex items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Filtrar por status"
          className="flex flex-wrap items-center gap-1.5"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = statusFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onStatusFilterChange(option.value)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <span className="shrink-0 text-xs text-muted-foreground">
          {countLabel}
        </span>
      </div>
    </section>
  );
}
