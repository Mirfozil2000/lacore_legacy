import { FC, useEffect, useMemo } from "react";

import { ShoppingBagIcon } from "@lacore/components";
import { useUnit } from "effector-react";

import {
  $cartItemCodes,
  $cartPoints,
  $cartStep,
  $orderData,
  setOrderData,
} from "@/entities/cart";
import { CartSteps } from "@/entities/cart";
import { CurrencyTranslation } from "@/entities/currency";
import { $itemsMap } from "@/entities/items";
import { getDeliveryPrice } from "@/entities/order";
import { CartNextButton, Wallet } from "@/features";
import { sumMask } from "@/shared/helpers/sumMask";
import { $walletState } from "@/widgets/WalletOperations/store";
import { getCurrencyIdByRegionId } from "@/widgets/WalletOperations/store/helpers";

export const SummaryBlock: FC<{
  activeStep: CartSteps;
  backToCart: () => void;
  nextStep: () => void;
  goToStep: (stepId: CartSteps) => void;
}> = ({ activeStep, nextStep, backToCart, goToStep }) => {
  const [
    cartPoints,
    cartItemCodes,
    cartStep,
    itemsMap,
    orderData,
    walletState,
  ] = useUnit([
    $cartPoints,
    $cartItemCodes,
    $cartStep,
    $itemsMap,
    $orderData,
    $walletState,
  ]);

  const currency = useMemo(
    () =>
      " " +
      (walletState?.currencySlug
        ? CurrencyTranslation[walletState?.currencySlug]
        : CurrencyTranslation[getCurrencyIdByRegionId()]),
    [walletState]
  );

  const price = useMemo(() => {
    let res = cartStep?.price?.distributorPrice || 0;
    cartItemCodes?.forEach(({ itemCode, quantity }) => {
      res += itemsMap[itemCode].price.distributorPrice * quantity;
    });
    return res;
  }, [cartStep, cartItemCodes, itemsMap]);

  const finalPrice = useMemo(
    () =>
      price +
      orderData.finalDeliveryPrice -
      orderData.decreaseAmountInCurrencyInWallet,
    [
      price,
      orderData.finalDeliveryPrice,
      orderData.decreaseAmountInCurrencyInWallet,
    ]
  );

  useEffect(() => {
    const finalDeliveryPrice = getDeliveryPrice({
      deliveryPrice: orderData.deliveryPrice,
      deliveryTypeSlug: orderData.deliveryTypeSlug,
      // sdekTariff: orderData.sdekTariff,
      cartPoints,
    });
    setOrderData({ finalDeliveryPrice });
  }, [
    orderData.deliveryTypeSlug,
    // orderData.sdekTariff,
    orderData.deliveryPrice,
    cartPoints,
  ]);

  return (
    <div className="w-full  mbTablet:w-[328px] mbTablet:max-w-[328px] mbTablet:min-w-[328px] max-mbTablet:w-full  bTablet:min-w-[392px] bTablet:w-[392px] bTablet:max-w-[392px] rounded-[28px]">
      <div className="bg-white p-[24px]  flex flex-col gap-[24px] rounded-[28px]">
        <h2 className="text-[30px] font-semibold mb-[12px]">Сумма заказа</h2>
        <div className="w-full flex flex-col gap-[8px]">
          <div className="flex justify-between">
            <div className="font-font-normal text-[16px] text-[#736B68]">
              Товар
            </div>
            <div className="font-normal	">{sumMask(price) + currency}</div>
          </div>
          {/* <div className="flex justify-between">
            <div className="font-font-normal text-[16px] text-[#736B68]">
              Скидка
            </div>
            <div className="font-normal	">300 000 cум</div>
          </div> */}
          <div className="flex justify-between">
            <div className="font-font-normal text-[16px] text-[#736B68]">
              Персональная скидка
            </div>
            <div className="font-normal	">
              {orderData.decreaseAmountInCurrencyInWallet ? (
                <>{orderData.decreaseAmountInCurrencyInWallet + currency}</>
              ) : (
                "-"
              )}
            </div>
          </div>
          <div className="flex justify-between">
            <div className="font-font-normal text-[16px] text-[#736B68]">
              Бонусные баллы
            </div>
            <div className="font-normal	">{cartPoints} ББ</div>
          </div>
          <div className="flex justify-between">
            <div className="font-font-normal text-[16px] text-[#736B68]">
              Доставка
            </div>
            <div className="font-normal	">
              {orderData.finalDeliveryPrice > 0
                ? sumMask(orderData.finalDeliveryPrice) + currency
                : "-"}
            </div>
          </div>
          <div className="flex justify-between">
            <h2 className="text-[18px] sPhone:text-[20px] bPhone:text-[24px] font-semibold ">
              Итого
            </h2>
            <div className="text-[18px] sPhone:text-[20px] bPhone:text-[24px] font-semibold">
              {sumMask(finalPrice) + currency}
            </div>
          </div>
        </div>
        <div className="border-y-[#FFC9B3] border-y-2">
          <Wallet activeStep={activeStep} />
        </div>

        <CartNextButton
          nextStep={nextStep}
          activeStep={activeStep}
          goToStep={goToStep}
        />
      </div>
      <div className="max-mbTablet:hidden mbTablet:flex justify-center mt-5">
        <span className="flex items-center cursor-pointer" onClick={backToCart}>
          <p className="mr-2 text-sm text-[#736B68]">Вернуться в корзину</p>
          <ShoppingBagIcon fill={"#736B68"} />
        </span>
      </div>
    </div>
  );
};
