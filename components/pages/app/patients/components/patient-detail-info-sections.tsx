import type { Patient } from "@/lib/data/types";

import {
  FREQUENCY_LABELS,
  GENDER_LABELS,
  LOCATION_LABELS,
  PAYMENT_METHOD_LABELS,
} from "../constants";
import {
  calculateAge,
  calculatePlanPricing,
  formatCurrencyBRL,
  formatDateBR,
  formatFullAddress,
} from "../utils";
import { DetailRow, PatientDetailSection } from "./patient-detail-section";

interface PatientDetailInfoSectionsProps {
  patient: Patient;
}

export default function PatientDetailInfoSections({
  patient,
}: PatientDetailInfoSectionsProps) {
  const age = calculateAge(patient.birthDate);
  const birthSummary = [
    formatDateBR(patient.birthDate),
    age !== null ? `${age} anos` : "",
  ]
    .filter(Boolean)
    .join(" • ");
  const fullAddress = formatFullAddress(patient.address);
  const emergencySummary = [
    patient.emergencyContact.name,
    patient.emergencyContact.relationship
      ? `(${patient.emergencyContact.relationship})`
      : "",
    patient.emergencyContact.phone,
  ]
    .filter(Boolean)
    .join(" ");
  const hasAddress = Boolean(fullAddress || patient.address.reference);
  const hasClinical = Boolean(
    patient.chiefComplaint ||
      patient.medicalHistory ||
      patient.restrictions ||
      patient.treatmentGoals ||
      patient.notes
  );

  const {
    meta: planMeta,
    sessionCents: effectiveSessionCents,
    totalPackageCents,
    savingsCents,
  } = calculatePlanPricing(patient.plan, patient.sessionValueCents);
  const planSummary =
    planMeta.sessionsCount > 1
      ? `${planMeta.label} • ${planMeta.durationLabel}`
      : `${planMeta.label} • ${planMeta.sessionDurationMinutes} min`;
  const packageSummary =
    planMeta.sessionsCount > 1 && savingsCents > 0
      ? `${formatCurrencyBRL(totalPackageCents)} (economia de ${formatCurrencyBRL(savingsCents)})`
      : formatCurrencyBRL(totalPackageCents);

  return (
    <>
      <PatientDetailSection title="Plano e atendimento">
        <DetailRow label="Plano" value={planSummary} />
        <DetailRow label="Frequência" value={FREQUENCY_LABELS[patient.frequency]} />
        <DetailRow
          label="Duração por sessão"
          value={`${planMeta.sessionDurationMinutes} minutos`}
        />
        <DetailRow
          label="Modalidade"
          value={LOCATION_LABELS[patient.attendanceLocation]}
        />
        <DetailRow
          label="Valor da sessão"
          value={formatCurrencyBRL(effectiveSessionCents)}
        />
        {planMeta.sessionsCount > 1 ? (
          <DetailRow label="Total do pacote" value={packageSummary} />
        ) : null}
        <DetailRow
          label="Forma de pagamento"
          value={PAYMENT_METHOD_LABELS[patient.paymentMethod]}
        />
        <DetailRow
          label="Preferência de horário"
          value={patient.preferredSchedule}
        />
        <DetailRow
          label="Início do acompanhamento"
          value={formatDateBR(patient.startDate)}
        />
      </PatientDetailSection>

      <PatientDetailSection title="Dados pessoais">
        <DetailRow label="Telefone" value={patient.phone} />
        <DetailRow label="E-mail" value={patient.email} />
        <DetailRow label="Nascimento" value={birthSummary} />
        <DetailRow label="Sexo" value={GENDER_LABELS[patient.gender]} />
        <DetailRow label="CPF" value={patient.cpf} />
        <DetailRow label="Profissão" value={patient.profession} />
        <DetailRow label="Contato de emergência" value={emergencySummary} />
      </PatientDetailSection>

      {hasAddress ? (
        <PatientDetailSection title="Endereço">
          <DetailRow label="Endereço" value={fullAddress} />
          <DetailRow
            label="Ponto de referência / acesso"
            value={patient.address.reference}
          />
        </PatientDetailSection>
      ) : null}

      {hasClinical ? (
        <PatientDetailSection title="Clínico e observações">
          <DetailRow label="Queixa principal" value={patient.chiefComplaint} />
          <DetailRow
            label="Histórico médico e lesões"
            value={patient.medicalHistory}
          />
          <DetailRow
            label="Restrições e contraindicações"
            value={patient.restrictions}
          />
          <DetailRow
            label="Objetivos do tratamento"
            value={patient.treatmentGoals}
          />
          <DetailRow label="Observações gerais" value={patient.notes} />
        </PatientDetailSection>
      ) : null}
    </>
  );
}
