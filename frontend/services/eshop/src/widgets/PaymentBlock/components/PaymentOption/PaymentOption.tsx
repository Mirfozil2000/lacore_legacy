"use client";

import { FC, useMemo } from "react";

import { Label, RadioGroupItem } from "@lacore/components";

import { cn } from "@/shared/utils";

import { PaymentOption as PaymentOptionType } from "./const";

interface PaymentOptionProps {
  option: PaymentOptionType;
  paymentMethod: string;
}

export const PaymentOption: FC<PaymentOptionProps> = ({
  option,
  paymentMethod,
}) => {
  const chosen = useMemo(
    () => paymentMethod === option.value,
    [option.value, paymentMethod]
  );

  return (
    <Label
      className={cn(
        "flex items-center justify-between py-6 px-3 sPhone:px-4 border-2 border-primary rounded-[28px] my-3",
        chosen && "bg-primary border-[#FFAA89]",
        option.className
      )}
      htmlFor={option.value}
    >
      <RadioGroupItem id={option.value} value={option.value} checked={chosen} />
      <p className="w-full pl-4 pr-2 font-medium tracking-tighter sPhone:text-xl sPhone:font-semibold">
        {option.title}
      </p>
      {option.svg}
    </Label>
  );
};
