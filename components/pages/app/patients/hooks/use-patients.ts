"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";

import { patientsRepository } from "@/lib/data/patients-repository";
import type { Patient, PatientInput, PatientStatus } from "@/lib/data/types";

import type { PatientFeedback, PatientFilterStatus } from "../types";
import { filterPatients } from "../utils";

const EMPTY_PATIENTS: Patient[] = [];

function getServerSnapshot(): Patient[] {
  return EMPTY_PATIENTS;
}

function subscribeHydration(): () => void {
  return () => undefined;
}

export function usePatients() {
  const patients = useSyncExternalStore(
    patientsRepository.subscribe,
    patientsRepository.list,
    getServerSnapshot
  );
  const isLoaded = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<PatientFilterStatus>("all");
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [feedback, setFeedback] = useState<PatientFeedback | null>(null);

  useEffect(() => {
    if (!feedback) return;
    const timeoutId = window.setTimeout(() => setFeedback(null), 3500);
    return () => window.clearTimeout(timeoutId);
  }, [feedback]);

  const filteredPatients = useMemo(
    () => filterPatients(patients, searchQuery, statusFilter),
    [patients, searchQuery, statusFilter]
  );

  const selectedPatient = useMemo(
    () => patients.find((patient) => patient.id === selectedPatientId) ?? null,
    [patients, selectedPatientId]
  );

  const openCreateForm = useCallback(() => {
    setEditingPatient(null);
    setIsFormOpen(true);
  }, []);

  const openEditForm = useCallback((patient: Patient) => {
    setSelectedPatientId(null);
    setEditingPatient(patient);
    setIsFormOpen(true);
  }, []);

  const closeForm = useCallback(() => {
    setIsFormOpen(false);
    setEditingPatient(null);
  }, []);

  const savePatient = useCallback(
    (input: PatientInput) => {
      const saved = editingPatient
        ? patientsRepository.update(editingPatient.id, input)
        : patientsRepository.create(input);

      closeForm();
      setSelectedPatientId(saved.id);
      setFeedback({
        message: editingPatient
          ? "Dados do paciente atualizados."
          : "Paciente cadastrado com sucesso.",
        tone: "success",
      });
    },
    [editingPatient, closeForm]
  );

  const updatePatientStatus = useCallback(
    (patient: Patient, nextStatus: PatientStatus) => {
      const { id, createdAt: _createdAt, updatedAt: _updatedAt, ...rest } = patient;
      void _createdAt;
      void _updatedAt;
      patientsRepository.update(id, { ...rest, status: nextStatus });
      setFeedback({ message: "Status do paciente atualizado.", tone: "info" });
    },
    []
  );

  const deletePatient = useCallback((id: string) => {
    const removed = patientsRepository.remove(id);
    if (!removed) return;

    setSelectedPatientId(null);
    setFeedback({ message: "Paciente excluído.", tone: "info" });
  }, []);

  const clearFilters = useCallback(() => {
    setSearchQuery("");
    setStatusFilter("all");
  }, []);

  return {
    patients,
    filteredPatients,
    isLoaded,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    clearFilters,
    selectedPatient,
    openPatientDetail: setSelectedPatientId,
    closePatientDetail: () => setSelectedPatientId(null),
    isFormOpen,
    editingPatient,
    openCreateForm,
    openEditForm,
    closeForm,
    savePatient,
    updatePatientStatus,
    deletePatient,
    feedback,
    dismissFeedback: () => setFeedback(null),
  };
}
