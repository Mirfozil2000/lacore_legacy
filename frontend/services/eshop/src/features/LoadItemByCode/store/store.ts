// использовать только один раз на одной странице!

import { createEvent } from "effector";

import { ItemCode } from "@/entities/items";

export const loadFullItemByCode = createEvent<ItemCode>();

export const loadFullItemByCodeComplete = createEvent<ItemCode>();
