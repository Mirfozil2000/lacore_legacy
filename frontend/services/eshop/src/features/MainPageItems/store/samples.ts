import { sample } from "effector";

import { ItemCode, $itemsMap, addItemsToMap } from "@/entities/items";
import {
  CreateNotificationProps,
  createNotification,
} from "@/features/Notification/stores/NotificationStore";

import { loadMainPageItemsFx } from "./effects";
import { $mainPageItemsCodes, getMainPageItems } from "./store";

sample({
  clock: getMainPageItems,
  source: [$mainPageItemsCodes, $itemsMap],
  filter: ([mainPageItemsCodes]) =>
    (mainPageItemsCodes.newItems as ItemCode[])?.length === 0 ||
    (mainPageItemsCodes.recommendedItems as ItemCode[])?.length === 0 ||
    (mainPageItemsCodes.proffitableItems as ItemCode[])?.length === 0 ||
    (mainPageItemsCodes.carouselItems as ItemCode[])?.length === 0,
  fn: (_, eventProps) => eventProps,
  target: loadMainPageItemsFx,
});

sample({
  clock: loadMainPageItemsFx.doneData,
  fn: ({ data }) => [
    ...data.newItems,
    ...data.recommendedItems,
    ...data.proffitableItems,
    ...data.carouselItems,
  ],
  target: addItemsToMap,
});

sample({
  clock: loadMainPageItemsFx.doneData,
  fn: ({ data }) => ({
    newItems: data.newItems.map(({ code }) => code),
    recommendedItems: data.recommendedItems.map(({ code }) => code),
    proffitableItems: data.proffitableItems.map(({ code }) => code),
    carouselItems: data.carouselItems.map(({ code }) => code),
  }),
  target: $mainPageItemsCodes,
});

sample({
  clock: loadMainPageItemsFx.fail,
  fn: ({ error }) =>
  ({
    message: error.message,
    type: "error",
    skipIfExist: true,
  }) as CreateNotificationProps,
target: createNotification,
});
