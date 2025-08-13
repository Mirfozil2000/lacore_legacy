import { FC } from "react";

import { Badge } from "@lacore/components";
import Image from "next/image";

import { config } from "@/entities/config";
import {
  Item,
  getItemImageUrl,
  useItemPriceAndCurrency,
} from "@/entities/items";
import { cn } from "@/shared/utils";

import styles from "./ItemCard.module.css";
import { useLinkToItemCallback } from "./useLinkToItemCallback";
import { PointsforPurchanse } from "../PointsforPurchanse";

export const ItemCardMobile: FC<{ item: Item; className?: string }> = ({
  item,
  className,
}) => {
  const isAuth = config.isAuth;
  const { price, currency, hasSale, salePerc, salePrice, hasPoints } =
    useItemPriceAndCurrency(item, 1, isAuth);

  const redirectToItem = useLinkToItemCallback(item);

  const smallImage = getItemImageUrl(item.code, "small");

  return (
    <div className={cn(className)} onClick={redirectToItem}>
      <div className="relative justify-between">
        {hasSale && (
          <Badge
            bgColor="red"
            size="sm"
            className="absolute right-[8px] top-[8px] w-[46px]"
          >
            {salePerc + " %"}
          </Badge>
        )}
        <div>
          <div className="flex flex-col items-center bg-[#FFFAF8] p-2 rounded-[12px]">
            <Image
              className={styles.ItemCardImage}
              src={smallImage}
              alt={smallImage}
              width={200}
              height={224}
              quality={100}
            />
            <p className="text-xs font-medium text-[#604C43] mt-2">
              арт. {item.code}
            </p>
          </div>
          <div>
            <p
              className={cn(
                "max-sPhone:h-[34px] sPhone:h-[48px] overflow-hidden max-sPhone:text-xs sPhone:text-base font-medium text-[#372D28] my-2",
                styles.textElipsisTwoLines
              )}
            >
              {item.name}
            </p>
          </div>
        </div>
        <div className="flex justify-between items-end">
          <div>
            <p className="text-xs h-4 font-normal text-primary line-through">
              {hasSale && `${price} ${currency}`}
            </p>
            <div className="w-full flex items-center">
              <p className="text-xs font-normal text-[#604C43] mr-3">
                {`${salePrice || price} ${currency}`}
              </p>
              {hasPoints && <PointsforPurchanse points={item.points} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
