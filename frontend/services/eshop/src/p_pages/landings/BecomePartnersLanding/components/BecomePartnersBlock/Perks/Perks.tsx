import { FC } from "react";

import { BusinessBagIcon, PresentIcon } from "@lacore/components";

import { cn } from "@/shared/utils";

export const Perks: FC<{ className?: string }> = ({ className }) => (
  <div className={cn("w-full", className)}>
    <div className="py-2 px-4 w-full mbPhone:w-1/3 max-bbPhone:border-b-2 bbPhone:border-r-2 border-primary flex flex-col items-center">
      <div className="mb-3 h-[52px] w-[52px] bg-[#372D28] rounded-full flex justify-center items-center">
        <BusinessBagIcon />
      </div>
      <p
        style={{ lineHeight: "28px !important" }}
        className="text-sm leading-[28px] bPhone:text-xl font-semibold tracking-tighter uppercase text-center text-[#604C43]"
      >
        Бизнес
        <br />
        без ограничений
      </p>
    </div>
    <div className="py-2 px-4 w-full mbPhone:w-1/3 max-bbPhone:border-b-2 bbPhone:border-r-2 border-primary flex flex-col items-center">
      <div className="mb-3 h-[52px] w-[52px] bg-[#372D28] rounded-full flex justify-center items-center">
        <PresentIcon />
      </div>
      <p
        style={{ lineHeight: "28px !important" }}
        className="text-sm leading-[28px] bPhone:text-xl font-semibold tracking-tighter uppercase text-center text-[#604C43]"
      >
        подарки
        <br />и путешествия
      </p>
    </div>
    <div className="py-2 px-4 w-full mbPhone:w-1/3 flex flex-col items-center">
      <div className="mb-3 h-[52px] w-[52px] bg-[#372D28] rounded-full flex justify-center items-center">
        <BusinessBagIcon />
      </div>
      <p
        style={{ lineHeight: "28px !important" }}
        className="text-sm leading-[28px] bPhone:text-xl font-semibold tracking-tighter uppercase text-center text-[#604C43]"
      >
        Поддержка
        <br />и обучение
      </p>
    </div>
  </div>
);
