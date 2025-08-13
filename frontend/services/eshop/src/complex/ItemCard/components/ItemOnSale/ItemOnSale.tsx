import { FC } from "react";

import { Badge } from "@lacore/components";

export const ItemOnSale: FC<{
  price: string;
  currency: string;
  salePercent: number;
}> = ({ price, currency, salePercent }) => (
  <div className="flex items-center">
    <p className="text-xs font-normal text-[#604C43] line-through relative">
      {`${price} ${currency}`}
      <Badge
        bgColor="red"
        size="sm"
        className="absolute right-[-58px] top-[-2px] w-[46px]"
      >{`${salePercent} %`}</Badge>
    </p>
  </div>
);
