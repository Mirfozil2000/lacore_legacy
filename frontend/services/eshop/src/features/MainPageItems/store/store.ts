import { createEvent, createStore } from "effector";

import { ItemCode } from "@/entities/items";

export const getMainPageItems = createEvent();

export const $mainPageItemsCodes = createStore<{
  newItems: ItemCode[];
  recommendedItems: ItemCode[];
  proffitableItems: ItemCode[];
  carouselItems: ItemCode[];
}>({
  newItems: [],
  recommendedItems: [],
  proffitableItems: [],
  carouselItems: [],
});
