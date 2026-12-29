"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";

import { appointmentsRepository } from "@/lib/data/appointments-repository";
import { patientsRepository } from "@/lib/data/patients-repository";
import type {
  Appointment,
  AppointmentInput,
  AppointmentStatus,
  Patient,
} from "@/lib/data/types";

import type { ScheduleFeedback, ScheduleViewMode } from "../types";
import { addDays, buildWeekDays, getTodayIsoDate } from "../utils";

const EMPTY_APPOINTMENTS: Appointment[] = [];
const EMPTY_PATIENTS: Patient[] = [];

function subscribeHydration(): () => void {
  return () => undefined;
}

export function useSchedule() {
  const appointments = useSyncExternalStore(
    appointmentsRepository.subscribe,
    appointmentsRepository.list,
    () => EMPTY_APPOINTMENTS
  );
  const patients = useSyncExternalStore(
    patientsRepository.subscribe,
    patientsRepository.list,
    () => EMPTY_PATIENTS
  );
  const isLoaded = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );

  const todayIso = useSyncExternalStore(
    subscribeHydration,
    getTodayIsoDate,
    () => ""
  );

  const [selectedDateOverride, setSelectedDateOverride] = useState<string | null>(null);
  const selectedDate = selectedDateOverride ?? todayIso;

  const [viewMode, setViewMode] = useState<ScheduleViewMode>("day");
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const [feedback, setFeedback] = useState<ScheduleFeedback | null>(null);

  useEffect(() => {
    if (!feedback) return;
    const timeoutId = window.setTimeout(() => setFeedback(null), 3500);
    return () => window.clearTimeout(timeoutId);
  }, [feedback]);

  const patientMap = useMemo(() => {
    const map = new Map<string, Patient>();
    for (const patient of patients) {
      map.set(patient.id, patient);
    }
    return map;
  }, [patients]);

  const weekDays = useMemo(() => {
    if (!selectedDate) return [];
    return buildWeekDays(selectedDate, appointments, todayIso);
  }, [selectedDate, appointments, todayIso]);

  const dayAppointments = useMemo(
    () => appointments.filter((item) => item.date === selectedDate),
    [appointments, selectedDate]
  );

  const upcomingGroups = useMemo(() => {
    if (!todayIso) return [];
    const grouped = new Map<string, Appointment[]>();

    for (const item of appointments) {
      if (item.date < todayIso || item.status === "cancelled") continue;
      const list = grouped.get(item.date) ?? [];
      list.push(item);
      grouped.set(item.date, list);
    }

    return Array.from(grouped.entries()).map(([date, items]) => ({
      date,
      items,
    }));
  }, [appointments, todayIso]);

  const selectedAppointment = useMemo(
    () => appointments.find((item) => item.id === selectedAppointmentId) ?? null,
    [appointments, selectedAppointmentId]
  );

  const shiftWeek = useCallback(
    (weeks: number) => {
      if (!selectedDate) return;
      setSelectedDateOverride(addDays(selectedDate, weeks * 7));
    },
    [selectedDate]
  );

  const goToToday = useCallback(() => {
    setSelectedDateOverride(todayIso);
  }, [todayIso]);

  const openCreateForm = useCallback(() => {
    setEditingAppointment(null);
    setIsFormOpen(true);
  }, []);

  const openEditForm = useCallback((appointment: Appointment) => {
    setSelectedAppointmentId(null);
    setEditingAppointment(appointment);
    setIsFormOpen(true);
  }, []);

  const closeForm = useCallback(() => {
    setIsFormOpen(false);
    setEditingAppointment(null);
  }, []);

  const saveAppointment = useCallback(
    (input: AppointmentInput) => {
      const saved = editingAppointment
        ? appointmentsRepository.update(editingAppointment.id, input)
        : appointmentsRepository.create(input);

      setSelectedDateOverride(saved.date);
      closeForm();
      setSelectedAppointmentId(saved.id);
      setFeedback({
        message: editingAppointment
          ? "Agendamento atualizado."
          : "Atendimento agendado com sucesso.",
        tone: "success",
      });
    },
    [editingAppointment, closeForm]
  );

  const updateAppointmentStatus = useCallback(
    (appointment: Appointment, status: AppointmentStatus) => {
      const { id, createdAt: _createdAt, updatedAt: _updatedAt, ...rest } = appointment;
      void _createdAt;
      void _updatedAt;
      appointmentsRepository.update(id, { ...rest, status });
      setFeedback({ message: "Status atualizado.", tone: "info" });
    },
    []
  );

  const deleteAppointment = useCallback((id: string) => {
    const removed = appointmentsRepository.remove(id);
    if (!removed) return;

    setSelectedAppointmentId(null);
    setFeedback({ message: "Agendamento excluído.", tone: "info" });
  }, []);

  return {
    isLoaded,
    todayIso,
    selectedDate,
    setSelectedDate: setSelectedDateOverride,
    shiftWeek,
    goToToday,
    viewMode,
    setViewMode,
    weekDays,
    appointments,
    dayAppointments,
    upcomingGroups,
    patients,
    patientMap,
    selectedAppointment,
    openAppointmentDetail: setSelectedAppointmentId,
    closeAppointmentDetail: () => setSelectedAppointmentId(null),
    isFormOpen,
    editingAppointment,
    openCreateForm,
    openEditForm,
    closeForm,
    saveAppointment,
    updateAppointmentStatus,
    deleteAppointment,
    feedback,
    dismissFeedback: () => setFeedback(null),
  };
}
