"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

import { appointmentsRepository } from "@/lib/data/appointments-repository";
import { patientsRepository } from "@/lib/data/patients-repository";
import { transactionsRepository } from "@/lib/data/transactions-repository";
import type {
  Appointment,
  FinancialTransaction,
  Patient,
} from "@/lib/data/types";

import {
  formatTodaySubtitle,
  getCurrentMonthPrefix,
  getGreetingText,
  getTodayIsoDate,
} from "../utils";

const EMPTY_PATIENTS: Patient[] = [];
const EMPTY_APPOINTMENTS: Appointment[] = [];
const EMPTY_TRANSACTIONS: FinancialTransaction[] = [];

function subscribeHydration(): () => void {
  return () => undefined;
}

export function useHomeDashboard() {
  const patients = useSyncExternalStore(
    patientsRepository.subscribe,
    patientsRepository.list,
    () => EMPTY_PATIENTS
  );
  const appointments = useSyncExternalStore(
    appointmentsRepository.subscribe,
    appointmentsRepository.list,
    () => EMPTY_APPOINTMENTS
  );
  const transactions = useSyncExternalStore(
    transactionsRepository.subscribe,
    transactionsRepository.list,
    () => EMPTY_TRANSACTIONS
  );
  const isLoaded = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );
  const todayIso = useSyncExternalStore(subscribeHydration, getTodayIsoDate, () => "");
  const monthPrefix = useSyncExternalStore(
    subscribeHydration,
    getCurrentMonthPrefix,
    () => ""
  );
  const greeting = useSyncExternalStore(
    subscribeHydration,
    getGreetingText,
    () => "Início"
  );
  const dateSubtitle = useSyncExternalStore(
    subscribeHydration,
    formatTodaySubtitle,
    () => "Resumo dos seus atendimentos e atividades do dia"
  );

  const patientMap = useMemo(() => {
    const map = new Map<string, Patient>();
    for (const patient of patients) {
      map.set(patient.id, patient);
    }
    return map;
  }, [patients]);

  const todayAppointments = useMemo(
    () =>
      appointments.filter(
        (item) => item.date === todayIso && item.status !== "cancelled"
      ),
    [appointments, todayIso]
  );

  const todayTotalMinutes = useMemo(
    () => todayAppointments.reduce((sum, item) => sum + item.durationMinutes, 0),
    [todayAppointments]
  );

  const activePatientsCount = useMemo(
    () => patients.filter((item) => item.status === "active").length,
    [patients]
  );

  const receivedThisMonthCents = useMemo(
    () =>
      transactions
        .filter(
          (item) =>
            item.type === "income" &&
            item.status === "paid" &&
            item.date.startsWith(monthPrefix)
        )
        .reduce((sum, item) => sum + item.amountCents, 0),
    [transactions, monthPrefix]
  );

  const pendingIncomeItems = useMemo(
    () =>
      transactions.filter(
        (item) => item.type === "income" && item.status === "pending"
      ),
    [transactions]
  );

  const pendingIncomeTotalCents = useMemo(
    () => pendingIncomeItems.reduce((sum, item) => sum + item.amountCents, 0),
    [pendingIncomeItems]
  );

  const markTransactionPaid = useCallback((transaction: FinancialTransaction) => {
    const { id, createdAt: _createdAt, updatedAt: _updatedAt, ...rest } = transaction;
    void _createdAt;
    void _updatedAt;
    transactionsRepository.update(id, { ...rest, status: "paid" });
  }, []);

  const confirmAppointment = useCallback((appointment: Appointment) => {
    const { id, createdAt: _createdAt, updatedAt: _updatedAt, ...rest } = appointment;
    void _createdAt;
    void _updatedAt;
    appointmentsRepository.update(id, { ...rest, status: "confirmed" });
  }, []);

  return {
    isLoaded,
    greeting,
    dateSubtitle,
    patientsTotal: patients.length,
    activePatientsCount,
    patientMap,
    todayAppointments,
    todayTotalMinutes,
    receivedThisMonthCents,
    pendingIncomeItems,
    pendingIncomeTotalCents,
    markTransactionPaid,
    confirmAppointment,
  };
}
