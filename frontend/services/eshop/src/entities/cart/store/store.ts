import { createEvent, createStore } from "effector";
import { debounce } from "patronum/debounce";

import { ItemCode } from "@/entities/items";
import { CartStep } from "@/entities/step";

export type CartItems = { itemCode: ItemCode; quantity: number };

const timeout = 100;

export const $cartItemCodes = createStore<CartItems[] | null>(null);
export const $cartStep = createStore<CartStep | null>(null);

export const $cartCount = createStore<number>(0);
export const $cartPoints = createStore<number>(0);

export const clearCart = createEvent();

$cartItemCodes.on(clearCart, () => []);
$cartStep.on(clearCart, () => null);
$cartCount.on(clearCart, () => 0);
$cartPoints.on(clearCart, () => 0);

export const getCartCountAndPoints = createEvent();
export const loadCart = createEvent();
export const addItemToCart = createEvent<ItemCode>();
export const addStepToCart = createEvent<number>();

export const debouncedGetCartCountAndPoints = debounce({
  source: getCartCountAndPoints,
  timeout,
});

export const debouncedLoadCart = debounce({
  source: loadCart,
  timeout,
});

export const deleteItemFromCart = createEvent<ItemCode>();

export const deleteSelectedFromCart = createEvent<{
  stepCode?: string | undefined;
  itemCodeArray: ItemCode[];
}>();

export const $cartLoading = createStore<boolean>(false);

export type OrderData = {
  decreaseAmountInCurrencyInWallet: number;
  deliveryTypeSlug: "sdek" | "pickup";
  // sdekTariff: number;
  deliveryPrice: number;
  deliveryAdress: string;
  recepientSurname: string;
  recepientMiddlename: string;
  recepientName: string;
  recepientPhonenumber: string;
  finalDeliveryPrice: number;
};

export const $orderData = createStore<OrderData>({
  decreaseAmountInCurrencyInWallet: 0,
  deliveryTypeSlug: "sdek",
  // deliveryTypeSlug: null,
  // sdekTariff: 0,
  deliveryPrice: 0,
  deliveryAdress: "",
  recepientSurname: "",
  recepientMiddlename: "",
  recepientName: "",
  recepientPhonenumber: "",
  finalDeliveryPrice: 0,
});

export const setOrderData = createEvent<Record<string, string | number>>();
export const clearCartDataForOrder = createEvent();

$orderData.on(setOrderData, (store, newDataObj) => ({
  ...store,
  ...newDataObj,
}));

$orderData.on(clearCartDataForOrder, () => ({
  decreaseAmountInCurrencyInWallet: 0,
  deliveryTypeSlug: "sdek",
  // deliveryTypeSlug: null,
  // sdekTariff: 0,
  deliveryPrice: 0,
  deliveryAdress: "",
  recepientSurname: "",
  recepientMiddlename: "",
  recepientName: "",
  recepientPhonenumber: "",
  finalDeliveryPrice: 0,
}));
