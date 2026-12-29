"use client";

import { Sheet, SheetContent } from "@/components/ui/sheet";
import type { Appointment, AppointmentStatus, Patient } from "@/lib/data/types";

import AppointmentDetailBody from "./appointment-detail-body";

interface AppointmentDetailSheetProps {
  appointment: Appointment | null;
  patient: Patient | undefined;
  onClose: () => void;
  onEdit: (appointment: Appointment) => void;
  onStatusChange: (appointment: Appointment, status: AppointmentStatus) => void;
  onDelete: (id: string) => void;
}

export default function AppointmentDetailSheet({
  appointment,
  patient,
  onClose,
  onEdit,
  onStatusChange,
  onDelete,
}: AppointmentDetailSheetProps) {
  return (
    <Sheet
      open={appointment !== null}
      onOpenChange={(open) => (!open ? onClose() : undefined)}
    >
      <SheetContent
        side="bottom"
        className="mx-auto flex h-[88dvh] w-full max-w-[480px] flex-col gap-0 rounded-t-2xl p-0"
      >
        {appointment ? (
          <AppointmentDetailBody
            appointment={appointment}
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
