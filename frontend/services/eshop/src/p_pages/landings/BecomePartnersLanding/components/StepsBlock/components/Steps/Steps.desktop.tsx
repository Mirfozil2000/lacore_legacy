"use client";

import { FC, useCallback, useEffect, useMemo, useRef, useState } from "react";

import { Button, ChevronRight } from "@lacore/components";
import { useUnit } from "effector-react";

import { $steps, $stepsIsLoading, loadSteps } from "@/entities/step/store";
import { Skeleton } from "@/shared/components";
import { cn } from "@/shared/utils";

import { StepsRow } from "./stepsComponents";

const skeletonArray = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export const StepsDesktop: FC = () => {
  const steps = useUnit($steps);
  const isLoading = useUnit($stepsIsLoading);

  const [isOpened, setIsOpened] = useState(false);

  const changeIsOpened = useCallback(() => setIsOpened((prev) => !prev), []);

  const [containerHeight, setContainerHeight] = useState(0);
  const containers = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleResize() {
      setContainerHeight(containers.current?.clientHeight || 0);
    }
    loadSteps();

    window?.addEventListener("resize", handleResize);
    handleResize();

    return () => window?.removeEventListener("resize", handleResize);
  }, []);

  const loaded = useMemo(
    () => !isLoading && steps.length !== 0,
    [isLoading, steps]
  );

  return (
    <>
      <div
        className="overflow-hidden transition-all relative hidden sLaptop:block"
        style={{
          height: isOpened ? containerHeight + 52 + "px" : "600px",
        }}
      >
        <div
          className={cn(
            "bg-gradient-to-t from-white to-transparent min-h-[610px] w-full absolute z-[2] top-0 transition-opacity",
            isOpened ? "opacity-0" : "opacity-1"
          )}
        />
        <div ref={containers}>
          {!loaded ? (
            <div className="flex gap-12 px-[50px] mt-[52px] flex-wrap	">
              {skeletonArray.map((elem, index) => (
                <Skeleton width="30%" height="355px" key={index} />
              ))}
            </div>
          ) : (
            <div className="px-[50px] mt-[52px] grid-row-3 gap-y-6 grid">
              {steps.map((el, id) => (
                <StepsRow row={el} id={id} key={id} isLoading={isLoading} />
              ))}
            </div>
          )}

          <div className="flex flex-col items-center mt-6">
            <p className="text-[#372D28] leading-[28px] max-w-[600px] text-center">
              Присоединяйся, участвуй в ШАГах на пути к успеху! Получай в
              подарок лучшие наборы наших продуктов, пройдя успешно каждый этап
              программы
            </p>
            <Button className="mt-6">Присоедниться</Button>
          </div>
          {!isOpened && (
            <button
              className="absolute z-[3] bottom-3 translate-x-[-50%] left-[50%] flex py-2 px-4 bg-transparent border-none items-center"
              onClick={changeIsOpened}
            >
              <p>Подробнее</p>
              <span className="rotate-90 ml-2">
                <ChevronRight />
              </span>
            </button>
          )}
        </div>
      </div>
      {!isOpened && (
        <div className="justify-center mt-6 hidden sLaptop:flex">
          <p className="text-[#372D28] leading-[28px] max-w-[600px] text-center">
            Присоединяйся, участвуй в ШАГах на пути к успеху! Получай в подарок
            лучшие наборы наших продуктов, пройдя успешно каждый этап программы
          </p>
        </div>
      )}
    </>
  );
};
