import { isModelRejected, isModelResolved } from "@lacore/transport";
import { createEffect } from "effector";

import { CatalogSlug } from "@/entities/catalog";
import { CurrencySlug } from "@/entities/currency";
import { ItemCode } from "@/entities/items";
import { CartStep, StepItem } from "@/entities/step";
import {
  ErrorArgs,
  translateError,
  TranslationError,
} from "@/shared/translate/translateError";
import { WalletRepsonse } from "@/widgets/WalletOperations/store";

import { cartApi } from "../api";

export type CartBackendResponse = {
  id: number;
  isFrozen: boolean;
  cartCount: number;
  cartPoints: number;
  items?: {
    id: number;
    code: ItemCode;
    name: string;
    isNew: boolean;
    catalogSlug: CatalogSlug;
    details?: { description?: string; composition?: string; usage?: string };
    price: {
      retailPrice: number;
      distributorPrice: number;
      currencySlug: CurrencySlug;
      personalPoints: number;
    };
    quantity: number;
  }[];
  step?: CartStep;
};

export const getCartCountAndPointsFx = createEffect(
  async (): Promise<{ cartCount: number; cartPoints: number }> => {
    const [res] = await cartApi.getCartCountAndPoints();
    if (isModelResolved(res)) {
      return res.data as { cartCount: number; cartPoints: number };
    } else {
      if (isModelRejected(res)) {
        const error = res.error as ErrorArgs;
        // console.log(error)
        throw new TranslationError(translateError(error));
      }
      // console.log(res)
      throw new Error("Возникла неизвестная ошибка, перезагрузите страницу");
    }
  }
);

export const loadCartFx = createEffect(
  async (): Promise<{
    cart: CartBackendResponse;
    wallet: WalletRepsonse;
  }> => {
    const [cartRes, walletRes] = await cartApi.getCart();
    if (isModelResolved(cartRes) && isModelResolved(walletRes)) {
      return {
        cart: cartRes.data as CartBackendResponse,
        wallet: walletRes.data?.wallet as WalletRepsonse,
      };
    } else {
      if (isModelRejected(cartRes)) {
        const cartError = cartRes.error as ErrorArgs;
        throw new TranslationError(translateError(cartError));
      }
      if (isModelRejected(walletRes)) {
        const walletError = walletRes.error as ErrorArgs;
        throw new TranslationError(translateError(walletError));
      }
      throw new Error("Возникла неизвестная ошибка, перезагрузите страницу");
    }
  }
);

export const addItemToCartFx = createEffect(
  async (itemCode: ItemCode): Promise<CartBackendResponse> => {
    const [res] = await cartApi.addItemToCart(itemCode);
    if (isModelResolved(res)) {
      return res.data as CartBackendResponse;
    } else {
      if (isModelRejected(res)) {
        const error = res.error as ErrorArgs;
        // console.log(error)
        throw new TranslationError(translateError(error));
      }
      // console.log(res)
      throw new Error("Возникла неизвестная ошибка, перезагрузите страницу");
    }
  }
);

export const addStepToCartFx = createEffect(
  async (props: {
    stepId: number;
    stepItems: Record<string, StepItem>;
  }): Promise<CartBackendResponse> => {
    const stepItems = Object.entries(props.stepItems).reduce(
      (acc, [groupId, stepItem]) => ({ ...acc, [groupId]: stepItem.code }),
      {}
    );
    const [res] = await cartApi.addStepToCart({ ...props, stepItems });
    if (isModelResolved(res)) {
      return res.data as CartBackendResponse;
    } else {
      if (isModelRejected(res)) {
        const error = res.error as ErrorArgs;
        // console.log(error)
        throw new TranslationError(translateError(error));
      }
      // console.log(res)
      throw new Error("Возникла неизвестная ошибка, перезагрузите страницу");
    }
  }
);

export const deleteItemFromCartFx = createEffect(
  async (itemCode: ItemCode): Promise<CartBackendResponse> => {
    const [res] = await cartApi.decreaseItem(itemCode);
    if (isModelResolved(res)) {
      return res.data as CartBackendResponse;
    } else {
      if (isModelRejected(res)) {
        const error = res.error as ErrorArgs;
        throw new TranslationError(translateError(error));
      }
      // console.log(res)
      throw new Error("Возникла неизвестная ошибка, перезагрузите страницу");
    }
  }
);

export const deleteSelectedFromCartFx = createEffect(
  async (params: {
    stepCode?: string | undefined;
    itemCodeArray: string[];
  }): Promise<CartBackendResponse> => {
    const [res] = await cartApi.deleteSelectedFromCart(params);
    if (isModelResolved(res)) {
      return res.data as CartBackendResponse;
    } else {
      if (isModelRejected(res)) {
        const error = res.error as ErrorArgs;
        throw new TranslationError(translateError(error));
      }
      // console.log(res)
      throw new Error("Возникла неизвестная ошибка, перезагрузите страницу");
    }
  }
);
