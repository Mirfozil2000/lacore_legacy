"use client";

import { FC } from "react";

import { Skeleton } from "@/shared/components";

export const ItemLayoutSkeleton: FC = () => (
  <div className="bg-white rounded-[28px] sTablet:flex gap-6">
    <div className="p-3 mPhone:py-6 mPhone:px-[18px] bPhone:p-[12px] mbTablet:p-6 max-sTablet:w-full w-3/6">
      <div className="p-[28px] mPhone:p-[38px] bPhone:p-[28px] mbTablet:p-[38px] sLaptop:p-[76px] w-full bg-[#FFFAF8] rounded-[28px] sticky top-[88px]">
        <div className="w-full h-full flex justify-center ">
          <Skeleton className="max-bPhone:w-[70vw] max-bPhone:h-[70vw] bPhone:w-full max-w-[400px] bPhone:h-[400px]" />
        </div>
      </div>
    </div>
    <div className="p-6 px-3 mPhone:px-6 bPhone:p-3 mbTablet:p-6 max-sTablet:w-full w-3/6">
      <Skeleton className="w-full h-[36px]" />
      <Skeleton className="w-[60%] h-[80px] my-6" />
      <Skeleton className="w-[90%] h-[36px] mb-6" />
      <Skeleton className="w-[80%] h-[92px] mb-6" />
      <Skeleton className="w-full h-[126px]" />
    </div>
  </div>
);
