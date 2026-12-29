"use client";

import { Sheet, SheetContent } from "@/components/ui/sheet";
import type { Patient, PatientStatus } from "@/lib/data/types";

import PatientDetailBody from "./patient-detail-body";

interface PatientDetailSheetProps {
  patient: Patient | null;
  onClose: () => void;
  onEdit: (patient: Patient) => void;
  onStatusChange: (patient: Patient, status: PatientStatus) => void;
  onDelete: (id: string) => void;
}

export default function PatientDetailSheet({
  patient,
  onClose,
  onEdit,
  onStatusChange,
  onDelete,
}: PatientDetailSheetProps) {
  return (
    <Sheet open={patient !== null} onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <SheetContent
        side="bottom"
        className="mx-auto flex h-[90dvh] w-full max-w-[480px] flex-col gap-0 rounded-t-2xl p-0"
      >
        {patient ? (
          <PatientDetailBody
            patient={patient}
            onEdit={onEdit}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
          />
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
