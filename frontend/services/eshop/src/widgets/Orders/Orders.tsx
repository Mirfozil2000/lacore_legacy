"use client";
import { FC, useEffect, useMemo } from "react";

import { ChevronLeft } from "@lacore/components";
import { useUnit } from "effector-react";

import {
  $ordersAreLoading,
  $orderOperationsPagination,
  $orders,
  $totalOrders,
  changeOrderOffset,
  loadOrders,
} from "@/entities/order";
import { FilterByDataInPersonal } from "@/features";
import { LinkButton, Pagination } from "@/shared/components";
import { TableOrder } from "@/shared/components/TableOrder";

import { titlesForTables } from "./const";

export const Orders: FC = () => {
  const [orderOperationsPagination, ordersAreLoading, orders, totalOrders] =
    useUnit([
      $orderOperationsPagination,
      $ordersAreLoading,
      $orders,
      $totalOrders,
    ]);

  const isLoading = useMemo(
    () => ordersAreLoading || !Array.isArray(orders),
    [ordersAreLoading, orders]
  );

  useEffect(() => {
    loadOrders("without_filters");
  }, []);

  return (
    <>
      <div className="h-full w-full bg-white rounded-[28px] p-[12px] bbbPhone:p-[24px] flex flex-col gap-[24px]">
        <div className="flex flex-col gap-6">
          <div className="flex mTablet:items-center max-mTablet:flex-col max-mTablet:gap-[24px]">
            <h3 className="tracking-tight font-semibold text-lg sPhone:text-xl bPhone:text-2xl sTablet:text-3xl mr-[32px] whitespace-nowrap">
              История заказов
            </h3>
            <FilterByDataInPersonal />
          </div>
          <TableOrder
            headers={titlesForTables}
            data={orders}
            loading={isLoading}
          />
        </div>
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
        {orders !== null && orders?.length > 0 && (
          <Pagination
            totalSize={totalOrders}
            offset={orderOperationsPagination?.offset}
            perPage={orderOperationsPagination?.operationsPerPage}
            changeOffset={changeOrderOffset}
            isLoading={ordersAreLoading}
          />
        )}
      </div>
    </>
  );
};
