import { FC } from "react";

import Image from "next/image";

import { CurrencyTranslation } from "@/entities/currency";
import { CartStep } from "@/entities/step";
import { AccordionListForStep } from "@/shared/components";
import { sumMask } from "@/shared/helpers/sumMask";
import { cn } from "@/shared/utils";

import styles from "./StepConfirmStep.module.css";

type CartStepProp = {
  step: CartStep;
};

export const StepConfirmStep: FC<CartStepProp> = ({ step }) => {
  const wordStep = `Набор продуктов за выполнение «Шаг ${step.step}»`;
  return (
    <div className=" border-2  border-primary rounded-[28px] p-[16px] flex-col  items-center relative max-sPhone:flex-col ">
      <div className=" flex gap-[12px]">
        <div className=" flex gap-[12px] h-max">
          <div className="relative flex flex-col items-center sPhone:gap-[16px] gap-[6px] min-w-[144px] max-sPhone:min-w-[128px]">
            <div className=" sPhone:w-[144px] sPhone:h-[144px] w-[128px] max-sPhone:h-[128px] bg-[#FFFAF8] rounded-[28px] flex justify-center items-center">
              <Image
                width={120}
                height={120}
                src={`/steps/step${step.step}.png`}
                alt={step.code}
                quality={100}
                className="w-auto h-[144px]"
              />
            </div>

            <div className="text-suble font-semibold text-left text-base leading-5 ">
              арт. {step.code}
            </div>
          </div>
        </div>

        <div className="flex flex-col max-sPhone:gap-[12px] max-sPhone:justify-between">
          <h2
            className={cn(
              "font-semibold  text-[20px] max-sTablet:text-[18px] max-sPhone:text-[16px] sPhone:pr-6 min-h-[56px] ",
              styles.textElipsisTwoLines
            )}
          >
            {wordStep}
          </h2>
          <div className="flex flex-col max-cartAmountCol:mt-3 cartAmountCol:mt-4 cartAmountCol:mb-[40px]">
            <div className="font-semibold text-[18px] max-sPhone:text-[16px] gap-[12px] max-cartAmountCol:gap-0 flex max-cartAmountCol:flex-col cartAmountCol:items-center">
              <div className="text-[18px] max-sPhone:text-[16px] max-sPhone:font-normal">
                {sumMask(step.price.distributorPrice)}{" "}
                {CurrencyTranslation[step.price.currencySlug]}
              </div>
            </div>
          </div>
          <div className="mbPhone:flex hidden ">
            <AccordionListForStep stepitems={step.items} />
          </div>
        </div>
      </div>
      <div className="hidden max-mbPhone:flex w-full justify-center mt-[10px]  ">
        <AccordionListForStep stepitems={step.items} />
      </div>
    </div>
  );
};
