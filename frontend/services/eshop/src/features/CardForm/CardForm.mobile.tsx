import { FC } from "react";

import { Input } from "@lacore/components";

import { cn } from "@/shared/utils";

import styles from "./cardForm.module.css";

interface CardFormMobileProps {}

export const CardFormMobile: FC<CardFormMobileProps> = () => (
  <div className="bPhone:hidden max-bPhone:block mt-3">
    <p className="mb-[6px] mx-4 font-medium text-sm">Введите номер карты</p>
    <Input
      wrapperClassName="bg-white"
      placeholder="Номер карты"
      className={styles.numberInput}
      type="number"
    />
    <div className="flex gap-9 mt-3">
      <div>
        <p className="mx-4 mb-[6px] font-medium text-sm">Действует до</p>
        <div className="flex items-center">
          <Input
            wrapperClassName="bg-white w-[68px]"
            className={cn("min-w-[68px]", styles.numberInput)}
            placeholder="ММ"
            type="number"
          />
          <p className="font-semibold text-3xl mx-1">/</p>
          <Input
            wrapperClassName="bg-white w-[68px]"
            placeholder="ГГ"
            className={styles.numberInput}
            type="number"
          />
        </div>
      </div>
      <div>
        <p className="font-medium text-sm mb-[6px]">CVV/CVC</p>
        <Input
          wrapperClassName="bg-white"
          className={cn("min-w-[60px] w-[60px]", styles.numberInput)}
          placeholder="000"
          type="number"
        />
      </div>
    </div>
  </div>
);
