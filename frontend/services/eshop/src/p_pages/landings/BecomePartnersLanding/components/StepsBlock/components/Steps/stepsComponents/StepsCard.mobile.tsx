import { FC, useMemo } from "react";

import Image from "next/image";

import { CurrencyTranslation } from "@/entities/currency";
import { Step } from "@/entities/step";
import { cn } from "@/shared/utils";

import styles from "./StepsCard.mobile.module.css";
import { CircleIcon } from "../../CircleIcon";
import { SmallArrowIcon } from "../../SmallArrowIcon";

export const StepsCardMobile: FC<{ step: Step; className?: string }> = ({
  step,
  className,
}) => {
  const arrowPosition = useMemo(() => {
    switch (step.step) {
      case 1:
        return styles.firstArrow;
      case 2:
        return styles.secondArrow;
      case 3:
        return styles.thirdArrow;
      default:
        break;
    }
  }, [step.step]);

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
    <div className={cn("w-max flex flex-col items-center relative", className)}>
      <div className="pt-10">
        <Image
          className="absolute top-0 translate-x-[-50%] left-[50%]"
          quality={100}
          src={`/steps/step${step.step}.png`}
          alt={step.code}
          width={136}
          height={200}
        />
        <CircleIcon />
      </div>
      <h2 className="text-xl font-semibold mt-3 text-[#372D28] text-center">
        Шаг {step.step}
      </h2>
      <h2 className="text-base mt-1 text-[#604C43] text-center">{action}</h2>
      <h2 className="text-base font-medium mt-1 text-[#372D28] text-center">
        {result}
      </h2>
      <div className={cn(arrowPosition)}>
        <SmallArrowIcon />
      </div>
    </div>
  );
};
