"use client";

import { FC, FormEvent, useCallback, useMemo, useState } from "react";

import { Button, Input } from "@lacore/components";
import { useUnit } from "effector-react";

import {
  $cartItemCodes,
  $cartStep,
  $orderData,
  CartSteps,
  setOrderData,
} from "@/entities/cart";
import { CurrencyTranslation } from "@/entities/currency";
import { $itemsMap } from "@/entities/items";
import { sumMask } from "@/shared/helpers/sumMask";
import { $walletState } from "@/widgets/WalletOperations/store";
import { getCurrencyIdByRegionId } from "@/widgets/WalletOperations/store/helpers";

import styles from "./wallet.module.css";

export const Wallet: FC<{ activeStep: CartSteps }> = ({ activeStep }) => {
  const [cartItemCodes, cartStep, itemsMap, orderData, walletState] = useUnit([
    $cartItemCodes,
    $cartStep,
    $itemsMap,
    $orderData,
    $walletState,
  ]);

  const isLoading = useMemo(
    () => walletState?.balance === undefined,
    [walletState?.balance]
  );

  const currency = useMemo(
    () =>
      " " +
      (walletState?.currencySlug
        ? CurrencyTranslation[walletState.currencySlug]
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

  const priceWOPersonalSale = useMemo(
    () => price + orderData.finalDeliveryPrice,
    [price, orderData.finalDeliveryPrice]
  );

  const maxSaleAmount = useMemo(
    () =>
      (walletState?.balance || 0) > priceWOPersonalSale
        ? priceWOPersonalSale
        : walletState?.balance || 0,
    [walletState, priceWOPersonalSale]
  );

  const [value, setValue] = useState("");
  const handleChangeValue = useCallback(
    (event: FormEvent<HTMLInputElement>) => {
      const inputValue = event.currentTarget.value;

      if (!inputValue) setValue("");
      if (+inputValue > maxSaleAmount) {
        setValue(String(Math.floor(maxSaleAmount)));
      } else {
        setValue(String(Math.floor(+inputValue) || ""));
      }
    },
    [maxSaleAmount]
  );

  const disabled = useMemo(
    () =>
      isLoading ||
      +value > maxSaleAmount ||
      walletState?.balance === 0 ||
      activeStep === CartSteps.PAYMENT_STEP,
    [isLoading, value, walletState?.balance, activeStep, maxSaleAmount]
  );

  const submit = useCallback(() => {
    setOrderData({ decreaseAmountInCurrencyInWallet: +value });
  }, [value]);

  return (
    <div className="flex flex-col gap-[12px] my-3">
      <div className="justify-between">
        <p className="text-base leading-6 ">Доступно к списанию с кошелька:</p>
        <p className="text-base font-medium">
          {`${sumMask(walletState?.balance || 0)} ${currency}`}
        </p>
      </div>
      <div className="flex flex-col gap-[12px]">
        <Input
          type="number"
          className={styles.numberInput}
          placeholder="Введите сумму"
          onChange={handleChangeValue}
          value={value}
          disabled={disabled}
        />
        <Button disabled={disabled} onClick={submit} className="ml-auto w-max">
          Применить
        </Button>
      </div>
    </div>
  );
};
