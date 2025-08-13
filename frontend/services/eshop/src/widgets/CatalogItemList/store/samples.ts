import { sample } from "effector";

import { addItemsToMap, ItemCode } from "@/entities/items";
import { filtersWasChanged } from "@/features/CatalogFilters/store";
import {
  CreateNotificationProps,
  createNotification,
} from "@/features/Notification/stores/NotificationStore";

import { loadCatalogItemsFx } from "./effects";
import { sortByName } from "./helpers";
import {
  $catalogSlug,
  $catalogSlugMap,
  $filteredCatalogItems,
  loadCatalogItems,
  $filters,
  CatalogSlugMap,
  FilterStoreType,
  $catalogItemsLoading,
} from "./store";
import { SortOptions } from "../const";

sample({
  clock: loadCatalogItems,
  source: [$filters, $catalogSlugMap],
  filter: ([filters, catalogSlugMap], catalogSlug) => {
    const typedFilters = filters as FilterStoreType;
    return (
      (
        ((catalogSlugMap as CatalogSlugMap)?.[catalogSlug as string]
          ?.itemCodes as ItemCode[]) || []
      )?.length === 0 ||
      typedFilters.price?.from !== undefined ||
      typedFilters.price?.to !== undefined
    );
  },
  fn: ([filters, _], catalogSlug) => ({
    filters: filters as FilterStoreType,
    catalogSlug,
  }),
  target: loadCatalogItemsFx,
});

// нет фильтров -> нет отфильтрованного массива айтемов
sample({
  clock: loadCatalogItems,
  fn: () => null,
  target: $filteredCatalogItems,
});

sample({
  clock: loadCatalogItems,
  target: $catalogSlug,
});

sample({
  clock: filtersWasChanged,
  source: $catalogSlug,
  target: loadCatalogItems,
});

sample({
  clock: loadCatalogItemsFx.pending,
  fn: () => true,
  target: $catalogItemsLoading,
});
sample({
  clock: loadCatalogItemsFx.finally,
  fn: () => false,
  target: $catalogItemsLoading,
});

sample({
  clock: loadCatalogItemsFx.doneData,
  source: $catalogSlugMap,
  filter: (_, data) => data.filters === null,
  fn: (catalogSlugMap, itemsResponse) => ({
    ...catalogSlugMap,
    [itemsResponse.catalogSlug]: {
      itemCodes: sortByName(itemsResponse.data).map(({ code }) => code),
      sort: SortOptions.BY_NAME,
    },
  }),
  target: $catalogSlugMap, // кладем товары по catalogSlug
});

sample({
  clock: loadCatalogItemsFx.doneData,
  filter: (data) => data.filters !== null && data.filters !== undefined,
  fn: (itemsResponse) => ({
    sort: SortOptions.BY_NAME,
    itemCodes: itemsResponse.data.map(({ code }: { code: ItemCode }) => code),
  }),
  target: $filteredCatalogItems, // есть фильтры, кладем в филтередИтем
});

sample({
  clock: loadCatalogItemsFx.doneData,
  fn: (itemsResponse) => itemsResponse.data,
  target: addItemsToMap, // кладем товары по catalogSlug
});

sample({
  clock: loadCatalogItemsFx.fail,
  fn: ({ error }) =>
  ({
    message: error.message,
    type: "error",
    skipIfExist: true,
  }) as CreateNotificationProps,
target: createNotification,
});
