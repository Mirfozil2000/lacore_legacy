"use client";

import { FC } from "react";

import { Button } from "@lacore/components";
import { useUnit } from "effector-react";

import { $steps, $stepsIsLoading } from "@/entities/step/store";
import { Skeleton } from "@/shared/components";

import { StepsRow } from "./stepsComponents";

export const StepsTablet: FC = () => {
  const steps = useUnit($steps);
  const isLoading = useUnit($stepsIsLoading);
  const tabletSteps = steps[0];

  return (
    <>
      <div className="overflow-hidden transition-all relative sTablet:max-sLaptop:grid hidden">
        <div className="mt-[52px]">
          {isLoading ? (
            <div className="flex gap-10">
              {[1, 2, 3].map((elem, index) => (
                <Skeleton width="30%" height="350px" key={index} />
              ))}
            </div>
          ) : (
            <StepsRow row={tabletSteps} id={0} />
          )}
        </div>

        <div className="flex flex-col items-center mt-[100px]">
          <h2 className="text-lg sPhone:text-xl font-semibold tracking-[-0.0075em] text-[#372D28]">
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
