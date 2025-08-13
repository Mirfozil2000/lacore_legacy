"use client";
import { FC } from "react";

export const PostRF: FC = () => (
  <>
    <div className="flex flex-col gap-[12px]">
      <h2 className="text-[30px] font-semibold max-bPhone:text-[20px] max-sTablet:text-[24px]">
        Выберите пункт выдачи
      </h2>
      <div className="w-full h-[280px] bPhone:h-[400px] border-2 border-primary rounded-[28px]">
        POST RF
      </div>
      <div className="w-full bg-primary gap-[8px] flex flex-col border-2 border-tertiary h-[148px] bPhone:h-[132px] justify-center rounded-[28px] mt-[12px] px-[24px] sTablet:px-[48px] ">
        <h4 className="text-[16px] font-medium bPhone:text-[20px] bPhone:font-semibold">
          Пункт выдачи Почта России
        </h4>
        <p className="text-[14px] font-medium">Адрес, время работы</p>
        <p className="text-[14px] font-semibold">
          Стоимость доставки, ожидаемая дата доставки
        </p>
      </div>
    </div>
  </>
);
