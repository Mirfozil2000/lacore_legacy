import { FC, useMemo } from "react";

import { CurrencyTranslation } from "@/entities/currency";
import { Order } from "@/entities/order";
import { sumMask } from "@/shared/helpers/sumMask";
import { multiply } from "@/shared/utils";
import { OperationTypes } from "@/widgets/WalletOperations/store";

import { StatusSlugButton } from "./StatusSlugButton";

export const RightBlockOrderDetails: FC<{
  orderDetails: Order;
  isLoading: boolean;
}> = ({ orderDetails, isLoading }) => {
  const costOfAllProducts = useMemo(() => {
    const itemsCost =
      orderDetails?.orderItems?.reduce(
        (acc, elem) => multiply(elem?.distributorPrice, elem?.quantity) + acc,
        0
      ) || 0;
    const stepCost = orderDetails.orderStep?.distributorPrice || 0;
    return itemsCost + stepCost;
  }, [orderDetails?.orderItems, orderDetails.orderStep?.distributorPrice]);

  const currency = useMemo(() => {
    if (
      !isLoading &&
      orderDetails.orderItems?.[0]?.currencySlug !== undefined
    ) {
      return CurrencyTranslation[orderDetails.orderItems?.[0].currencySlug];
    } else if (!isLoading && orderDetails.orderStep !== undefined) {
      return CurrencyTranslation[orderDetails.orderStep.currencySlug];
    }
  }, [isLoading, orderDetails.orderItems, orderDetails.orderStep]);

  const bonusPoints = useMemo(
    () =>
      orderDetails?.orderItems?.reduce(
        (acc, elem) => multiply(elem.bonus, elem.quantity) + acc,
        0
      ),
    [orderDetails?.orderItems]
  );

  const personalDiscount = useMemo(
    () =>
      (!isLoading &&
        orderDetails?.orderWalletHistory !== undefined &&
        orderDetails?.orderWalletHistory?.[0]?.operationSlug ===
          OperationTypes.CREDIT &&
        sumMask(orderDetails?.orderWalletHistory?.[0]?.fiatAmount)) ||
      undefined,
    [isLoading, orderDetails?.orderWalletHistory]
  );

  return (
    <div className="w-full  mbTablet:w-[328px] mbTablet:max-w-[328px] mbTablet:min-w-[328px] max-mbTablet:w-full  bTablet:min-w-[392px] bTablet:w-[392px] bTablet:max-w-[392px] rounded-[28px]">
      <div className="bg-white p-[24px]  flex flex-col gap-[24px] rounded-[28px]">
        <h2 className="text-[30px] font-semibold mb-[12px]">Сумма заказа</h2>
        <div className="w-full flex flex-col gap-[8px]">
          <div className="flex justify-between">
            <div className="font-font-normal text-[16px] text-[#736B68]">
              Товар
            </div>
            <div className="font-normal">
              {sumMask(costOfAllProducts || 0)} {currency}
            </div>
          </div>
          {personalDiscount && (
            <div className="flex justify-between">
              <div className="font-font-normal text-[16px] text-[#736B68]">
                Персональная скидка
              </div>
              <div className="font-normal">
                {personalDiscount} {currency}
              </div>
            </div>
          )}

          <div className="flex justify-between">
            <div className="font-font-normal text-[16px] text-[#736B68]">
              Бонусные баллы
            </div>
            <div className="font-normal	">+{bonusPoints} ББ</div>
          </div>
          <div className="flex justify-between">
            <div className="font-font-normal text-[16px] text-[#736B68]">
              Доставка
            </div>
            <div className="font-normal	">
              {sumMask(orderDetails?.deliveryPrice || 0)} {currency}
            </div>
          </div>
          <div className="flex justify-between">
            <h2 className="text-[18px] sPhone:text-[20px] bPhone:text-[24px] font-semibold ">
              Итого
            </h2>
            <div className="text-[18px] sPhone:text-[20px] bPhone:text-[24px] font-semibold">
              {orderDetails?.totalAmount && sumMask(orderDetails?.totalAmount)}{" "}
              {currency}
            </div>
          </div>
        </div>
        <div>
          <StatusSlugButton />
        </div>
      </div>
    </div>
  );
};
