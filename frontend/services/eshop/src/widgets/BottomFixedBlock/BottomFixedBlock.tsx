"use client";

import { FC, useMemo } from "react";

import { useUnit } from "effector-react";

import {
  $cartItemCodes,
  $cartStep,
  $orderData,
  CartSteps,
} from "@/entities/cart";
import { CurrencySlug, CurrencyTranslation } from "@/entities/currency";
import { $itemsMap } from "@/entities/items";
import { CartNextButton } from "@/features";
import { AuthorizeButton } from "@/shared/components";
import { sumMask } from "@/shared/helpers/sumMask";
import { cn } from "@/shared/utils";

const currency = " " + CurrencyTranslation[CurrencySlug.RUB];
const ruMultiplier = 45;

export const BottomFixedBlock: FC<{
  isAuth: boolean;
  nextStep: () => void;
  goToStep: (a: CartSteps) => void;
  activeStep: CartSteps;
}> = ({ isAuth, nextStep, goToStep, activeStep }) => {
  const [cartItemCodes, cartStep, itemsMap, orderData] = useUnit([
    $cartItemCodes,
    $cartStep,
    $itemsMap,
    $orderData,
  ]);

  const personalSale = useMemo(
    () => orderData.decreaseAmountInCurrencyInWallet * ruMultiplier,
    [orderData.decreaseAmountInCurrencyInWallet]
  );

  const price = useMemo(() => {
    let priceSum = cartStep?.price?.distributorPrice || 0;

    cartItemCodes?.forEach(({ itemCode, quantity }) => {
      priceSum += itemsMap[itemCode].price.distributorPrice * quantity;
    });

    return priceSum - personalSale + orderData.finalDeliveryPrice;
  }, [
    cartStep?.price?.distributorPrice,
    cartItemCodes,
    personalSale,
    orderData.finalDeliveryPrice,
    itemsMap,
  ]);

  return (
    <div className="w-full  sTablet:hidden fixed left-0 bottom-0">
      <div
        className={cn(
          "bg-white px-[30px] py-[12px] flex flex-col",
          isAuth ? "h-[112px]" : ""
        )}
      >
        {isAuth ? (
          <div className="flex flex-col gap-[12px] justify-around h-full">
            <div className="flex justify-between">
              <h2 className="text-[24px] font-semibold ">Итого</h2>
              <div className="text-[24px] font-semibold">
                {sumMask(price) + currency}
              </div>
            </div>
            <CartNextButton
              activeStep={activeStep}
              nextStep={nextStep}
              goToStep={goToStep}
            />
          </div>
        ) : (
          <div className="flex flex-col gap-[12px]">
            <div className="flex flex-col gap-[6px]">
              <h2 className="text-[30px] font-semibold max-sTablet:text-[24px] max-bPhone:text-[20px] max-sPhone:text-[18px]">
                Авторизируйтесь
              </h2>
              <p className="text-[16px]">
                Для оформления заказа необходимо войти в свой аккаунт
              </p>
            </div>
            <AuthorizeButton className="ml-auto">
              Авторизация/Регистрация
            </AuthorizeButton>
          </div>
        )}
      </div>
    </div>
  );
};
