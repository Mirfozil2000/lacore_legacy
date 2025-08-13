import { sample } from "effector";

import { $itemsMap, ItemCode, addItemToMap } from "@/entities/items";
import {
  CreateNotificationProps,
  createNotification,
} from "@/features/Notification/stores/NotificationStore";

import { getItembyCodeFx } from "./effect";
import { loadFullItemByCodeComplete, loadFullItemByCode } from "./store";
import { isFullItem } from "../helpers";

sample({
  clock: loadFullItemByCode,
  source: $itemsMap,
  filter: (itemsMap, code: ItemCode) =>
    Boolean(code) && !isFullItem(itemsMap[code]),
  fn: (_, code) => code,
  target: getItembyCodeFx,
});

sample({
  clock: loadFullItemByCode,
  source: $itemsMap,
  filter: (itemsMap, code: ItemCode) =>
    Boolean(code) && isFullItem(itemsMap[code]),
  fn: (_, code) => code,
  target: loadFullItemByCodeComplete,
});

sample({
  clock: getItembyCodeFx.doneData,
  target: addItemToMap,
});

sample({
  clock: getItembyCodeFx.fail,
  fn: ({ error }) =>
    ({
      message: error.message,
      type: "error",
      skipIfExist: true,
    }) as CreateNotificationProps,
  target: createNotification,
});

sample({
  clock: getItembyCodeFx.doneData,
  fn: (fullItem) => fullItem.code,
  target: loadFullItemByCodeComplete,
});
