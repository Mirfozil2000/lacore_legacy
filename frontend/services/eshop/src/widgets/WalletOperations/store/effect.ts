import { isModelRejected, isModelResolved } from "@lacore/transport";
import { createEffect } from "effector";

import { CurrencySlug } from "@/entities/currency";
import { stepsApi } from "@/entities/step/api/api";
import {
  StepProgress,
  setStepProgress,
} from "@/entities/step/stepProgress/store";
import {
  ErrorArgs,
  translateError,
  TranslationError,
} from "@/shared/translate";

import { walletApi } from "./api";
import { WalletOperation, WalletOperationsPaginate, WalletState } from "./type";

export const getOperationsFx = createEffect(
  async ({
    walletOperationsPagination,
    year,
    month,
  }: {
    walletOperationsPagination: WalletOperationsPaginate;
    month: string;
    year: string;
  }): Promise<WalletState> => {
    const [response] = await walletApi.getWalletHistory({
      offset: walletOperationsPagination.offset,
      limit: walletOperationsPagination.operationsPerPage,
      fromDate: Number(year + (month.length === 1 ? "0" + month : month)),
      toDate: Number(year + (month.length === 1 ? "0" + month : month)),
    });
    if (isModelResolved(response)) {
      const data = response.data as {
        walletBalance: number;
        walletCurrencyId: number;
        walletCurrencySlug: CurrencySlug;
        walletHistory: WalletOperation[];
        total: number;
      };

      return {
        balance: data.walletBalance,
        currencyId: data.walletCurrencyId,
        currencySlug: data.walletCurrencySlug,
        operations: {
          list: data.walletHistory,
          totalOperationsCount: data.total,
        },
      };
    } else {
      if (isModelRejected(response)) {
        const error = response.error as ErrorArgs;
        throw new TranslationError(translateError(error));
      }
      throw new Error("Возникла неизвестная ошибка, перезагрузите страницу");
    }
  }
);

export const getUserActivityFx = createEffect(async (): Promise<number> => {
  const today = new Date();
  const year = today.getUTCFullYear();
  const month = today.getMonth() + 1; // 1 - январь
  const startYearMonth = String(year) + (month < 10 ? "0" + month : month);

  const [stepProgress] = await stepsApi.getStepProgress(+startYearMonth);
  if (isModelResolved(stepProgress)) {
    const data = stepProgress.data as StepProgress;
    setStepProgress(data);

    return data.usersActivityThisMonth?.personalPoints || 0;
  } else {
    if (isModelRejected(stepProgress)) {
      const error = stepProgress.error as ErrorArgs;
      throw new TranslationError(translateError(error));
    }
    throw new Error("Возникла неизвестная ошибка, перезагрузите страницу");
  }
});
