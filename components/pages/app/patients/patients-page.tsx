"use client";

import PageTitle from "@/components/custom/page-title";

import PatientDetailSheet from "./components/patient-detail-sheet";
import PatientFeedbackBanner from "./components/patient-feedback-banner";
import PatientFormSheet from "./components/patient-form-sheet";
import PatientsList from "./components/patients-list";
import PatientsToolbar from "./components/patients-toolbar";
import { usePatients } from "./hooks/use-patients";

export default function PatientsPage() {
  const {
    patients,
    filteredPatients,
    isLoaded,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    clearFilters,
    selectedPatient,
    openPatientDetail,
    closePatientDetail,
    isFormOpen,
    editingPatient,
    openCreateForm,
    openEditForm,
    closeForm,
    savePatient,
    updatePatientStatus,
    deletePatient,
    feedback,
    dismissFeedback,
  } = usePatients();

  return (
    <div className="flex flex-col gap-4">
      <PageTitle
        title="Pacientes"
        subtitle="Cadastros, planos, histórico e acompanhamento"
      />

      <PatientFeedbackBanner feedback={feedback} onDismiss={dismissFeedback} />

      <PatientsToolbar
        searchQuery={searchQuery}
        statusFilter={statusFilter}
        totalCount={patients.length}
        visibleCount={filteredPatients.length}
        onSearchChange={setSearchQuery}
        onStatusFilterChange={setStatusFilter}
        onCreateClick={openCreateForm}
      />

      <PatientsList
        patients={filteredPatients}
        hasAnyPatient={patients.length > 0}
        isLoaded={isLoaded}
        onSelectPatient={openPatientDetail}
        onCreateClick={openCreateForm}
        onClearFilters={clearFilters}
      />

      <PatientDetailSheet
        patient={selectedPatient}
        onClose={closePatientDetail}
        onEdit={openEditForm}
        onStatusChange={updatePatientStatus}
        onDelete={deletePatient}
      />

      <PatientFormSheet
        open={isFormOpen}
        patient={editingPatient}
        onClose={closeForm}
        onSubmit={savePatient}
      />
    </div>
  );
}
