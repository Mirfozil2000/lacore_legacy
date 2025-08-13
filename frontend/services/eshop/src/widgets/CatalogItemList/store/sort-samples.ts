import { sample } from "effector";

import { Item, ItemCode } from "@/entities/items";
import { $itemsMap } from "@/entities/items";

import { sortByOption } from "./helpers";
import {
  $catalogSlug,
  $catalogSlugMap,
  $filteredCatalogItems,
  CatalogSlugMap,
  ItemCodesAndSort,
  setCatalogSort,
} from "./store";

sample({
  clock: setCatalogSort,
  source: [$filteredCatalogItems, $catalogSlugMap, $itemsMap, $catalogSlug],
  filter: ([filteredCatalogItems]) =>
    !(filteredCatalogItems as ItemCodesAndSort)?.itemCodes?.length, // фильтрация мапы каталога
  fn: ([_, catalogMap, itemsMap, catalogSlug], { sortBy, isAuth }) => {
    const typedCatalogMap = catalogMap as CatalogSlugMap;

    const { itemCodes, sort } = typedCatalogMap[catalogSlug as string];

    if (sort === sortBy) return typedCatalogMap;

    const items: Item[] = itemCodes.map(
      (code: ItemCode) => (itemsMap as Record<ItemCode, Item>)?.[code]
    );
    return {
      ...typedCatalogMap,
      [catalogSlug as string]: {
        itemCodes: sortByOption(items, sortBy, isAuth),
        sort: sortBy,
      },
    };
  },
  target: $catalogSlugMap,
});

sample({
  clock: setCatalogSort,
  source: [$filteredCatalogItems, $itemsMap],
  filter: ([filteredCatalogItems]) =>
    (filteredCatalogItems as ItemCodesAndSort)?.itemCodes?.length > 0, // фильтрация мапы каталога
  fn: ([filteredCatalogItems, itemsMap], { sortBy, isAuth }) => {
    const typedCatalogMap = filteredCatalogItems as ItemCodesAndSort;
    const { itemCodes, sort } = typedCatalogMap;
    if (sort === sortBy) return typedCatalogMap;

    const items: Item[] = itemCodes.map(
      (code: ItemCode) => (itemsMap as Record<ItemCode, Item>)?.[code]
    );
    return {
      itemCodes: sortByOption(items, sortBy, isAuth),
      sort: sortBy,
    };
  },
  target: $filteredCatalogItems,
});
