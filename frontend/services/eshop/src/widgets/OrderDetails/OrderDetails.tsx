"use client";

import { FC, useEffect, useMemo } from "react";

import { LoaderIcon, TextWithBorder } from "@lacore/components";
import { useUnit } from "effector-react";
import { usePathname, useRouter } from "next/navigation";

import { OrderItemCard } from "@/complex/OrderItem/OrderItem";
import {
  $isLoadingCancelOrder,
  $isLoadingOrderDetail,
  $orderDetails,
  OrderStatusSlug,
  clearOrderDetails,
  loadOrderDetailsByCode,
  orderIsPaid,
  statusSlugTranslation,
} from "@/entities/order";
import { Skeleton } from "@/shared/components";

import { CancelTwoOrdersModal } from "./components/CancelTwoOrdersModal";
import { RightBlockOrderDetails } from "./components/RightBlockOrderDetails";
import { StepOrderDetails } from "./components/StepOrderDetail";
import { monthForOrders } from "../Orders/const";
import { SkeletonBlock } from "../RightPanel/components";

export type OrderDetailsProps = {
  orderId: number;
  searchParams: {
    successful_payment: string;
    order_paid: string;
    transaction_id: string;
  };
};

export const OrderDetails: FC<OrderDetailsProps> = ({
  orderId,
  searchParams,
}) => {
  const [orderDetails, isLoading, isLoadingCancelOrder] = useUnit([
    $orderDetails,
    $isLoadingOrderDetail,
    $isLoadingCancelOrder,
  ]);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (
      searchParams?.successful_payment === "true" &&
      searchParams?.order_paid &&
      searchParams.transaction_id
    ) {
      orderIsPaid({
        orderId: +searchParams.order_paid,
        transactionId: searchParams.transaction_id,
      });
      router.push(pathname);
    } else {
      loadOrderDetailsByCode(orderId);
    }
  }, [
    searchParams?.successful_payment,
    searchParams?.order_paid,
    searchParams.transaction_id,
    router,
    pathname,
    orderId,
  ]);

  useEffect(() => {
    loadOrderDetailsByCode(orderId);
  }, [orderId]);

  useEffect(() => () => clearOrderDetails(), []);

  const datePaid = useMemo(() => {
    const theDate = orderDetails?.statusHistory?.filter(
      (order) => order.statusSlug === OrderStatusSlug.PAID
    )?.[0];
    if (!theDate) return undefined;
    const date = new Date(theDate?.createdAt);
    const day = date.getDate();
    const month = monthForOrders[date?.getMonth()];
    const hour = date.getHours();
    const minute = date?.getMinutes();
    const min = minute < 10 ? `0${minute}` : minute;

    return `${day} ${month} ${hour}:${min}`;
  }, [orderDetails?.statusHistory]);

  const dateCreated = useMemo(() => {
    const created = new Date(orderDetails?.createdAt || "");
    return `${created.getDate()} ${
      monthForOrders[created.getMonth()]
    } ${created.getFullYear()}`;
  }, [orderDetails?.createdAt]);

  return isLoadingCancelOrder ? (
    <div className="w-full h-[200px] flex justify-center items-center flex-col gap-[12px]">
      <p>Идет отмена заказа</p>
      <LoaderIcon size="16" />
    </div>
  ) : (
    <>
      <CancelTwoOrdersModal />
      <div className="bg-secondary w-full flex gap-[24px] max-mbTablet:flex-col pt-[24px] bPhone:pt-9 bTablet:pt-[52px] pb-10 sPhone:pb-[52px] sTablet:pb-[100px]">
        <div className="bg-white h-full w-full p-[24px] max-bPhone:px-[12px] flex flex-col gap-[24px] rounded-[28px]">
          <div className="flex flex-col gap-[12px]">
            <h2 className="text-[30px] font-semibold max-bPhone:text-[20px] max-sTablet:text-[24px] flex items-center gap-[12px]">
              Статус:{" "}
              {orderDetails?.statusSlug &&
                statusSlugTranslation[orderDetails?.statusSlug]}{" "}
              {datePaid !== undefined && (
                <p className="font-manrope text-lg font-semibold leading-9 tracking-tight  text-[#736B68] center">
                  {datePaid}
                </p>
              )}
            </h2>
            {orderDetails?.createdAt ? (
              <p className="font-manrope text-xl font-semibold leading-9 tracking-tight text-left text-[#736B68]">
                Создан: {dateCreated}
              </p>
            ) : (
              <Skeleton className="w-[200px] h-[20px]" />
            )}
            {isLoading ? (
              <Skeleton className="h-[200px]" />
            ) : (
              <div className="flex flex-col gap-[12px]">
                {orderDetails?.orderItems?.map((elem, index) => (
                  <OrderItemCard key={index} item={elem} />
                ))}
                {orderDetails?.orderStep?.code && (
                  <StepOrderDetails step={orderDetails?.orderStep} />
                )}
              </div>
            )}
          </div>
          {orderDetails?.deliveryAdress ? (
            <div className="flex flex-col gap-[12px]">
              <h2 className="text-[30px] font-semibold max-bPhone:text-[20px] max-sTablet:text-[24px]">
                Доставка
              </h2>
              <div className="w-full gap-[8px] flex flex-col border-2 border-tertiary h-[148px] bPhone:h-[132px] justify-center rounded-[28px] mt-[12px] px-[24px] sTablet:px-[48px] ">
                <h4 className="text-[16px] max-sTablet:font-medium bPhone:text-[20px] font-semibold">
                  СДЭК
                </h4>
                <p className="text-[14px] font-medium">
                  Пункт выдачи: {orderDetails?.deliveryAdress}
                </p>
              </div>
            </div>
          ) : (
            <Skeleton className="h-[200px]" />
          )}

          <div className="flex flex-col gap-[12px]">
            <h2 className="text-[30px] font-semibold max-bPhone:text-[20px] max-sTablet:text-[24px]">
              Получатель заказа
            </h2>
            {orderDetails?.recepientName ? (
              <div className="flex gap-[12px] flex-col">
                <div className="flex gap-[6px] flex-col">
                  <div className="flex max-sPhone:flex-col flex-row gap-[12px] ">
                    <TextWithBorder className="px-4 py-2">
                      {orderDetails?.recepientName || ""}
                    </TextWithBorder>
                    <TextWithBorder className="px-4 py-2">
                      {orderDetails?.recepientMiddlename || ""}
                    </TextWithBorder>
                    <TextWithBorder className="px-4 py-2">
                      {orderDetails?.recepientSurname || ""}
                    </TextWithBorder>
                  </div>
                </div>
                <div className="flex gap-[6px] flex-col">
                  <TextWithBorder className="px-4 py-2">
                    {orderDetails?.recepientPhonenumber || ""}
                  </TextWithBorder>
                </div>
              </div>
            ) : (
              <Skeleton className="flex h-[150px]" />
            )}
          </div>
        </div>
        {typeof orderDetails?.totalAmount === "number" ? (
          <RightBlockOrderDetails
            isLoading={isLoading}
            orderDetails={orderDetails}
          />
        ) : (
          <SkeletonBlock orderDetails />
        )}
      </div>
    </>
  );
};
