import { Item, ItemCode } from "@/entities/items";
import { SortOptions } from "@/widgets/CatalogItemList/const";

import { FilterStoreType } from "./store";

export const sortByName = (items: Item[]) =>
  items.sort((a, b) => a.name.localeCompare(b.name));

const whichPriceToChoose = (item: Item, isAuth: boolean) =>
  isAuth ? item.price.distributorPrice : item.price.retailPrice;

export const sortByPriceAsc = (items: Item[], isAuth: boolean) =>
  items.sort(
    (a, b) => whichPriceToChoose(a, isAuth) - whichPriceToChoose(b, isAuth)
  );

export const sortByPriceDesc = (items: Item[], isAuth: boolean) =>
  items.sort(
    (a, b) => whichPriceToChoose(b, isAuth) - whichPriceToChoose(a, isAuth)
  );

export const sortByOption = (
  items: Item[],
  sortBy: SortOptions,
  isAuth: boolean = false
): ItemCode[] => {
  if (sortBy === SortOptions.BY_NAME) {
    return sortByName(items).map(({ code }) => code);
  } else if (sortBy === SortOptions.PRICE_ASC) {
    return sortByPriceAsc(items, isAuth).map(({ code }) => code);
  } else if (sortBy === SortOptions.PRICE_DESC) {
    return sortByPriceDesc(items, isAuth).map(({ code }) => code);
  } else {
    return items.map(({ code }) => code);
  }
};

export const checkIfFiltersAreNotEmpty = (filters: FilterStoreType) =>
  filters.price &&
  (filters.price.from !== undefined || filters.price.to !== undefined);
