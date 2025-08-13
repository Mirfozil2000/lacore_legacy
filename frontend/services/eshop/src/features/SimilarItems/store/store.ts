import { createEvent, createStore } from "effector";

import { ItemCode } from "@/entities/items";

export const getSimilarItems = createEvent<ItemCode>();

export const $similarItemsCodesMap = createStore<Record<ItemCode, ItemCode[]>>(
  {}
);
