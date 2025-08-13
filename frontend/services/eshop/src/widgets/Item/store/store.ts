import { createEvent, createStore } from "effector";

import { ItemCode } from "@/entities/items";

export const $itemCode = createStore<ItemCode>("");
export const setItemCode = createEvent<ItemCode>();

$itemCode.on(setItemCode, (_, code) => code);
