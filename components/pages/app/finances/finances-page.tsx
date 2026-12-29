"use client";

import { Plus } from "lucide-react";

import PageTitle from "@/components/custom/page-title";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

import FinancesFeedbackBanner from "./components/finances-feedback-banner";
import FinancesMonthSelector from "./components/finances-month-selector";
import FinancesReportView from "./components/finances-report-view";
import FinancesSummaryCards from "./components/finances-summary-cards";
import FinancesUnbilledBanner from "./components/finances-unbilled-banner";
import TransactionDetailSheet from "./components/transaction-detail-sheet";
import TransactionFormSheet from "./components/transaction-form-sheet";
import TransactionsList from "./components/transactions-list";
import { FILTER_OPTIONS } from "./constants";
import { useFinances } from "./hooks/use-finances";
import type { FinancesTab } from "./types";

export default function FinancesPage() {
  const {
    isLoaded,
    todayIso,
    currentMonthKey,
    activeMonthKey,
    shiftMonth,
    goToCurrentMonth,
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
    openTransactionDetail,
    closeTransactionDetail,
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
    dismissFeedback,
  } = useFinances();

  return (
    <div className="flex flex-col gap-4">
      <PageTitle
        title="Finanças"
        subtitle="Recebimentos, despesas e relatórios mensais"
      />

      <FinancesFeedbackBanner feedback={feedback} onDismiss={dismissFeedback} />

      <FinancesMonthSelector
        activeMonthKey={activeMonthKey}
        currentMonthKey={currentMonthKey}
        onShiftMonth={shiftMonth}
        onGoToCurrentMonth={goToCurrentMonth}
      />

      <FinancesSummaryCards isLoaded={isLoaded} totals={totals} />

      <Tabs
        value={activeTab}
        onValueChange={(value) => setActiveTab(String(value) as FinancesTab)}
        className="w-full"
      >
        <TabsList className="w-full">
          <TabsTrigger value="transactions">Movimentações</TabsTrigger>
          <TabsTrigger value="reports">Relatórios</TabsTrigger>
        </TabsList>
      </Tabs>

      {activeTab === "transactions" ? (
        <>
          <FinancesUnbilledBanner
            appointments={unbilledAppointments}
            patientMap={patientMap}
            onRegister={registerFromAppointment}
          />

          <div className="flex items-center justify-between gap-2">
            <div
              role="group"
              aria-label="Filtrar movimentações"
              className="flex flex-wrap items-center gap-1.5"
            >
              {FILTER_OPTIONS.map((option) => {
                const isSelected = filter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setFilter(option.value)}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <Button type="button" size="sm" onClick={openCreateForm} className="shrink-0">
              <Plus aria-hidden="true" />
              Lançar
            </Button>
          </div>

          <TransactionsList
            transactions={filteredTransactions}
            patientMap={patientMap}
            isLoaded={isLoaded}
            hasAnyInMonth={monthTransactions.length > 0}
            onSelectTransaction={openTransactionDetail}
            onCreateClick={openCreateForm}
            onClearFilter={() => setFilter("all")}
          />
        </>
      ) : (
        <FinancesReportView
          incomeByCategory={reportData.incomeByCategory}
          expenseByCategory={reportData.expenseByCategory}
          byPaymentMethod={reportData.byPaymentMethod}
          topPatients={reportData.topPatients}
          monthlyComparison={reportData.monthlyComparison}
        />
      )}

      <TransactionDetailSheet
        transaction={selectedTransaction}
        patient={
          selectedTransaction?.patientId
            ? patientMap.get(selectedTransaction.patientId)
            : undefined
        }
        onClose={closeTransactionDetail}
        onEdit={openEditForm}
        onStatusChange={toggleTransactionStatus}
        onDelete={deleteTransaction}
      />

      <TransactionFormSheet
        open={isFormOpen}
        transaction={editingTransaction}
        defaultDate={todayIso}
        patients={patients}
        onClose={closeForm}
        onSubmit={saveTransaction}
      />
    </div>
  );
}
