import { CurrencySlug } from "@/entities/currency";

export type WalletState = {
  balance: number | null;
  currencyId: number | null;
  currencySlug: CurrencySlug | null;
  operations: {
    list: WalletOperation[];
    totalOperationsCount: number;
  };
};

export enum OperationTypes {
  DEPOSIT = "deposit",
  CREDIT = "credit",
}

export const operationSlugTranslation = {
  [OperationTypes.DEPOSIT]: "Пополнение",
  [OperationTypes.CREDIT]: "Списание",
};

export type WalletOperation = {
  amount: number;
  createdAt: Date;
  details: string;
  id: number;
  operationId: number;
  operationSlug: OperationTypes;
  walletId: number;
  yearMonth: number;
};

export type WalletOperationsPaginate = {
  offset: number;
  operationsPerPage: number;
};
