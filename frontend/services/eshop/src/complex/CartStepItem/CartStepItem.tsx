import { FC, FormEvent, useCallback } from "react";

import { Button, Checkbox, CrossIcon, TrashIcon } from "@lacore/components";
import Image from "next/image";

import { deleteSelectedFromCart } from "@/entities/cart";
import { CurrencyTranslation } from "@/entities/currency";
import { CartStep } from "@/entities/step";
import { AccordionListForStep } from "@/shared/components";
import { sumMask } from "@/shared/helpers/sumMask";
import { cn } from "@/shared/utils";

import styles from "./CartStepItem.module.css";

type CartStepItemProp = {
  step: CartStep;
  isChosen: boolean;
  choose: () => void;
};

export const CartStepItem: FC<CartStepItemProp> = ({
  step,
  isChosen,
  choose,
}) => {
  const wordStep = `Набор продуктов за выполнение «Шаг ${step.step}»`;
  const onDeleteStep = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      e.stopPropagation();
      deleteSelectedFromCart({ stepCode: step.code, itemCodeArray: [] });
    },
    [step]
  );

  return (
    <div className=" border-2  border-primary rounded-[28px] p-[16px] flex items-center relative max-sPhone:flex-col">
      <div className=" flex gap-[12px]">
        <div className=" flex gap-[12px] h-max">
          <Checkbox
            checked={isChosen}
            onClick={choose}
            className=" text-center hidden cartAmountCol:block self-center"
          />
          <div className="relative flex flex-col items-center sPhone:gap-[16px] gap-[6px] min-w-[144px] max-sPhone:min-w-[128px]">
            <Checkbox
              checked={isChosen}
              onClick={choose}
              size="small"
              className="hidden max-cartAmountCol:block absolute top-3 left-3"
            />
            <div className=" sPhone:w-[144px] sPhone:h-[144px] w-[128px] max-sPhone:h-[128px] bg-[#FFFAF8] rounded-[28px] flex justify-center items-center ">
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
              <p className="text-[#736B68] text-base font-semibold leading-5 tracking-normal text-left line-through max-sPhone:text-[12px]">
                {sumMask(step.price.retailPrice)}{" "}
                {CurrencyTranslation[step.price.currencySlug]}
              </p>
            </div>
          </div>
          <div className="sPhone:flex hidden ">
            <AccordionListForStep stepitems={step.items} />
          </div>
        </div>
      </div>
      <Button
        variant="onlyText"
        size={"icon"}
        className="absolute top-2 right-2 hidden sPhone:flex justify-center items-center"
        onClick={onDeleteStep}
      >
        <CrossIcon />
      </Button>

      <div className="hidden max-sPhone:flex w-full justify-between mt-[10px]  ">
        <AccordionListForStep stepitems={step.items} />
        <Button
          variant="onlyText"
          size="icon"
          className="min-h-[40px] min-w-[40px]  hidden max-bPhone:flex"
          onClick={onDeleteStep}
        >
          <TrashIcon />
        </Button>
      </div>
    </div>
  );
};
