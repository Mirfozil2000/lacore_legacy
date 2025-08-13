import { FC } from "react";

import { Skeleton } from "@/shared/components";

export const LoadingBottomFixedBlock: FC = () => (
  <div className="w-full  sTablet:hidden fixed left-0 bottom-0">
    <div className="bg-white px-[30px] py-[12px] flex flex-col">
      <div className="flex flex-col gap-[12px] justify-around h-full">
        <div className="flex justify-between">
          <Skeleton className="h-9 w-[100px]" />
          <Skeleton className="h-9 w-[100px]" />
        </div>
        <div className="flex justify-end">
          <Skeleton className="h-10 w-[200px]" />
        </div>
      </div>
    </div>
  </div>
);
