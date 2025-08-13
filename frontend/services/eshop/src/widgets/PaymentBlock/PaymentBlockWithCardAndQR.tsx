"use client";

import { FC, useMemo, useState } from "react";

import { RadioGroup } from "@lacore/components";

import { CardForm, SbpForm } from "@/features";

import { PaymentOption } from "./components";
import {
  PaymentMethods,
  paymentMethods,
} from "./components/PaymentOption/const";

export const PaymentBlockWithCardAndQR: FC = () => {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const isCardChosen = useMemo(
    () => paymentMethod === PaymentMethods.CARD,
    [paymentMethod]
  );
  const isSnpChosen = useMemo(
    () => paymentMethod === PaymentMethods.SBP,
    [paymentMethod]
  );
  return (
    <div className="w-auto rounded-[28px] flex justify-center flex-col">
      <h2 className="text-[30px] font-semibold max-sTablet:text-[24px] max-bPhone:text-[20px] max-sPhone:text-[18px]">
        Способ оплаты
      </h2>
      <RadioGroup onValueChange={setPaymentMethod} defaultValue={paymentMethod}>
        {paymentMethods.map((option, id) => (
          <PaymentOption
            key={id}
            option={option}
            paymentMethod={paymentMethod}
          />
        ))}
      </RadioGroup>

      {isCardChosen && <CardForm />}
      {isSnpChosen && <SbpForm />}
    </div>
  );
};
