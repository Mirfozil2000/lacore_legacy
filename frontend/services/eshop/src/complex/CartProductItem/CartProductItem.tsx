import { FC, useCallback, useMemo } from "react";

import { Checkbox, PointsIcon, TrashIcon } from "@lacore/components";
import Image from "next/image";

import { config } from "@/entities/config";
import {
  Item,
  ItemCode,
  getItemImageUrl,
  useItemPriceAndCurrency,
} from "@/entities/items";
import { ChangeCartItemCount, DeleteItemFromCart } from "@/features";
import { cn } from "@/shared/utils";

import styles from "./CartProductItem.module.css";

type CartItemProp = {
  item: Item;
  quantity: number;
  choose: (itemCode: ItemCode, add: boolean) => void;
  chosenArray: ItemCode[];
};

export const CartProductItem: FC<CartItemProp> = ({
  item,
  quantity,
  choose,
  chosenArray,
}) => {
  const isAuth = config.isAuth;
  const {
    countedPrice,
    countedSalePrice,
    countedBonusPoints,
    hasPoints,
    hasSale,
    currency,
  } = useItemPriceAndCurrency(item, quantity, isAuth);
  const img = getItemImageUrl(item.code, "small");

  const isChosen = useMemo(
    () => chosenArray.filter((code) => code === item.code).length > 0,
    [item.code, chosenArray]
  );
  const onChooseHandler = useCallback(
    () => choose(item.code, !isChosen),
    [choose, item.code, isChosen]
  );

  return (
    <div className=" border-2  border-primary rounded-[28px] p-[16px] flex items-center relative max-sPhone:flex-col">
      <div className=" flex gap-[12px] items-stretch">
        <Checkbox
          className=" text-center hidden cartAmountCol:block self-center"
          checked={isChosen}
          onClick={onChooseHandler}
        />
        <div className="relative flex flex-col items-center sPhone:gap-[16px] gap-[6px] justify-between min-w-[144px] max-sPhone:min-w-[128px]">
          <Checkbox
            size="small"
            className="hidden max-cartAmountCol:block absolute top-3 left-3"
            checked={isChosen}
            onClick={onChooseHandler}
          />
          <div className=" sPhone:w-[144px] sPhone:h-[144px] w-[128px] max-sPhone:h-[128px] bg-[#FFFAF8] rounded-[28px] flex justify-center items-center ">
            <Image
              width={120}
              height={120}
              src={img}
              alt={item.name}
              quality={100}
              className="w-[104px] h-[104px] bPhone:w-[120px] bPhone:h-[120px]"
            />
          </div>

          <div className="text-suble font-semibold text-left text-base leading-5 ">
            арт. {item.code}
          </div>
        </div>
        <div className="flex flex-col max-sPhone:gap-[12px] max-sPhone:justify-between">
          <h2
            className={cn(
              "font-semibold  text-[20px] max-sTablet:text-[18px] max-sPhone:text-[16px] sPhone:pr-6 min-h-[56px]",
              styles.textElipsisTwoLines
            )}
          >
            {item.name}
          </h2>
          <div className="flex flex-col  sPhone:my-[16px] ">
            <div className="font-semibold text-[18px] max-sPhone:text-[16px] gap-[12px] max-cartAmountCol:gap-0 flex max-cartAmountCol:flex-col cartAmountCol:items-center">
              <div className="text-[18px] max-sPhone:text-[16px] max-sPhone:font-normal">
                {countedSalePrice || countedPrice} {currency}
              </div>
              {hasSale && (
                <p className="text-[#736B68] text-base font-semibold leading-5 tracking-normal text-left line-through max-sPhone:text-[12px]">
                  {countedPrice} {currency}
                </p>
              )}
            </div>
            {hasPoints && (
              <div className="font-semibold text-[14px] text-[#604C43] flex items-center gap-[12px] ">
                <PointsIcon />

                <div>{countedBonusPoints} ББ</div>
              </div>
            )}
          </div>
          <div className="sPhone:flex hidden ">
            <ChangeCartItemCount itemCode={item.code} quantity={quantity} />
          </div>
        </div>
      </div>
      <DeleteItemFromCart
        itemCode={item.code}
        className="absolute top-2 right-2 hidden sPhone:flex justify-center items-center"
      />

      <div className="hidden max-sPhone:flex w-full justify-between mt-[10px] ">
        <div className="flex w-[144px] max-sPhone:w-[128px] justify-between">
          <ChangeCartItemCount itemCode={item.code} quantity={quantity} />
        </div>
        <DeleteItemFromCart
          itemCode={item.code}
          className="right-4 bottom-4 hidden max-bPhone:flex"
          icon={<TrashIcon />}
        />
      </div>
    </div>
  );
};
