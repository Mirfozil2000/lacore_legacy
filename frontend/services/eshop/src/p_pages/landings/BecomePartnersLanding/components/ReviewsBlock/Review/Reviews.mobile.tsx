"use client";

import { FC, useEffect, useMemo, useRef, useState } from "react";

import {
  Button,
  ChevronLeft,
  ChevronRight,
  useCircleStepper,
} from "@lacore/components";
import Image from "next/image";

import { order } from "../const";

export const ReviewMobile: FC<{
  reviews: Array<{ title: string; image: string }>;
}> = ({ reviews }) => {
  const { next, prev, activeStep } = useCircleStepper({
    order,
    initialStepId: order[0],
  });
  const padding = 24;
  const [containerWidth, setContainerWidth] = useState(0);

  const slider = useRef<HTMLDivElement>(null);

  const activeStepId = useMemo(
    () => order.findIndex((id) => id === activeStep),
    [activeStep]
  );

  const marginLeft = useMemo(
    () => ({ marginLeft: -(activeStepId * (containerWidth + padding)) + "px" }),
    [activeStepId, containerWidth]
  );

  useEffect(() => {
    function handleResize() {
      setContainerWidth(slider.current?.clientWidth || 0);
    }

    window?.addEventListener("resize", handleResize);
    handleResize();

    return () => window?.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="bg-[#FFFAF8] overflow-hidden mt-9 rounded-[28px] px-3 py-6 max-sTablet:block hidden">
      <div
        className="ease-out w-full min-h-[200px] duration-500 flex"
        ref={slider}
        style={marginLeft}
      >
        {containerWidth > 0 &&
          reviews.map(({ title, image }) => (
            <div
              style={{
                width: containerWidth + "px",
                minWidth: containerWidth + "px",
              }}
              className={`mr-6 last:mr-0`}
              key={title}
            >
              <div className="flex gap-3">
                <Image
                  quality={100}
                  src={image}
                  alt={image}
                  width={84}
                  height={84}
                  style={{
                    minWidth: "84px",
                    minHeight: "84px",
                    maxWidth: "84px",
                    maxHeight: "84px",
                  }}
                />
                <div className="flex flex-col justify-between">
                  <p className="text-base sPhone:text-lg sLaptop:text-xl font-semibold">
                    {title}
                  </p>
                  <p className="text-sm font-medium text-[#736B68]">
                    Имя, должность
                  </p>
                </div>
              </div>
              <p className="text-sm bPhone:text-base mt-3 min-h-[96px]">
                Присоединившись к этой компании, я нашёл идеальное место для
                профессионального роста. Здесь я ощущаю поддержку и вдохновение
                каждый день.
              </p>
            </div>
          ))}
      </div>

      <div className="flex justify-between mt-3">
        <div>
          <Button
            onClick={prev}
            className="mr-3"
            size={"icon"}
            variant={"outline"}
          >
            <ChevronLeft />
          </Button>
          <Button onClick={next} size={"icon"} variant={"outline"}>
            <ChevronRight />
          </Button>
        </div>
        <p className="text-sm text-[#736B68]">
          {activeStepId + 1}/{reviews.length}
        </p>
      </div>
    </div>
  );
};
