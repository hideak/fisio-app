import type {
  ExpenseCategory,
  IncomeCategory,
  PaymentMethod,
  TransactionCategory,
  TransactionStatus,
  TransactionType,
} from "@/lib/data/types";

import type { TransactionFilter } from "./types";

export const TRANSACTION_TYPE_LABELS: Record<TransactionType, string> = {
  income: "Receita",
  expense: "Despesa",
};

export const TRANSACTION_STATUS_LABELS: Record<TransactionStatus, string> = {
  paid: "Pago",
  pending: "Pendente",
};

export const TRANSACTION_STATUS_CLASSES: Record<TransactionStatus, string> = {
  paid: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  pending: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
};

export const INCOME_CATEGORY_LABELS: Record<IncomeCategory, string> = {
  session: "Sessão avulsa",
  package: "Pacote / Plano",
  evaluation: "Avaliação",
  other_income: "Outra receita",
};

export const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  transport: "Transporte / Combustível",
  materials: "Materiais e insumos",
  equipment: "Equipamentos",
  education: "Cursos e formação",
  taxes: "Impostos / CREFITO",
  marketing: "Divulgação",
  other_expense: "Outra despesa",
};

export const TRANSACTION_CATEGORY_LABELS: Record<TransactionCategory, string> = {
  ...INCOME_CATEGORY_LABELS,
  ...EXPENSE_CATEGORY_LABELS,
};

export const INCOME_CATEGORY_OPTIONS: readonly {
  value: IncomeCategory;
  label: string;
}[] = [
  { value: "package", label: INCOME_CATEGORY_LABELS.package },
  { value: "session", label: INCOME_CATEGORY_LABELS.session },
  { value: "evaluation", label: INCOME_CATEGORY_LABELS.evaluation },
  { value: "other_income", label: INCOME_CATEGORY_LABELS.other_income },
];

export const EXPENSE_CATEGORY_OPTIONS: readonly {
  value: ExpenseCategory;
  label: string;
}[] = [
  { value: "transport", label: EXPENSE_CATEGORY_LABELS.transport },
  { value: "materials", label: EXPENSE_CATEGORY_LABELS.materials },
  { value: "equipment", label: EXPENSE_CATEGORY_LABELS.equipment },
  { value: "education", label: EXPENSE_CATEGORY_LABELS.education },
  { value: "taxes", label: EXPENSE_CATEGORY_LABELS.taxes },
  { value: "marketing", label: EXPENSE_CATEGORY_LABELS.marketing },
  { value: "other_expense", label: EXPENSE_CATEGORY_LABELS.other_expense },
];

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  pix: "Pix",
  card: "Cartão",
  cash: "Dinheiro",
  transfer: "Transferência",
  insurance: "Convênio",
};

export const PAYMENT_METHOD_OPTIONS: readonly {
  value: PaymentMethod;
  label: string;
}[] = [
  { value: "pix", label: PAYMENT_METHOD_LABELS.pix },
  { value: "card", label: PAYMENT_METHOD_LABELS.card },
  { value: "transfer", label: PAYMENT_METHOD_LABELS.transfer },
  { value: "cash", label: PAYMENT_METHOD_LABELS.cash },
  { value: "insurance", label: PAYMENT_METHOD_LABELS.insurance },
];

export const FILTER_OPTIONS: readonly {
  value: TransactionFilter;
  label: string;
}[] = [
  { value: "all", label: "Todos" },
  { value: "income", label: "Receitas" },
  { value: "expense", label: "Despesas" },
  { value: "pending", label: "Pendentes" },
];
