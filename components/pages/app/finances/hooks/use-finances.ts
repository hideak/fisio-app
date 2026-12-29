"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";

import { appointmentsRepository } from "@/lib/data/appointments-repository";
import { patientsRepository } from "@/lib/data/patients-repository";
import { transactionsRepository } from "@/lib/data/transactions-repository";
import type {
  Appointment,
  FinancialTransaction,
  FinancialTransactionInput,
  Patient,
  TransactionStatus,
} from "@/lib/data/types";

import type {
  FinancesFeedback,
  FinancesTab,
  TransactionFilter,
} from "../types";
import {
  buildCategoryBreakdown,
  buildMonthlyComparison,
  buildPaymentMethodBreakdown,
  buildTopPatientsBreakdown,
  calculateMonthlyTotals,
  filterTransactions,
  getCurrentMonthKey,
  getTodayIsoDate,
  shiftMonthKey,
} from "../utils";

const EMPTY_TRANSACTIONS: FinancialTransaction[] = [];
const EMPTY_PATIENTS: Patient[] = [];
const EMPTY_APPOINTMENTS: Appointment[] = [];

function subscribeHydration(): () => void {
  return () => undefined;
}

export function useFinances() {
  const transactions = useSyncExternalStore(
    transactionsRepository.subscribe,
    transactionsRepository.list,
    () => EMPTY_TRANSACTIONS
  );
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
  const isLoaded = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );
  const currentMonthKey = useSyncExternalStore(
    subscribeHydration,
    getCurrentMonthKey,
    () => ""
  );
  const todayIso = useSyncExternalStore(
    subscribeHydration,
    getTodayIsoDate,
    () => ""
  );

  const [monthOverride, setMonthOverride] = useState<string | null>(null);
  const activeMonthKey = monthOverride ?? currentMonthKey;

  const [activeTab, setActiveTab] = useState<FinancesTab>("transactions");
  const [filter, setFilter] = useState<TransactionFilter>("all");
  const [selectedTransactionId, setSelectedTransactionId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] =
    useState<FinancialTransaction | null>(null);
  const [feedback, setFeedback] = useState<FinancesFeedback | null>(null);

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

  const monthTransactions = useMemo(
    () =>
      activeMonthKey
        ? transactions.filter((item) => item.date.startsWith(activeMonthKey))
        : [],
    [transactions, activeMonthKey]
  );

  const filteredTransactions = useMemo(
    () => filterTransactions(monthTransactions, filter),
    [monthTransactions, filter]
  );

  const totals = useMemo(
    () => calculateMonthlyTotals(monthTransactions),
    [monthTransactions]
  );

  const unbilledAppointments = useMemo(() => {
    if (!activeMonthKey) return [];
    const linkedIds = new Set(
      transactions
        .map((item) => item.appointmentId)
        .filter((id): id is string => Boolean(id))
    );

    return appointments.filter(
      (item) =>
        item.date.startsWith(activeMonthKey) &&
        item.status === "completed" &&
        !linkedIds.has(item.id)
    );
  }, [appointments, transactions, activeMonthKey]);

  const reportData = useMemo(
    () => ({
      incomeByCategory: buildCategoryBreakdown(monthTransactions, "income"),
      expenseByCategory: buildCategoryBreakdown(monthTransactions, "expense"),
      byPaymentMethod: buildPaymentMethodBreakdown(monthTransactions),
      topPatients: buildTopPatientsBreakdown(monthTransactions, patientMap),
      monthlyComparison: activeMonthKey
        ? buildMonthlyComparison(transactions, activeMonthKey, 4)
        : [],
    }),
    [monthTransactions, patientMap, transactions, activeMonthKey]
  );

  const selectedTransaction = useMemo(
    () => transactions.find((item) => item.id === selectedTransactionId) ?? null,
    [transactions, selectedTransactionId]
  );

  const shiftMonth = useCallback(
    (delta: number) => {
      if (!activeMonthKey) return;
      setMonthOverride(shiftMonthKey(activeMonthKey, delta));
    },
    [activeMonthKey]
  );

  const openCreateForm = useCallback(() => {
    setEditingTransaction(null);
    setIsFormOpen(true);
  }, []);

  const openEditForm = useCallback((transaction: FinancialTransaction) => {
    setSelectedTransactionId(null);
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  }, []);

  const closeForm = useCallback(() => {
    setIsFormOpen(false);
    setEditingTransaction(null);
  }, []);

  const saveTransaction = useCallback(
    (input: FinancialTransactionInput) => {
      const saved = editingTransaction
        ? transactionsRepository.update(editingTransaction.id, input)
        : transactionsRepository.create(input);

      setMonthOverride(saved.date.slice(0, 7));
      closeForm();
      setSelectedTransactionId(saved.id);
      setFeedback({
        message: editingTransaction
          ? "Lançamento atualizado."
          : "Lançamento registrado com sucesso.",
        tone: "success",
      });
    },
    [editingTransaction, closeForm]
  );

  const toggleTransactionStatus = useCallback(
    (transaction: FinancialTransaction, nextStatus: TransactionStatus) => {
      const { id, createdAt: _createdAt, updatedAt: _updatedAt, ...rest } = transaction;
      void _createdAt;
      void _updatedAt;
      transactionsRepository.update(id, { ...rest, status: nextStatus });
      setFeedback({
        message:
          nextStatus === "paid"
            ? "Marcado como pago."
            : "Marcado como pendente.",
        tone: "info",
      });
    },
    []
  );

  const registerFromAppointment = useCallback(
    (appointment: Appointment) => {
      const patient = patientMap.get(appointment.patientId);
      const patientName = patient?.fullName.split(" ")[0] ?? "Paciente";
      const amountCents = appointment.sessionValueCents ?? 15000;

      transactionsRepository.create({
        type: "income",
        status: "paid",
        category: "session",
        description: `Atendimento — ${patientName}`,
        amountCents,
        date: appointment.date,
        paymentMethod: patient?.paymentMethod ?? "pix",
        patientId: appointment.patientId,
        appointmentId: appointment.id,
        notes: "Registrado automaticamente a partir da agenda.",
      });
      setFeedback({
        message: "Recebimento registrado com sucesso.",
        tone: "success",
      });
    },
    [patientMap]
  );

  const deleteTransaction = useCallback((id: string) => {
    const removed = transactionsRepository.remove(id);
    if (!removed) return;

    setSelectedTransactionId(null);
    setFeedback({ message: "Lançamento excluído.", tone: "info" });
  }, []);

  return {
    isLoaded,
    todayIso,
    currentMonthKey,
    activeMonthKey,
    shiftMonth,
    goToCurrentMonth: () => setMonthOverride(currentMonthKey),
    activeTab,
    setActiveTab,
    filter,
    setFilter,
    patients,
    patientMap,
    monthTransactions,
    filteredTransactions,
    totals,
    unbilledAppointments,
    reportData,
    selectedTransaction,
    openTransactionDetail: setSelectedTransactionId,
    closeTransactionDetail: () => setSelectedTransactionId(null),
    isFormOpen,
    editingTransaction,
    openCreateForm,
    openEditForm,
    closeForm,
    saveTransaction,
    toggleTransactionStatus,
    registerFromAppointment,
    deleteTransaction,
    feedback,
    dismissFeedback: () => setFeedback(null),
  };
}
