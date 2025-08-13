import { useMemo } from "react";

import { CurrencyTranslation } from "@/entities/currency";
import { sumMask } from "@/shared/helpers/sumMask";

import { Item } from "../types";

type UseItemPriceAndCurrency = {
  price: string;
  currency: string;
  hasSale: boolean;
  salePerc: number;
  salePrice: string | null;
  countedPrice: string;
  hasPoints: boolean;
  countedBonusPoints: string;
  countedSalePrice: string | null;
};

const whichPriceToChoose = (item: Item, isAuth: boolean) =>
  isAuth ? item.price.distributorPrice : item.price.retailPrice;

export function useItemPriceAndCurrency(
  item: Item,
  count: number = 0,
  isAuth: boolean
): UseItemPriceAndCurrency {
  return useMemo(
    () => ({
      price: sumMask(whichPriceToChoose(item, isAuth)),
      currency: CurrencyTranslation[item.price.currencySlug],
      hasSale: Boolean(item.price.salePercent),
      salePerc: item.price.salePercent || 0,
      salePrice: item.price.salePercent
        ? sumMask(
            (whichPriceToChoose(item, isAuth) / 100) *
              (100 - item.price.salePercent)
          )
        : null,
      hasPoints: item.points > 1e-6,
      countedPrice: sumMask(whichPriceToChoose(item, isAuth) * count),
      countedSalePrice: item.price.salePercent
        ? sumMask(
            (whichPriceToChoose(item, isAuth) / 100) *
              (100 - item.price.salePercent) *
              count
          )
        : null,
      countedBonusPoints: sumMask(item.points * count),
    }),
    [item, count, isAuth]
  );
}
