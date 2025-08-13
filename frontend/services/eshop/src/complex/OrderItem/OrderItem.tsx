import { FC, useMemo } from "react";

import { PointsIcon } from "@lacore/components";
import Image from "next/image";

import { CurrencyTranslation } from "@/entities/currency";
import { getItemImageUrl } from "@/entities/items";
import { OrderItem } from "@/entities/order";
import { sumMask } from "@/shared/helpers/sumMask";
import { cn, multiply } from "@/shared/utils";

import styles from "./OrderItem.module.css";
export const OrderItemCard: FC<{ item: OrderItem }> = ({ item }) => {
  const img = getItemImageUrl(item?.code, "small");

  const amountPoints = useMemo(
    () => multiply(item.bonus, item.quantity),
    [item]
  );

  const amountSum = useMemo(
    () => multiply(item?.distributorPrice, item.quantity),
    [item?.distributorPrice, item.quantity]
  );

  return (
    <div className=" border-2  border-primary rounded-[28px] p-[16px] flex items-center relative max-bbbPhone:flex-col">
      <div className=" flex gap-[12px] w-full">
        <div className="relative flex flex-col items-center sPhone:gap-[16px] gap-[6px] justify-between min-w-[144px] max-sPhone:min-w-[128px]">
          <div className="absolute right-1 top-1 w-[22px] h-[22px] bg-tertiary rounded-full text-[#372D28] flex items-center justify-center">
            {item?.quantity}
          </div>
          <div className=" sPhone:w-[144px] sPhone:h-[144px] w-[128px] max-sPhone:h-[128px] bg-[#FFFAF8] rounded-[28px] flex justify-center items-center ">
            <Image
              width={120}
              height={120}
              src={img}
              alt={item?.name}
              quality={100}
              className="w-[104px] h-[104px] bPhone:w-[120px] bPhone:h-[120px]"
            />
          </div>
          <div className="text-suble font-semibold text-left text-base leading-5 ">
            арт. {item?.code}
          </div>
        </div>
        <div className="flex justify-between w-full h-full self-center max-bbbPhone:flex-col max-bPhone:gap-[12px]">
          <h2
            className={cn(
              "font-semibold  text-[20px] max-sTablet:text-[18px] max-sPhone:text-[16px] ",
              styles.textElipsisTwoLines
            )}
          >
            {item?.name}
          </h2>

          <div className="font-semibold   flex flex-col justify-center gap-[4px] min-w-[135px] pl-[10px] max-sTablet:p-0">
            <div className="text-[20px] max-bPhone:text-[18px] max-sPhone:font-normal">
              {item?.distributorPrice} {CurrencyTranslation[item?.currencySlug]}
              {item?.bonus && (
                <div className="font-semibold text-[14px] text-[#604C43] flex items-center gap-[12px] ">
                  <PointsIcon />
                  <div>{item?.bonus} ББ</div>
                </div>
              )}
            </div>

            <div className="font-semibold text-[14px] text-[#604C43]  items-center gap-[12px] ">
              {sumMask(amountSum)} {CurrencyTranslation[item?.currencySlug]}
              <br />
              {amountPoints} ББ
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
