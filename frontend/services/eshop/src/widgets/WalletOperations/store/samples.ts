import { sample } from "effector";

import { loadCartFx } from "@/entities/cart/store/effects";
import { orderIsPaidDebounced } from "@/entities/order/store/store";
import {
  $month,
  $year,
  applyFillters,
} from "@/features/FilterByDataInPersonal/store";
import { createNotification, CreateNotificationProps } from "@/features/Notification/stores";

import { getOperationsFx, getUserActivityFx } from "./effect";
import {
  $loading,
  $userActivity,
  $userActivityLoading,
  $walletOperationsPagination,
  $walletState,
  changeOffset,
  debouncedLoadUserActivity,
  debouncedLoadWalletState,
  loadWalletState,
} from "./store";
import { WalletOperationsPaginate } from "./type";
import { SIZE_OPERATION_PER_PAGE } from "../const";

export { changeOffset } from "./store";

sample({
  clock: [changeOffset, applyFillters],
  target: loadWalletState,
});

sample({
  clock: changeOffset,
  fn: (offset) => ({
    offset: offset,
    operationsPerPage: SIZE_OPERATION_PER_PAGE,
  }),
  target: $walletOperationsPagination,
});

sample({
  clock: debouncedLoadWalletState,
  source: [$walletOperationsPagination, $month, $year],
  fn: ([walletOperationsPagination, month, year]) => ({
    walletOperationsPagination:
      walletOperationsPagination as WalletOperationsPaginate,
    month: month as string,
    year: year as string,
  }),
  target: getOperationsFx,
});

sample({
  clock: [getOperationsFx.pending, loadCartFx.pending],
  fn: () => true,
  target: $loading,
});

sample({
  clock: loadCartFx.doneData,
  source: $walletState,
  fn: (walletState, { wallet }) => ({
    ...walletState,
    balance: wallet.amount,
    currencyId: wallet.currencyId,
    currencySlug: wallet.currencySlug,
  }),
  target: $walletState,
});

sample({
  clock: getOperationsFx.doneData,
  fn: (walletState) => walletState,
  target: $walletState,
});

sample({
  clock: [getOperationsFx.fail, loadCartFx.fail],
  fn: ({ error }) =>
  ({
    message: error.message,
    type: "error",
    skipIfExist: true,
  }) as CreateNotificationProps,
target: createNotification,
});

sample({
  clock: [getOperationsFx.finally, loadCartFx.finally],
  fn: () => false,
  target: $loading,
});
///////////////////
sample({
  clock: [debouncedLoadUserActivity, orderIsPaidDebounced],
  target: getUserActivityFx,
});

sample({
  clock: getUserActivityFx.pending,
  fn: () => true,
  target: $userActivityLoading,
});

sample({
  clock: getUserActivityFx.doneData,
  fn: (response) => response || 0,
  target: $userActivity,
});

sample({
  clock: getUserActivityFx.finally,
  fn: () => false,
  target: $userActivityLoading,
});
