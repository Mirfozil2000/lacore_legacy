"use client";
import { FC, useCallback } from "react";

import { addItemToCart, deleteItemFromCart } from "@/entities/cart";
import { ItemCode } from "@/entities/items";
import { ItemCountChanger } from "@/shared/components";

export const ChangeCartItemCount: FC<{
  quantity: number;
  itemCode: ItemCode;
}> = ({ quantity, itemCode }) => {
  const increase = useCallback(() => addItemToCart(itemCode), [itemCode]);
  const decrease = useCallback(() => deleteItemFromCart(itemCode), [itemCode]);

  return (
    <ItemCountChanger
      count={quantity}
      increase={increase}
      decrease={decrease}
    />
  );
};
