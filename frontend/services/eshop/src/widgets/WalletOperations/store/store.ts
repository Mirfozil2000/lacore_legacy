import { createEvent, createStore } from "effector";
import { debounce } from "patronum/debounce";

import { CurrencySlug } from "@/entities/currency";

import { WalletState } from "./type";
import { SIZE_OPERATION_PER_PAGE } from "../const";

export type WalletRepsonse = {
  amount: number;
  currencyId: number;
  currencySlug: CurrencySlug;
};

export const $walletState = createStore<WalletState>({
  balance: null,
  currencyId: null,
  currencySlug: null,
  operations: {
    list: [],
    totalOperationsCount: 0,
  },
});

export const $walletOperationsPagination = createStore({
  offset: 0,
  operationsPerPage: SIZE_OPERATION_PER_PAGE,
});
export const $loading = createStore(true);

export const changeOffset = createEvent<number>();

export const loadWalletState = createEvent();

export const debouncedLoadWalletState = debounce({
  source: loadWalletState,
  timeout: 200,
});

export const $userActivity = createStore<number>(0);
export const loadUserActivity = createEvent();

const timeout = 100;

export const debouncedLoadUserActivity = debounce({
  source: loadUserActivity,
  timeout,
});

export const $userActivityLoading = createStore(true);
