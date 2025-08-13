import { FC } from "react";

import Image from "next/image";

import { config } from "@/entities/config";
import {
  Item,
  useItemPriceAndCurrency,
  getItemImageUrl,
} from "@/entities/items";
import { AddToCartButton } from "@/features";
import { cn } from "@/shared/utils";

import styles from "./ItemCard.module.css";
import { useLinkToItemCallback } from "./useLinkToItemCallback";
import { ItemOnSale } from "../ItemOnSale";
import { NewItemTag } from "../NewItemTag";
import { PointsforPurchanse } from "../PointsforPurchanse";

type ItemCardDesktop = {
  item: Item;
  className?: string;
};

export const ItemCardDesktop: FC<ItemCardDesktop> = ({ item, className }) => {
  const isAuth = config.isAuth;
  const { price, currency, hasSale, salePerc, salePrice, hasPoints } =
    useItemPriceAndCurrency(item, 1, isAuth);

  const redirectToItem = useLinkToItemCallback(item);

  const smallImage = getItemImageUrl(item.code, "small");

  return (
    <div
      onClick={redirectToItem}
      className={cn(
        "bg-[#FFFAF8] rounded-[28px] box-border relative p-3 pb-[14px] flex flex-col h-[368px] sLaptop:h-[424px] justify-between hover:shadow-base cursor-pointer",
        className
      )}
    >
      {item.isNew && <NewItemTag />}
      <div>
        <div className="flex justify-center">
          <Image
            className={styles.itemCardImage}
            src={smallImage}
            alt={smallImage}
            width={200}
            height={224}
            quality={100}
          />
        </div>
        <div>
          <p
            className={cn(
              styles.textElipsisThreeLines,
              "max-bPhone:text-xs bPhone:text-base font-semibold sLaptop:text-lg sLaptop:font-semibold text-[#372D28] mt-6 leading-7"
            )}
            title={item.name}
          >
            {item.name}
          </p>
          <p
            className={"text-[12px] font-medium text-[#604C43] leading-[20px]"}
          >
            арт. {item.code}
          </p>
        </div>
      </div>
      <div className="flex justify-between items-end">
        <div>
          {hasSale && (
            <ItemOnSale
              price={price}
              currency={currency}
              salePercent={salePerc}
            />
          )}
          <p className="text-sm sLaptop:text-base font-medium text-[#604C43] mb-1">
            {`${salePrice || price} ${currency}`}
          </p>
          {hasPoints && <PointsforPurchanse points={item.points} />}
        </div>
        <div className="flex items-end">
          {/* <AddToFavouriteButton
            code={item.code}
            className="mr-3"
            size={"icon"}
            variant={"outline"}
          /> */}
          <AddToCartButton code={item.code} size={"icon"} />
        </div>
      </div>
    </div>
  );
};
