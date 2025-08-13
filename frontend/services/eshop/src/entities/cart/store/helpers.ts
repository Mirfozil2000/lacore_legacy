import { Item } from "@/entities/items";

import { CartBackendResponse } from "./effects";
import { CartItems } from "./store";

export function cartBacRespToItems(cartResponse: CartBackendResponse): Item[] {
  return cartResponse?.items?.length
    ? cartResponse?.items?.map(({ details: _, ...item }) => ({
        ...item,
        points: item.price.personalPoints,
      }))
    : [];
}

export function cartBacRespToItemCode(
  cartResponse: CartBackendResponse
): CartItems[] {
  return cartResponse?.items?.length
    ? cartResponse?.items?.map(({ code, quantity }) => ({
        itemCode: code,
        quantity,
      }))
    : [];
}
