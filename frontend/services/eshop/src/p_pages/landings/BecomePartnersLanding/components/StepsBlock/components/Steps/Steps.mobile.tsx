"use client";
import { FC } from "react";

import { Button } from "@lacore/components";
import { useUnit } from "effector-react";

import { $steps, $stepsIsLoading } from "@/entities/step/store";
import { Skeleton } from "@/shared/components";

import { StepsCardMobile } from "./stepsComponents";

const skeletonArrayMob = [1, 2, 3];

export const StepsMobile: FC = () => {
  const steps = useUnit($steps);
  const isLoading = useUnit($stepsIsLoading);
  const mobileSteps = steps[0];
  return (
    <>
      <div className="overflow-hidden max-sTablet:block sTablet:hidden">
        <div className="mt-9 flex max-bbbPhone:flex-col bbbPhone:flex-wrap bbbPhone:justify-between bbbPhone:even:[&>div]:mt-[108px] max-bbbPhone:even:[&>div]:self-end">
          {isLoading ? (
            <div className="flex flex-col gap-10 items-center">
              {skeletonArrayMob.map((elem, index) => (
                <Skeleton width="80%" height="250px" key={index} />
              ))}
            </div>
          ) : (
            mobileSteps?.map((el, id) => (
              <StepsCardMobile
                className={"max-bbbPhone:w-full w-1/2"}
                step={el}
                key={id}
              />
            ))
          )}
        </div>

        <div className="flex flex-col items-center mt-[52px]">
          <h2 className="text-3xl font-semibold tracking-[-0.0075em] text-[#372D28]">
            Это еще не все!
          </h2>
          <p
            className="text-sm text-[#372D28] text-center mt-3"
            style={{ lineHeight: "24px !important" }}
          >
            У нас есть ещё 6 шагов, которые также предоставляют возможность
            приобрести товары по выгодной цене. Присоединяйся, участвуй в ШАГах
            на пути к успеху! Получай в подарок лучшие наборы наших продуктов,
            пройдя успешно каждый этап программы
          </p>
          <Button className="mt-3">Присоедниться</Button>
        </div>
      </div>
    </>
  );
};
