"use client";

import { Plus, SearchX, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Patient } from "@/lib/data/types";

import PatientCard from "./patient-card";

interface PatientsListProps {
  patients: Patient[];
  hasAnyPatient: boolean;
  isLoaded: boolean;
  onSelectPatient: (id: string) => void;
  onCreateClick: () => void;
  onClearFilters: () => void;
}

export default function PatientsList({
  patients,
  hasAnyPatient,
  isLoaded,
  onSelectPatient,
  onCreateClick,
  onClearFilters,
}: PatientsListProps) {
  if (!isLoaded) {
    return (
      <div className="flex flex-col gap-2.5" aria-busy="true" aria-label="Carregando pacientes">
        <div className="h-24 animate-pulse rounded-xl bg-muted" />
        <div className="h-24 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  if (!hasAnyPatient) {
    return (
      <Card className="items-center gap-3 px-6 py-10 text-center">
        <div className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Users className="size-5" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-1">
          <p className="font-medium text-foreground">Nenhum paciente cadastrado</p>
          <p className="text-sm text-muted-foreground">
            Cadastre o primeiro paciente para acompanhar plano, frequência e observações.
          </p>
        </div>
        <Button onClick={onCreateClick}>
          <Plus aria-hidden="true" />
          Cadastrar paciente
        </Button>
      </Card>
    );
  }

  if (patients.length === 0) {
    return (
      <Card className="items-center gap-3 px-6 py-10 text-center">
        <div className="flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <SearchX className="size-5" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-1">
          <p className="font-medium text-foreground">Nenhum resultado encontrado</p>
          <p className="text-sm text-muted-foreground">
            Tente buscar por outro nome ou limpar os filtros ativos.
          </p>
        </div>
        <Button variant="outline" onClick={onClearFilters}>
          Limpar filtros
        </Button>
      </Card>
    );
  }

  return (
    <ul className="flex flex-col gap-2.5" aria-label="Lista de pacientes">
      {patients.map((patient) => (
        <li key={patient.id}>
          <PatientCard patient={patient} onSelect={onSelectPatient} />
        </li>
      ))}
    </ul>
  );
}
