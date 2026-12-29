"use client";

import PageTitle from "@/components/custom/page-title";

import HomePendingPayments from "./components/home-pending-payments";
import HomeQuickActions from "./components/home-quick-actions";
import HomeStatsGrid from "./components/home-stats-grid";
import HomeTodaySchedule from "./components/home-today-schedule";
import { useHomeDashboard } from "./hooks/use-home-dashboard";

export default function HomePage() {
  const {
    isLoaded,
    greeting,
    dateSubtitle,
    patientsTotal,
    activePatientsCount,
    patientMap,
    todayAppointments,
    todayTotalMinutes,
    receivedThisMonthCents,
    pendingIncomeItems,
    pendingIncomeTotalCents,
    markTransactionPaid,
    confirmAppointment,
  } = useHomeDashboard();

  return (
    <div className="flex flex-col gap-4">
      <PageTitle title={greeting} subtitle={dateSubtitle} />

      <HomeStatsGrid
        isLoaded={isLoaded}
        todayCount={todayAppointments.length}
        todayTotalMinutes={todayTotalMinutes}
        activePatientsCount={activePatientsCount}
        patientsTotal={patientsTotal}
        receivedThisMonthCents={receivedThisMonthCents}
        pendingIncomeTotalCents={pendingIncomeTotalCents}
        pendingIncomeCount={pendingIncomeItems.length}
      />

      <HomeQuickActions />

      <HomeTodaySchedule
        isLoaded={isLoaded}
        appointments={todayAppointments}
        patientMap={patientMap}
        onConfirmAppointment={confirmAppointment}
      />

      <HomePendingPayments
        isLoaded={isLoaded}
        items={pendingIncomeItems}
        patientMap={patientMap}
        onMarkPaid={markTransactionPaid}
      />
    </div>
  );
}
