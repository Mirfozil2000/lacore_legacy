"use client";
import { FC, useCallback, useMemo, useState } from "react";

import { Button, Step, Stepper, useLinearStepper } from "@lacore/components";
import { useUnit } from "effector-react";

import { addStepToCart } from "@/entities/cart";
import { $stepProgress } from "@/entities/step";
import { cn } from "@/shared/utils";

import styles from "./chooseItemsToStep.module.css";
import { ApproveItems } from "./components/ApproveItems";
import { ChooseItemsToStep } from "./components/ChoseItemsToStep";
import { $chosenStepItemsByGroupId } from "./strore";
import { StepsSteps } from "./types";

const order = [StepsSteps.CHOOSE_ITEMS, StepsSteps.APPROVE_ITEMS];

export const AddStepToCart: FC<{ disabled: boolean }> = ({ disabled }) => {
  const [stepProgress, chosenStepItemsByGroupId] = useUnit([
    $stepProgress,
    $chosenStepItemsByGroupId,
  ]);

  const control = useLinearStepper({ initialStepId: order[0], order });

  const titles = useMemo(
    () => ({
      [StepsSteps.CHOOSE_ITEMS]: `Выберите товары для ${stepProgress?.currentStep?.step} шага`,
      [StepsSteps.APPROVE_ITEMS]: "Подтвердите выбранные товары",
    }),
    [stepProgress?.currentStep?.step]
  );

  const [visible, setVisible] = useState<boolean>(false);

  const handleOpenOrClose = useCallback(
    () => setVisible((prev) => !prev),
    [setVisible]
  );

  const canApprove = useMemo(
    () =>
      stepProgress?.currentStep?.items.length !==
      Object.values(chosenStepItemsByGroupId).length,
    [chosenStepItemsByGroupId, stepProgress?.currentStep]
  );

  const submit = useCallback(() => {
    if (stepProgress?.currentStepId) {
      addStepToCart(stepProgress?.currentStepId);
      setVisible(false);
    }
  }, [stepProgress?.currentStepId]);

  return (
    <div className="relative">
      <Button disabled={disabled} onClick={handleOpenOrClose} className="w-max">
        {stepProgress?.isStepBought ? (
          <span className="text-[14px]">Шаг в этом меясце куплен</span>
        ) : (
          <span className="text-[14px]">Выбрать товары</span>
        )}
      </Button>
      {visible && (
        <div className="w-full fixed h-full bg-[#372d28b3] z-[9] opacity-1 top-0 left-0">
          <div
            className="w-full fixed h-full z-[9] opacity-0 top-0 left-0"
            onClick={handleOpenOrClose}
          />
          <div className=" p-[20px] max-h-[70vh] max-w-[1000px] w-[90vw] bTablet:w-[50vw] flex flex-col justify-center rounded-[14px]  gap-4 absolute bg-white z-[15] translate-x-[-50%] translate-y-[-50%] left-[50%]  top-[50%]">
            <p className="text-2xl font-semibold leading-8 mb-[6px] max-bTablet:text-base">
              {titles[control.activeStep]}
            </p>
            <Stepper control={control}>
              <Step id={StepsSteps.CHOOSE_ITEMS}>
                <div className={cn("overflow-y-auto", styles.scroll)}>
                  <ChooseItemsToStep
                    itemGroups={stepProgress?.currentStep?.items}
                  />
                </div>
                <div className="flex justify-end mt-[6px]">
                  <Button disabled={Boolean(canApprove)} onClick={control.next}>
                    Далее
                  </Button>
                </div>
              </Step>
              <Step id={StepsSteps.APPROVE_ITEMS}>
                <div className={cn("overflow-y-auto", styles.scroll)}>
                  <ApproveItems
                    chosenStepItemsByGroupId={chosenStepItemsByGroupId}
                  />
                </div>
                <div className="flex justify-between mt-[6px]">
                  <Button onClick={control.prev}>Назад</Button>
                  <Button onClick={submit}>Добавить в корзину</Button>
                </div>
              </Step>
            </Stepper>
          </div>
        </div>
      )}
    </div>
  );
};
