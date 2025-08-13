"use client";

import { FC } from "react";

import { TextWithBorder } from "@lacore/components";
import { useUnit } from "effector-react";

import { ItemConfirmStep, StepConfirmStep } from "@/complex";
import { $cartItemCodes, $cartStep, $orderData } from "@/entities/cart";
import { CurrencySlug, CurrencyTranslation } from "@/entities/currency";
import { $itemsMap } from "@/entities/items";

export const ConfirmBlock: FC = () => {
  const [cartItemCodes, cartStep, itemsMap, orderData] = useUnit([
    $cartItemCodes,
    $cartStep,
    $itemsMap,
    $orderData,
  ]);

  return (
    <div className="w-auto rounded-[28px]">
      <div className="bg-white h-full w-full flex flex-col gap-[24px] rounded-[28px]">
        <div className="flex flex-col gap-[12px]">
          <h2 className="text-[30px] font-semibold max-bPhone:text-[20px] max-sTablet:text-[24px]">
            Товар
          </h2>
          <div className="flex flex-col gap-[12px]">
            {cartItemCodes?.map(({ itemCode, quantity }, index) => (
              <ItemConfirmStep
                key={index}
                quantity={quantity}
                item={itemsMap[itemCode]}
              />
            ))}
            {cartStep?.code && <StepConfirmStep step={cartStep} />}
          </div>
        </div>
        <div className="flex flex-col gap-[12px]">
          <h2 className="text-[30px] font-semibold max-bPhone:text-[20px] max-sTablet:text-[24px]">
            Доставка
          </h2>
          <div className="w-full gap-[8px] flex flex-col border-2 border-tertiary h-[148px] bPhone:h-[132px] justify-center rounded-[28px] mt-[12px] px-[24px] sTablet:px-[48px] ">
            <h4 className="text-[16px] max-sTablet:font-medium bPhone:text-[20px] font-semibold">
              СДЭК
            </h4>
            <p className="text-[14px] font-medium">
              Пункт выдачи: {orderData.deliveryAdress}
            </p>
            <p className="text-[14px] font-semibold">
              Стоимость доставки:{" "}
              {orderData.finalDeliveryPrice +
                " " +
                CurrencyTranslation[CurrencySlug.RUB]}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-[12px]">
          <h2 className="text-[30px] font-semibold max-bPhone:text-[20px] max-sTablet:text-[24px]">
            Получатель заказа
          </h2>
          <div className="flex gap-[12px] flex-col">
            <div className="flex gap-[6px] flex-col">
              <div className="flex max-sPhone:flex-col flex-row gap-[12px] ">
                <TextWithBorder className="px-4 py-2">
                  {orderData.recepientName}
                </TextWithBorder>
                <TextWithBorder className="px-4 py-2">
                  {orderData.recepientMiddlename}
                </TextWithBorder>
                <TextWithBorder className="px-4 py-2">
                  {orderData.recepientSurname}
                </TextWithBorder>
              </div>
            </div>
            <div className="flex gap-[6px] flex-col">
              <TextWithBorder className="px-4 py-2">
                {orderData.recepientPhonenumber}
              </TextWithBorder>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
