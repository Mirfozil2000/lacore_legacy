"use client";
import { FC, useEffect, useMemo } from "react";

import { ChevronLeft } from "@lacore/components";
import { useUnit } from "effector-react";

import { CurrencyTranslation } from "@/entities/currency";
import { FilterByDataInPersonal } from "@/features";
import { LinkButton, Pagination, TypeOfOperation } from "@/shared/components";
import { Table } from "@/shared/components";

import { monthForWalletOperations } from "./const";
import { translateWalletOperationDetails } from "./helpers";
import {
  $loading,
  $walletOperationsPagination,
  $walletState,
  changeOffset,
  loadWalletState,
} from "./store";
import { getCurrencyIdByRegionId } from "./store/helpers";

export const WalletOperations: FC = () => {
  const [walletOperationsPagination, loading, walletState] = useUnit([
    $walletOperationsPagination,
    $loading,
    $walletState,
  ]);

  const operationsData = useMemo(
    () =>
      walletState?.operations?.list?.map((oper, index) => [
        translateWalletOperationDetails(oper.details),
        `${new Date(oper.createdAt).getDate()} ${
          monthForWalletOperations[new Date(oper.createdAt).getMonth()]
        }, ${new Date(oper.createdAt).getFullYear()} `,
        <TypeOfOperation key={index} type={oper.operationSlug} />,
        oper.amount +
          " " +
          (walletState?.currencySlug
            ? CurrencyTranslation[walletState.currencySlug]
            : CurrencyTranslation[getCurrencyIdByRegionId()]),
      ]) || null,

    [walletState]
  );

  useEffect(() => {
    loadWalletState();
  }, []);

  return (
    <>
      <div className="h-full w-full bg-white rounded-[28px] p-[12px] bbbPhone:p-[24px] flex flex-col gap-[24px]">
        <div className="flex mTablet:items-center max-mTablet:flex-col max-mTablet:gap-[24px]">
          <h3 className="tracking-tight font-semibold text-lg sPhone:text-xl bPhone:text-2xl sTablet:text-3xl mr-[32px] whitespace-nowrap">
            История операций
          </h3>
          <FilterByDataInPersonal />
        </div>
        <Table
          columns={[
            "Детали операции",
            "Дата операции",
            "Тип операции",
            "Итого",
          ]}
          data={operationsData}
          loading={loading}
        />
      </div>
      <div className="flex justify-between mt-6">
        <div className="hidden sixGridBlockSpace:flex">
          <LinkButton
            className="flex  gap-[8px]"
            leftIcon={<ChevronLeft />}
            variant="onlyText"
            href="/personal"
          >
            Вернуться в личный кабинет
          </LinkButton>
        </div>

        <LinkButton
          className="hidden gap-[8px] max-sixGridBlockSpace:flex"
          leftIcon={<ChevronLeft />}
          variant="onlyText"
          href="/personal"
        >
          Назад
        </LinkButton>
        {operationsData?.length > 0 && (
          <Pagination
            totalSize={walletState?.operations?.totalOperationsCount}
            offset={walletOperationsPagination.offset}
            perPage={walletOperationsPagination.operationsPerPage}
            changeOffset={changeOffset}
            isLoading={loading}
          />
        )}
      </div>
    </>
  );
};
