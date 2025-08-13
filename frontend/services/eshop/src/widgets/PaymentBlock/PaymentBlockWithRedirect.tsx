"use client";

import { FC, useEffect } from "react";

import { Button, LoaderIcon } from "@lacore/components";
import { useUnit } from "effector-react";

import {
  $createdOrder,
  $orderCreatingIsLoading,
  createOrder,
} from "@/entities/order";
import { LINKS } from "@/entities/routing";
import { PayForOrderForm } from "@/features";
import { ReverseTimer } from "@/shared/components/ReverseTimer/ReverseTimer";

export const PaymentBlockWithRedirect: FC = () => {
  const [createdOrder, ordercre$orderCreatingIsLoading] = useUnit([
    $createdOrder,
    $orderCreatingIsLoading,
  ]);

  useEffect(() => {
    createOrder();
  }, []);

  return (
    <div className="w-auto rounded-[28px] flex justify-center flex-col">
      {ordercre$orderCreatingIsLoading && !createdOrder?.id ? (
        <div className="flex flex-col items-center">
          <h2 className="text-[30px] text-center font-semibold max-sTablet:text-[24px] max-bPhone:text-[20px] max-sPhone:text-[18px]">
            Идет загрузка
          </h2>
          <LoaderIcon className="my-[100px]" size="16" />
        </div>
      ) : createdOrder?.id ? (
        <>
          <h2 className="text-[30px] text-center font-semibold max-sTablet:text-[24px] max-bPhone:text-[20px] max-sPhone:text-[18px]">
            Заказ был успешно создан
          </h2>
          <div className="mt-[100px] text-center m-auto">
            <p className="text-xl">Номер заказа: {createdOrder?.id}</p>
            <div className="my-[50px] border-red  border-4 rounded-[28px] py-3 w-[80vw] mTablet:w-[40vw]">
              <p className="p-1">
                Чтобы заказ не отменился,
                <br />
                оплатите его в течение <ReverseTimer initialTime={1200} /> минут
              </p>
            </div>
            <PayForOrderForm order={createdOrder} link={LINKS.CART} />
            <Button
              type="submit"
              form="payForOrderFormId"
              className="w-max m-auto"
            >
              Оплатить заказ
            </Button>
          </div>
        </>
      ) : (
        <>
          <h2 className="text-[30px] text-center font-semibold max-sTablet:text-[24px] max-bPhone:text-[20px] max-sPhone:text-[18px]">
            Что-то пошло не так
          </h2>
          <p className="my-[100px] text-center text-xl">
            Перезагрузите страницу
          </p>
        </>
      )}
    </div>
  );
};
