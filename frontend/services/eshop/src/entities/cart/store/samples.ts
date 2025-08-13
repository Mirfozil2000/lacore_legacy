import { sample } from "effector";

import { addItemsToMap } from "@/entities/items";
import { $chosenStepItemsByGroupId } from "@/features/AddStepToCart/strore";
import {
  CreateNotificationProps,
  createNotification,
} from "@/features/Notification/stores/NotificationStore";

import {
  addItemToCartFx,
  addStepToCartFx,
  deleteItemFromCartFx,
  deleteSelectedFromCartFx,
  getCartCountAndPointsFx,
  loadCartFx,
} from "./effects";
import { cartBacRespToItemCode, cartBacRespToItems } from "./helpers";
import {
  $cartCount,
  $cartItemCodes,
  $cartLoading,
  $cartPoints,
  $cartStep,
  addItemToCart,
  addStepToCart,
  deleteItemFromCart,
  deleteSelectedFromCart,
  debouncedGetCartCountAndPoints,
  debouncedLoadCart,
} from "./store";

sample({
  clock: debouncedGetCartCountAndPoints,
  target: getCartCountAndPointsFx,
});

sample({
  clock: debouncedLoadCart,
  target: loadCartFx,
});

sample({
  clock: addItemToCart,
  target: addItemToCartFx,
});

sample({
  clock: addStepToCart,
  source: $chosenStepItemsByGroupId,
  fn: (stepItems, stepId) => ({ stepId, stepItems }),
  target: addStepToCartFx,
});

sample({
  clock: deleteItemFromCart,
  target: deleteItemFromCartFx,
});

sample({
  clock: deleteSelectedFromCart,
  target: deleteSelectedFromCartFx,
});

sample({
  clock: loadCartFx.pending,
  fn: () => true,
  target: $cartLoading,
});

sample({
  clock: getCartCountAndPointsFx.doneData,
  fn: (cartCountAndPoints) => cartCountAndPoints?.cartCount || 0,
  target: $cartCount,
});

sample({
  clock: getCartCountAndPointsFx.doneData,
  fn: (cartCountAndPoints) => cartCountAndPoints?.cartPoints || 0,
  target: $cartPoints,
});

sample({
  clock: [
    addItemToCartFx.doneData,
    deleteItemFromCartFx.doneData,
    deleteSelectedFromCartFx.doneData,
    addStepToCartFx.doneData,
  ],
  fn: (cart) => cartBacRespToItems(cart),
  target: addItemsToMap, // кладем товары по itemsMap
});

sample({
  clock: [
    addItemToCartFx.doneData,
    deleteItemFromCartFx.doneData,
    deleteSelectedFromCartFx.doneData,
    addStepToCartFx.doneData,
  ],
  fn: (cart) => cartBacRespToItemCode(cart),
  target: $cartItemCodes,
});

sample({
  clock: [
    addItemToCartFx.doneData,
    deleteItemFromCartFx.doneData,
    deleteSelectedFromCartFx.doneData,
    addStepToCartFx.doneData,
  ],
  fn: (cart) => cart?.step || null,
  target: $cartStep,
});

sample({
  clock: [
    addItemToCartFx.doneData,
    deleteItemFromCartFx.doneData,
    deleteSelectedFromCartFx.doneData,
    addStepToCartFx.doneData,
  ],
  fn: (cart) => cart?.cartCount || 0,
  target: $cartCount,
});

sample({
  clock: [
    addItemToCartFx.doneData,
    deleteItemFromCartFx.doneData,
    deleteSelectedFromCartFx.doneData,
    addStepToCartFx.doneData,
  ],
  fn: (cart) => cart?.cartPoints || 0,
  target: $cartPoints,
});

sample({
  clock: loadCartFx.doneData,
  fn: ({ cart }) => cartBacRespToItems(cart),
  target: addItemsToMap, // кладем товары по itemsMap
});

sample({
  clock: loadCartFx.doneData,
  fn: ({ cart }) => cartBacRespToItemCode(cart),
  target: $cartItemCodes,
});

sample({
  clock: loadCartFx.doneData,
  fn: ({ cart }) => cart?.step || null,
  target: $cartStep,
});

sample({
  clock: loadCartFx.doneData,
  fn: ({ cart }) => cart?.cartCount || 0,
  target: $cartCount,
});

sample({
  clock: loadCartFx.doneData,
  fn: ({ cart }) => cart?.cartPoints || 0,
  target: $cartPoints,
});

sample({
  clock: [
    loadCartFx.fail,
    addItemToCartFx.fail,
    deleteItemFromCartFx.fail,
    deleteSelectedFromCartFx.fail,
    addStepToCartFx.fail,
    getCartCountAndPointsFx.fail,
  ],
  fn: ({ error }) =>
    ({
      message: error.message,
      type: "error",
      skipIfExist: true,
    }) as CreateNotificationProps,
  target: createNotification,
});

sample({
  clock: loadCartFx.finally,
  fn: () => false,
  target: $cartLoading,
});
