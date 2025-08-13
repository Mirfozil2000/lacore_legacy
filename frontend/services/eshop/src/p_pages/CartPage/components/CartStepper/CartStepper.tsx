import { FC } from "react";

import { Stepper, Step, LinearStepperControll } from "@lacore/components";

import { CartSteps } from "@/entities/cart";

import { CartStep } from "../CartStep";
import { ConfirmationStep } from "../ConfirmationStep";
import { DeliveryStep } from "../DeliveryStep";
import { PaymentStep } from "../PaymentStep/";

export const CartStepper: FC<{
  controls: LinearStepperControll<CartSteps>;
}> = ({ controls }) => (
  <Stepper control={controls}>
    <Step id={CartSteps.CART_STEP}>
      <CartStep />
    </Step>
    <Step id={CartSteps.DELIVERY_STEP}>
      <DeliveryStep />
    </Step>
    <Step id={CartSteps.CONFIRM_STEP}>
      <ConfirmationStep />
    </Step>
    <Step id={CartSteps.PAYMENT_STEP}>
      <PaymentStep />
    </Step>
  </Stepper>
);
