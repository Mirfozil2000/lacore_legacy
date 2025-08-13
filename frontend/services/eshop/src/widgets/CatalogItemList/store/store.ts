import { combine, createEvent, createStore } from "effector";

import { CatalogSlug } from "@/entities/catalog";
import { ItemCode } from "@/entities/items";
import { $priceFilter } from "@/features/CatalogFilters/store";

import { SortOptions } from "../const";

export type ItemCodesAndSort = { itemCodes: ItemCode[]; sort: SortOptions };
export type CatalogSlugMap = Record<ItemCode, ItemCodesAndSort>;

export const $catalogSlugMap = createStore<CatalogSlugMap>({});

export const $catalogSlug = createStore<CatalogSlug>("" as CatalogSlug);

export const $filteredCatalogItems = createStore<ItemCodesAndSort | null>(null);

export const setCatalogSort = createEvent<{
  sortBy: SortOptions;
  isAuth: boolean;
}>();

export const loadCatalogItems = createEvent<CatalogSlug>();

export const $catalogItemsLoading = createStore<boolean>(false);

export type FilterStoreType = {
  price?: {
    from?: string;
    to?: string;
  };
};

export const $filters = combine([$priceFilter], ([priceFilter]) => ({
  price: {
    from: priceFilter.from,
    to: priceFilter.to,
  },
}));
