"use client";

import { FC, useCallback, useMemo, useState } from "react";

import { useUnit } from "effector-react";

import { CartProductItem, CartStepItem } from "@/complex";
import { $cartItemCodes, $cartStep } from "@/entities/cart";
import { config } from "@/entities/config";
import { $itemsMap, ItemCode } from "@/entities/items";
import { DeleteSelectedItemsFromCart, Search } from "@/features";

import { EmptyCart } from "./components";

export const CartItemsList: FC = () => {
  const isAuth = config.isAuth;

  const [cartItemCodes, cartStep, itemsMap] = useUnit([
    $cartItemCodes,
    $cartStep,
    $itemsMap,
  ]);

  const [chosenItemCodes, setChosenItemCodes] = useState<ItemCode[]>([]);

  const chooseItemHandler = useCallback((itemCode: ItemCode, add: boolean) => {
    setChosenItemCodes((prev) => {
      const isChosen = prev?.filter((code) => code === itemCode)?.length > 0;
      if (add && !isChosen) {
        return [...prev, itemCode];
      } else if (!add && isChosen) {
        return prev?.filter((code) => code !== itemCode);
      } else {
        return prev;
      }
    });
  }, []);

  const [chosenStepCode, setChosenStepCode] = useState<boolean>(false);

  const chooseStepHandler = useCallback(() => {
    setChosenStepCode((prev) => !prev);
  }, []);

  const chosenAmount = useMemo(
    () => chosenItemCodes.length + (chosenStepCode ? 1 : 0),
    [chosenItemCodes, chosenStepCode]
  );

  return (
    <div className="w-auto rounded-[28px]">
      <div className="bg-white h-full w-full flex flex-col gap-[24px] rounded-[28px]">
        <div className="bg-white h-full w-full flex flex-col gap-[24px] rounded-[28px]">
          <Search text="Введите артикул товара" />
        </div>
        {!isAuth ? (
          <EmptyCart isAuth={isAuth} />
        ) : cartItemCodes?.length === 0 && !cartStep?.code ? (
          <EmptyCart isAuth={isAuth} />
        ) : (
          <>
            <div className="flex justify-between bPhone:gap-[12px] bPhone:flex-col sTablet:flex-row">
              <div className="flex w-full sTablet:w-[100px]  bPhone:gap-[24px] gap-[24px] sTablet:flex-col sLaptop:flex-row  max-bTablet:gap-[12px] max-bPhone:flex max-bPhone:items-center">
                <h2 className="text-[30px] font-semibold max-bPhone:text-[20px] max-sTablet:text-[24px]">
                  Товары
                </h2>
                <span className="flex font-medium text-[16px] sLaptop:p-0  items-center whitespace-nowrap sTablet:pb-2 text-[#736B68]  max-bTablet:text-[14px]">
                  <p className="hidden sPhone:flex mr-1">Выбрано </p>
                  {chosenAmount} из
                  {(cartItemCodes?.length || 0) + (cartStep ? 1 : 0)}
                </span>
              </div>
              <div className="flex max-bPhone:justify-end gap-[4px] items-end justify-between sLaptop:items-center">
                <DeleteSelectedItemsFromCart
                  stepCode={cartStep?.code}
                  itemCodeArray={chosenItemCodes}
                />
              </div>
            </div>
            <div className="flex flex-col gap-[12px] justify-center">
              {cartItemCodes?.map(({ itemCode, quantity }, index) => (
                <CartProductItem
                  key={index}
                  item={itemsMap[itemCode]}
                  quantity={quantity}
                  chosenArray={chosenItemCodes}
                  choose={chooseItemHandler}
                />
              ))}
              {cartStep?.code && (
                <CartStepItem
                  step={cartStep}
                  isChosen={chosenStepCode}
                  choose={chooseStepHandler}
                />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
