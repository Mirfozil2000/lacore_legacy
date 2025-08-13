import { FC } from "react";

import { Input } from "@lacore/components";

import { cn } from "@/shared/utils";

import styles from "./cardForm.module.css";

interface CardFormDesktopProps {}

export const CardFormDesktop: FC<CardFormDesktopProps> = () => (
  <div
    className={cn(
      "max-bPhone:hidden sTablet:mt-[72px] sLaptop:mt-[82px] mt-[58px] sTablet:mb-[104px] sLaptop:mb-[118px] mb-[94px] relative min-h-[262px]"
    )}
  >
    <div className="absolute w-full sLaptop:w-[536px] max-w-[536px] h-[262px] left-[50%] translate-x-[-50%]">
      <div className="relative h-full">
        <div
          className={cn(
            "absolute border-[#FFAA89] border-2 bg-secondary rounded-[28px] px-[26px] pt-[72px] z-[2]",
            "w-bankCard h-[240px]",
            "top-0 left-0"
          )}
        >
          <p className="mb-[6px] font-medium text-sm">Введите номер карты</p>
          <Input
            wrapperClassName="bg-white"
            placeholder="Номер карты"
            className={styles.numberInput}
            type="number"
          />
          <p className="mt-3 mb-[6px] font-medium text-sm">Действует до</p>
          <div className="flex items-center">
            <Input
              wrapperClassName="bg-white w-[68px]"
              className={cn("min-w-[68px]", styles.numberInput)}
              type="number"
              placeholder="ММ"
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
        <div
          className={cn(
            "absolute border-[#FFAA89] border-2 bg-secondary rounded-[28px] px-[26px] pt-[70px] z-1",
            "w-bankCard h-[240px]",
            "bottom-0 right-0",
            "flex flex-col items-end"
          )}
        >
          <p className="font-medium text-sm">CVV/CVC</p>
          <Input
            wrapperClassName="bg-white"
            className="min-w-[60px] w-[60px]"
            placeholder="000"
          />
        </div>
      </div>
    </div>
  </div>
);
