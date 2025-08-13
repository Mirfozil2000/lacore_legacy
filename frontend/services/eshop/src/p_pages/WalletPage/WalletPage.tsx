"use client";

import { FC, useMemo } from "react";

import { useUnit } from "effector-react";

import { CurrencyTranslation } from "@/entities/currency";
import { BreadCrumbs } from "@/features";
import { BlockLayout } from "@/layouts";
import { PageTitle, Skeleton } from "@/shared/components";
import { WalletOperations } from "@/widgets";
import { $walletState } from "@/widgets/WalletOperations/store";
import { getCurrencyIdByRegionId } from "@/widgets/WalletOperations/store/helpers";

export const WalletPage: FC = () => {
  const walletState = useUnit($walletState);
  const isLoading = useMemo(
    () => typeof walletState.balance !== "number",
    [walletState.balance]
  );

  const currencyTranslation = useMemo(
    () =>
      walletState?.currencySlug
        ? CurrencyTranslation[walletState.currencySlug]
        : CurrencyTranslation[getCurrencyIdByRegionId()],
    [walletState]
  );

  return (
    <>
      <BlockLayout bg="secondary" padding="breadCrumbs">
        <BreadCrumbs />
        <PageTitle title="Кошелек" />
        <h3 className="tracking-tight font-semibold text-lg sPhone:text-xl bPhone:text-2xl sTablet:text-3xl mt-[24px] flex">
          <span className="text-[#604C43] mr-1">Текущий баланс: </span>
          {isLoading ? (
            <Skeleton className="w-[65px] h-[35px] sTablet:w-[75px] mr-1" />
          ) : (
            walletState.balance
          )}
          {` ${currencyTranslation}`}
        </h3>
      </BlockLayout>
      <BlockLayout bg="secondary" padding="catalog">
        <WalletOperations />
      </BlockLayout>
    </>
  );
};
