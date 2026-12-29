"use client";

import { Sheet, SheetContent } from "@/components/ui/sheet";
import type { Appointment, AppointmentInput, Patient } from "@/lib/data/types";

import AppointmentFormBody from "./appointment-form-body";

interface AppointmentFormSheetProps {
  open: boolean;
  appointment: Appointment | null;
  defaultDate: string;
  patients: Patient[];
  appointments: Appointment[];
  onClose: () => void;
  onSubmit: (input: AppointmentInput) => void;
}

export default function AppointmentFormSheet({
  open,
  appointment,
  defaultDate,
  patients,
  appointments,
  onClose,
  onSubmit,
}: AppointmentFormSheetProps) {
  const formKey = `${appointment?.id ?? "new"}-${defaultDate}-${open ? "open" : "closed"}`;

  return (
    <Sheet open={open} onOpenChange={(nextOpen) => (!nextOpen ? onClose() : undefined)}>
      <SheetContent
        side="bottom"
        className="mx-auto flex h-[90dvh] w-full max-w-[480px] flex-col gap-0 rounded-t-2xl p-0"
      >
        <AppointmentFormBody
          key={formKey}
          appointment={appointment}
          defaultDate={defaultDate}
          patients={patients}
          appointments={appointments}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      </SheetContent>
    </Sheet>
  );
}
