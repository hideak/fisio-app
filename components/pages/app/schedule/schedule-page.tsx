"use client";

import PageTitle from "@/components/custom/page-title";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus } from "lucide-react";

import AppointmentDetailSheet from "./components/appointment-detail-sheet";
import AppointmentFormSheet from "./components/appointment-form-sheet";
import ScheduleDayList from "./components/schedule-day-list";
import ScheduleDaySummary from "./components/schedule-day-summary";
import ScheduleFeedbackBanner from "./components/schedule-feedback-banner";
import ScheduleUpcomingList from "./components/schedule-upcoming-list";
import ScheduleWeekStrip from "./components/schedule-week-strip";
import { useSchedule } from "./hooks/use-schedule";
import type { ScheduleViewMode } from "./types";

export default function SchedulePage() {
  const {
    isLoaded,
    todayIso,
    selectedDate,
    setSelectedDate,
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
    openAppointmentDetail,
    closeAppointmentDetail,
    isFormOpen,
    editingAppointment,
    openCreateForm,
    openEditForm,
    closeForm,
    saveAppointment,
    updateAppointmentStatus,
    deleteAppointment,
    feedback,
    dismissFeedback,
  } = useSchedule();

  return (
    <div className="flex flex-col gap-4">
      <PageTitle
        title="Agenda"
        subtitle="Organize e acompanhe seus atendimentos"
      />

      <ScheduleFeedbackBanner feedback={feedback} onDismiss={dismissFeedback} />

      <Tabs
        value={viewMode}
        onValueChange={(value) => setViewMode(String(value) as ScheduleViewMode)}
        className="w-full"
      >
        <TabsList className="w-full">
          <TabsTrigger value="day">Por dia</TabsTrigger>
          <TabsTrigger value="upcoming">Próximos</TabsTrigger>
        </TabsList>
      </Tabs>

      {viewMode === "day" ? (
        <>
          <ScheduleWeekStrip
            selectedDate={selectedDate}
            todayIso={todayIso}
            weekDays={weekDays}
            onSelectDate={setSelectedDate}
            onShiftWeek={shiftWeek}
            onGoToToday={goToToday}
          />
          <ScheduleDaySummary
            selectedDate={selectedDate}
            todayIso={todayIso}
            dayAppointments={dayAppointments}
            onCreateClick={openCreateForm}
          />
          <ScheduleDayList
            appointments={dayAppointments}
            patientMap={patientMap}
            isLoaded={isLoaded}
            onSelectAppointment={openAppointmentDetail}
            onCreateClick={openCreateForm}
          />
        </>
      ) : (
        <>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground">
              Atendimentos ativos a partir de hoje
            </p>
            <Button type="button" size="sm" onClick={openCreateForm}>
              <Plus aria-hidden="true" />
              Agendar
            </Button>
          </div>
          <ScheduleUpcomingList
            groups={upcomingGroups}
            todayIso={todayIso}
            patientMap={patientMap}
            isLoaded={isLoaded}
            onSelectAppointment={openAppointmentDetail}
          />
        </>
      )}

      <AppointmentDetailSheet
        appointment={selectedAppointment}
        patient={
          selectedAppointment
            ? patientMap.get(selectedAppointment.patientId)
            : undefined
        }
        onClose={closeAppointmentDetail}
        onEdit={openEditForm}
        onStatusChange={updateAppointmentStatus}
        onDelete={deleteAppointment}
      />

      <AppointmentFormSheet
        open={isFormOpen}
        appointment={editingAppointment}
        defaultDate={selectedDate || todayIso}
        patients={patients}
        appointments={appointments}
        onClose={closeForm}
        onSubmit={saveAppointment}
      />
    </div>
  );
}
