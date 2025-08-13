"use client";

import { Dispatch, FC, SetStateAction, useCallback, useMemo } from "react";

import { useUnit } from "effector-react";

import {
  $cartItemCodes,
  addItemToCart,
  deleteItemFromCart,
} from "@/entities/cart";
import { config } from "@/entities/config";
import {
  getItemImageUrl,
  Item,
  useItemPriceAndCurrency,
  useItemSeries,
} from "@/entities/items";
import { AddToCartButton } from "@/features";
import { createNotification } from "@/features/Notification/stores";
import { ItemCountChanger } from "@/shared/components";

import { Descriptions } from "../Descriptions";
import { ImageBlock } from "../ImageBlock";
import { PriceAndBonusPointsBlock } from "../PriceAndBonusPointsBlock";
import { SeriesBlock } from "../SeriesBlock";
import { TotalAmount } from "../TotalAmount";

export const ItemLayout: FC<{
  item: Item;
  count: number;
  setCount: Dispatch<SetStateAction<number>>;
  code: string;
}> = ({ item, code }) => {
  const cartItems = useUnit($cartItemCodes);

  const count = useMemo(
    () =>
      cartItems?.filter(({ itemCode }) => itemCode === item.code)[0]
        ?.quantity || 0,
    [cartItems, item]
  );

  const increase = useCallback(() => {
    if (config.isAuth) {
      addItemToCart(item.code);
    } else {
      createNotification({
        message: "Для покупки, пожалуйста, зарегистрируйтесь",
        skipIfExist: true,
        type: "error",
      });
    }
  }, [item.code]);

  const decrease = useCallback(() => {
    if (config.isAuth) {
      deleteItemFromCart(item.code);
    } else {
      createNotification({
        message: "Для покупки, пожалуйста, зарегистрируйтесь",
        skipIfExist: true,
        type: "error",
      });
    }
  }, [item.code]);

  const isAuth = config.isAuth;
  const { price, currency, countedPrice, countedBonusPoints } =
    useItemPriceAndCurrency(item, count, isAuth);
  const { hasSeries, series } = useItemSeries(item);

  const bigImage = getItemImageUrl(item.code, "big");

  return (
    <div className="bg-white rounded-[28px] sTablet:flex gap-6">
      <ImageBlock image={bigImage} />
      <div className="p-6 px-3 mPhone:px-6 bPhone:p-3 mbTablet:p-6 max-sTablet:w-full w-3/6">
        <div className="flex justify-between py-2">
          <p className="text-sm text-[#736B68]">Артикул: {item.code}</p>
          {hasSeries && <SeriesBlock series={series} />}
        </div>
        <PriceAndBonusPointsBlock
          price={price}
          currency={currency}
          points={item.points}
        />
        <div className="flex items-center mb-6">
          <p className="text-lg mPhone:text-xl bPhone:text-lg mbTablet:text-xl bTablet:text-2xl font-semibold text-[#372D28] mr-8">
            Количество:
          </p>
          <ItemCountChanger
            increase={increase}
            decrease={decrease}
            decreaseDisabled={count === 0}
            count={count}
          />
        </div>
        <TotalAmount
          price={countedPrice}
          currency={currency}
          points={countedBonusPoints}
        />
        <div className="flex max-bPhone:justify-end max-bPhone:flex-row-reverse bPhone:flex-row items-center gap-4 mb-6">
          <AddToCartButton code={code} count={count}>
            <p className="mr-2 max-mPhone:hidden bPhone:max-mbTablet:hidden">
              Добавить в корзину
            </p>
            <p className="mr-2 hidden max-mPhone:block bPhone:max-mbTablet:block">
              В корзину
            </p>
          </AddToCartButton>
          {/* <AddToFavouriteButton code={code} variant={"outline"}>
            <p className="mr-2">Избранное</p>
          </AddToFavouriteButton> */}
        </div>
        <Descriptions item={item} />
      </div>
    </div>
  );
};
