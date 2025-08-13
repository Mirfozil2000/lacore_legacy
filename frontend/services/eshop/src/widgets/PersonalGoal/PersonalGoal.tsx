"use client";

import { FC, useEffect, useMemo } from "react";

import {
  InfoIcon,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@lacore/components";
import { useUnit } from "effector-react";

import { $cartPoints, $cartStep } from "@/entities/cart";
import { $stepProgress } from "@/entities/step";
import { AddStepToCart } from "@/features";
import { cn } from "@/shared/utils";

import AuthProffitOffer from "./img/AuthProffitOffer.png";
import PersonalTargetImg from "./img/PersonalTargetImg.png";
import { ProgressBar } from "../../shared/components/ProgressBar";
import { $userActivity, loadUserActivity } from "../WalletOperations/store";

type PersonalGoalProps = {
  image: "main-page" | "cart-page";
};

export const PersonalGoal: FC<PersonalGoalProps> = ({ image }) => {
  const [cartPoints, cartStep, userActivity, stepProgress] = useUnit([
    $cartPoints,
    $cartStep,
    $userActivity,
    $stepProgress,
  ]);

  const points = useMemo(
    () => (userActivity || 0) + (cartPoints || 0),
    [userActivity, cartPoints]
  );

  const personalGoal = useMemo(
    () =>
      stepProgress?.hasLeaves ? 100 : stepProgress?.currentStep?.bonusPrice,
    [stepProgress]
  );

  const percent = useMemo(
    () => (personalGoal ? (100 / personalGoal) * points : 0),
    [points, personalGoal]
  );

  const leavesPercent = useMemo(
    () =>
      stepProgress?.leavesGoal
        ? (100 / stepProgress?.leavesGoal) *
          (stepProgress?.leavesPointsSumThisMonth || 0)
        : 0,
    [stepProgress?.leavesPointsSumThisMonth, stepProgress?.leavesGoal]
  );

  const isDisabled = useMemo(
    () =>
      stepProgress?.hasLeaves
        ? Boolean(cartStep?.code || percent < 100 || leavesPercent < 100)
        : Boolean(cartStep?.code || percent < 100) ||
          Boolean(stepProgress?.isStepBought),
    [cartStep, percent, leavesPercent, stepProgress]
  );

  useEffect(() => {
    loadUserActivity();
  }, []);

  if (!stepProgress?.isInProgram || !stepProgress?.currentStep?.bonusPrice)
    return;

  return (
    <>
      <div className="w-full m-auto">
        {image === "cart-page" && (
          <h2 className="text-[30px] font-semibold max-sTablet:text-[24px] max-bPhone:text-[20px] max-sPhone:text-[18px] mb-[12px] sLaptop:mb-[24px] mt-[24px] ">
            Персональные цели
          </h2>
        )}
        <div
          className="w-full flex flex-col justify-center  rounded-[28px]"
          style={{
            backgroundSize: "cover",
            backgroundPosition: "100% 100%",
            backgroundImage: `url(${
              image === "main-page"
                ? AuthProffitOffer.src
                : PersonalTargetImg.src
            })`,
          }}
        >
          <div
            className="rounded-[28px] w-full h-full"
            style={{ background: "rgba(255, 255, 255, 0.579)" }}
          >
            <div
              className={cn(
                "flex flex-col p-[24px] sPhone:py-[52px] gap-[24px] ",
                image === "main-page" ? " max-w-[412px]" : "w-full"
              )}
            >
              <div>
                <h2 className="text-2xl font-semibold leading-8 mb-[12px] max-sTablet:text-base">
                  Шаг за шагом: совершайте покупки и отслеживайте свои
                  достижения
                </h2>
                <p className="text-base font-normal leading-6">
                  Совершайте покупки и получайте баллы за каждый товар. Чем
                  больше покупок, тем больше баллов вы накопите. Как только вы
                  наберёте определённое количество баллов за месяц, у вас
                  откроется доступ к эксклюзивным наборам продуктов по выгодной
                  цене.
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-semibold leading-8 mb-[12px] max-sTablet:text-base">
                  Шаг {stepProgress?.currentStep?.step}
                </h2>
                <div className="">
                  <div className=" flex justify-between">
                    <div className="flex gap-[4px] items-center">
                      <p className="text-base font-medium leading-6 text-[#604C43]">
                        Бонусные баллы
                      </p>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <InfoIcon />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>описание системы бонусной программы</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <div className="text-base font-medium leading-6 text-[#604C43]">
                      {points}/{personalGoal} ББ
                    </div>
                  </div>
                  <div>
                    <ProgressBar percent={percent} />
                  </div>
                  {stepProgress?.hasLeaves && (
                    <>
                      <div className=" flex justify-between mt-4">
                        <div className="flex gap-[4px] items-center">
                          <p className="text-base font-medium leading-6 text-[#604C43]">
                            Бонусные баллы ваших сотрудников
                          </p>
                          {/* <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger>
                                <InfoIcon />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>описание системы бонусной программы</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider> */}
                        </div>
                        <div className="text-base font-medium leading-6 text-[#604C43]">
                          {stepProgress?.leavesPointsSumThisMonth}/
                          {stepProgress?.leavesGoal} ББ
                        </div>
                      </div>
                      <div>
                        <ProgressBar percent={leavesPercent} />
                      </div>
                    </>
                  )}
                </div>
              </div>
              <div className="flex gap-[12px] max-bPhone:flex-col">
                <AddStepToCart disabled={isDisabled} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
