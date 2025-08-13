export type WalletDbRecordFullType = {
  id?: number;
  user_id: number;
  region_id: number;
  is_frozen: boolean;
  amount: number;
  WalletHistory?: DBWalletHistory[];
};

export type DBWalletHistory = {
  id: number;
  wallet_id: number;
  operation_id?: number;
  Operation?: { id: number; slug: string };
  year_month: number;
  currency_id: number;
  Currency?: { id: number; slug: string };
  fiat_points_rate: number;
  points_amount: number;
  fiat_amount: number;
  details: string;
  created_at: Date;
};

export type WalletHistoryResponse = {
  id: number;
  walletId: number;
  operationId: number;
  operationSlug: string;
  yearMonth: number;
  amount: number; // в валюте
  currencyId: number;
  currencySlug: string;
  details: string;
  createdAt: Date;
};
