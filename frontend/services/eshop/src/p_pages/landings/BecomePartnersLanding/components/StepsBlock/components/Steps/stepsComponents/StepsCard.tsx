"use client";

import { FC, useMemo } from "react";

import Image from "next/image";

import { CurrencyTranslation } from "@/entities/currency";
import { Step } from "@/entities/step";
import { IsWindowBiggerThan } from "@/shared/helpers/IsWindowBiggerThan";
import { cn } from "@/shared/utils";

import { ArrowIcon } from "../../ArrowIcon";
import { BigArrowIcon } from "../../BigArrowIcon";
import { CircleIcon } from "../../CircleIcon";
import { SmallArrowIcon } from "../../SmallArrowIcon";

export const StepsCard: FC<{ step: Step }> = ({ step }) => {
  const arrowPosition = useMemo(() => {
    switch (step.step) {
      case 1:
        return "absolute right-[-14vw] sLaptop:right-[-218px] top-[222px] sLaptop:top-[172px] scale-y-[-1]";
      case 2:
        return "absolute right-[-14vw] sLaptop:right-[-218px] top-0 sLaptop:top-[70px]";
      case 3:
        return "absolute right-[-108px] bTablet:right-[-150px] sLaptop:right-[-100px] bottom-[-140px] sLaptop:top-[168px] max-sLaptop:hidden sLaptop:block";
      case 4:
        return "absolute left-[-14vw] sLaptop:left-[-218px] top-[222px] sLaptop:top-[172px] rotate-180 ";
      case 5:
        return "absolute left-[-14vw] sLaptop:left-[-218px] top-0 sLaptop:top-[70px] scale-x-[-1]";
      case 6:
        return "absolute left-[-108px] bTablet:left-[-150px] sLaptop:left-[-100px] bottom-[-140px] sLaptop:top-[168px]  max-sLaptop:scale-y-[-1] sLaptop:scale-x-[-1] max-sLaptop:rotate-90";
      case 7:
        return "absolute right-[-14vw] sLaptop:right-[-218px] top-[222px] sLaptop:top-[172px] scale-y-[-1]";
      case 8:
        return "absolute right-[-14vw] sLaptop:right-[-218px] top-0 sLaptop:top-[70px]";
      case 9:
        return "hidden";
      default:
        break;
    }
  }, [step.step]);
  const [isItDesktopp] = IsWindowBiggerThan(1280);

  const horizontalArrow = useMemo(
    () => (isItDesktopp ? <ArrowIcon /> : <SmallArrowIcon />),
    [isItDesktopp]
  );

  const verticalArrow = useMemo(
    () => (isItDesktopp ? <BigArrowIcon /> : <ArrowIcon />),
    [isItDesktopp]
  );

  const action = useMemo(
    () =>
      `Купи набор за ${step.price.distributorPrice} ${
        CurrencyTranslation[step.price.currencySlug]
      } вместо ${step.price.retailPrice} ${
        CurrencyTranslation[step.price.currencySlug]
      } (за ${step.bonusPrice}ББ)`,
    [step]
  );

  const result = useMemo(
    () =>
      `Экономия ${step.price.retailPrice - step.price.distributorPrice} ${
        CurrencyTranslation[step.price.currencySlug]
      }`,
    [step]
  );

  return (
    <div className="flex flex-col items-center">
      <div className="pt-10 relative">
        <div className={cn(arrowPosition)}>
          {step.step === 3 || step.step === 6 ? verticalArrow : horizontalArrow}
        </div>
        <Image
          className="absolute top-[11%] translate-x-[-50%] left-[50%]"
          src={`/steps/step${step.step}.png`}
          alt={step.code}
          width={136}
          height={200}
          quality={100}
        />
        <CircleIcon />
      </div>
      <h2 className="text-2xl sLaptop:text-3xl font-semibold mt-3 text-[#372D28] text-center">
        Шаг {step.step}
      </h2>
      <h2 className="text-lg sLaptop:text-xl font-semibold mt-1 text-[#604C43] text-center">
        {action}
      </h2>
      <h2 className="text-xl sLaptop:text-2xl font-semibold mt-1 text-[#372D28] text-center">
        {result}
      </h2>
    </div>
  );
};
