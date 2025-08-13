import { sample } from "effector";

import { Item, ItemCode, $itemsMap, addItemsToMap } from "@/entities/items";
import {
  CreateNotificationProps,
  createNotification,
} from "@/features/Notification/stores/NotificationStore";

import { loadSimilarItemsFx } from "./effects";
import { $similarItemsCodesMap, getSimilarItems } from "./store";

sample({
  clock: getSimilarItems,
  source: [$itemsMap, $similarItemsCodesMap],
  filter: ([_, similarItemsMap], itemCode) =>
    ((similarItemsMap?.[itemCode] as ItemCode[]) || [])?.length === 0,
  fn: ([itemsMap], itemCode) => {
    const item = itemsMap[itemCode] as Item;

    return {
      catalogSlug: item.catalogSlug,
      filters: {
        price: {
          from: item.price.retailPrice - 100,
          to: item.price.retailPrice + 100,
        },
      },
      itemCode: item.code,
    };
  },
  target: loadSimilarItemsFx,
});

sample({
  clock: loadSimilarItemsFx.doneData,
  source: $similarItemsCodesMap,
  fn: (similarMap, { data, itemCode }) => ({
    ...similarMap,
    [itemCode]: data.map(({ code }) => code),
  }),
  target: $similarItemsCodesMap,
});

sample({
  clock: loadSimilarItemsFx.fail,
  fn: ({ error }) =>
  ({
    message: error.message,
    type: "error",
    skipIfExist: true,
  }) as CreateNotificationProps,
target: createNotification,
});

sample({
  clock: loadSimilarItemsFx.doneData,
  fn: ({ data }) => data,
  target: addItemsToMap,
});
