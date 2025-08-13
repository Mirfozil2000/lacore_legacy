import { FC } from "react";

import { Skeleton } from "@/shared/components";

export const SkeletonBlock: FC<{ orderDetails?: boolean }> = ({
  orderDetails,
}) => (
  <div className="w-full  mbTablet:w-[328px] mbTablet:max-w-[328px] mbTablet:min-w-[328px] max-mbTablet:w-full  bTablet:min-w-[392px] bTablet:w-[392px] bTablet:max-w-[392px] rounded-[28px]">
    <div className="bg-white p-[24px]  flex flex-col gap-[24px] rounded-[28px]">
      <Skeleton className="h-[45px] w-[202px] mb-3" />
      <div>
        <Skeleton className="h-6 w-full mb-2" />
        <Skeleton className="h-6 w-full mb-2" />
        <Skeleton className="h-6 w-full mb-2" />
        {!orderDetails && <Skeleton className="h-6 w-full mb-2" />}
        <Skeleton className="h-9 w-full" />
      </div>
      {orderDetails ? (
        <Skeleton className="h-[40px] w-full mb-1" />
      ) : (
        <Skeleton className="h-[60px] w-full mb-1" />
      )}
      {!orderDetails && (
        <div className="flex justify-end">
          <Skeleton className="h-10 w-[200px]" />
        </div>
      )}
    </div>
  </div>
);
