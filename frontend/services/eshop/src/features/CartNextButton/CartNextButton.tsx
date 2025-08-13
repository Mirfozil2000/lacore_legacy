"use client";

import { useCallback, useMemo } from "react";

import { Button, ButtonProps } from "@lacore/components";
import { useUnit } from "effector-react";

import {
  $cartItemCodes,
  $cartStep,
  $orderData,
  CartSteps,
} from "@/entities/cart";

import { createNotification } from "../Notification/stores/NotificationStore";

const buttonTitles = {
  [CartSteps.CART_STEP]: "Перейти к оформлению",
  [CartSteps.DELIVERY_STEP]: "Продолжить",
  [CartSteps.CONFIRM_STEP]: "Перейти к оплате",
  [CartSteps.PAYMENT_STEP]: "Вернуться в корзину",
};

interface CartNextButtonProps extends ButtonProps {
  nextStep: () => void;
  activeStep: CartSteps;
  goToStep: (stepId: CartSteps) => void;
}

export const CartNextButton = ({
  nextStep,
  activeStep,
  goToStep,
}: CartNextButtonProps) => {
  const [orderData, cartItemCodes, cartStep] = useUnit([
    $orderData,
    $cartItemCodes,
    $cartStep,
  ]);

  const buttonTitle = useMemo(() => buttonTitles[activeStep], [activeStep]);

  const disabled = useMemo(() => {
    if (activeStep === CartSteps.DELIVERY_STEP) {
      return (
        // !orderData.deliveryTypeSlug ||
        // !(orderData.deliveryTypeSlug === "sdek" && !orderData.sdekTariff) ||
        !orderData.deliveryAdress ||
        !orderData.deliveryPrice ||
        !orderData.recepientName ||
        !orderData.recepientMiddlename ||
        !orderData.recepientSurname ||
        !orderData.recepientPhonenumber
      );
    } else {
      return Boolean(cartItemCodes?.length === 0);
    }
  }, [activeStep, cartItemCodes, orderData]);

  const onClick = useCallback(() => {
    if (disabled && activeStep !== CartSteps.PAYMENT_STEP) {
      if (activeStep === CartSteps.CART_STEP) {
        if (cartStep?.code) {
          createNotification({
            message:
              "Чтобы оформит заказ, добавьте в корзину помимо шага другие товары",
            type: "error",
            skipIfExist: true,
          });
        } else {
          createNotification({
            message: "Корзина пуста",
            type: "error",
            skipIfExist: true,
          });
        }
      } else {
        createNotification({
          message: "Выберите адрес доставки и заполните данные о получателе",
          type: "error",
          skipIfExist: true,
        });
      }
    } else {
      if (activeStep !== CartSteps.PAYMENT_STEP) {
        nextStep();
      } else {
        goToStep(CartSteps.CART_STEP);
      }
    }
  }, [disabled, activeStep, cartStep, nextStep, goToStep]);

  return (
    <Button
      onClick={onClick}
      className="w-[200px] ml-auto text-[14px] font-medium"
    >
      {buttonTitle}
    </Button>
  );
};
