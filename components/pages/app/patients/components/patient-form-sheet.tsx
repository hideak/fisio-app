"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Patient, PatientInput } from "@/lib/data/types";

import { FORM_TAB_OPTIONS } from "../constants";
import { usePatientForm } from "../hooks/use-patient-form";
import type { PatientFormTab } from "../types";
import PatientFormAddress from "./patient-form-address";
import PatientFormClinical from "./patient-form-clinical";
import PatientFormPersonal from "./patient-form-personal";
import PatientFormPlan from "./patient-form-plan";

interface PatientFormSheetProps {
  open: boolean;
  patient: Patient | null;
  onClose: () => void;
  onSubmit: (input: PatientInput) => void;
}

export default function PatientFormSheet({
  open,
  patient,
  onClose,
  onSubmit,
}: PatientFormSheetProps) {
  const formKey = `${patient?.id ?? "new"}-${open ? "open" : "closed"}`;

  return (
    <Sheet open={open} onOpenChange={(nextOpen) => (!nextOpen ? onClose() : undefined)}>
      <SheetContent
        side="bottom"
        className="mx-auto flex h-[92dvh] w-full max-w-[480px] flex-col gap-0 rounded-t-2xl p-0"
      >
        <PatientFormSheetBody
          key={formKey}
          patient={patient}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      </SheetContent>
    </Sheet>
  );
}

interface PatientFormSheetBodyProps {
  patient: Patient | null;
  onClose: () => void;
  onSubmit: (input: PatientInput) => void;
}

function PatientFormSheetBody({
  patient,
  onClose,
  onSubmit,
}: PatientFormSheetBodyProps) {
  const { values, errors, activeTab, setActiveTab, setField, handleSubmit } =
    usePatientForm({ initialPatient: patient, onSubmit });

  const isEditing = patient !== null;
  const title = isEditing ? "Editar paciente" : "Novo paciente";
  const description = isEditing
    ? "Atualize os dados pessoais, plano ou observações clínicas."
    : "Preencha as informações principais para iniciar o prontuário.";
  const submitLabel = isEditing ? "Salvar alterações" : "Cadastrar paciente";

  return (
    <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
      <SheetHeader className="border-b border-border/80 pr-12">
        <SheetTitle className="text-lg">{title}</SheetTitle>
        <SheetDescription>{description}</SheetDescription>
      </SheetHeader>

      <Tabs
        value={activeTab}
        onValueChange={(value) => setActiveTab(String(value) as PatientFormTab)}
        className="flex min-h-0 flex-1 flex-col gap-0"
      >
        <div className="border-b border-border/60 px-4 py-2.5">
          <TabsList className="w-full">
            {FORM_TAB_OPTIONS.map((option) => (
              <TabsTrigger key={option.value} value={option.value}>
                {option.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
          <TabsContent value="personal">
            <PatientFormPersonal
              values={values}
              errors={errors}
              onChange={setField}
            />
          </TabsContent>
          <TabsContent value="plan">
            <PatientFormPlan
              values={values}
              errors={errors}
              onChange={setField}
            />
          </TabsContent>
          <TabsContent value="address">
            <PatientFormAddress values={values} onChange={setField} />
          </TabsContent>
          <TabsContent value="clinical">
            <PatientFormClinical values={values} onChange={setField} />
          </TabsContent>
        </div>
      </Tabs>

      <SheetFooter className="flex-row gap-2 border-t border-border/80 bg-background">
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={onClose}
        >
          Cancelar
        </Button>
        <Button type="submit" className="flex-1">
          {submitLabel}
        </Button>
      </SheetFooter>
    </form>
  );
}
