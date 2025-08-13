import { createEvent, createStore } from "effector";

import { Item, ItemCode } from "@/entities/items";

export const $itemsMap = createStore<Record<ItemCode, Item>>({});

export const addItemToMap = createEvent<Item>();
export const addItemsToMap = createEvent<Item[]>();

$itemsMap.on(addItemToMap, (store, newItem) => ({
  ...store,
  [newItem.code]: {
    ...store?.[newItem.code],
    ...newItem,
  },
}));

$itemsMap.on(addItemsToMap, (store, newItems) =>
  newItems.reduce(
    (acc, item) => ({
      ...acc,
      [item.code]: { ...item, ...store?.[item.code] },
    }),
    store
  )
);
