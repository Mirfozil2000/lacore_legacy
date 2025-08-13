import { isModelRejected, isModelResolved } from "@lacore/transport";
import { createEffect } from "effector";

import { Item, ItemCode, ItemDbResponse } from "@/entities/items";
import { ErrorArgs, translateError, TranslationError } from "@/shared/translate";

import { loadItemByCodeApi } from "../api/api";

export const getItembyCodeFx = createEffect(async (code: ItemCode) => {
  const [response] = await loadItemByCodeApi.LoadItemByCodeApi(code);

  if (isModelResolved(response)) {
    const dbResponse = response.data as ItemDbResponse;

    return {
      ...dbResponse,
      points: dbResponse.price.personalPoints,
    } as Item;
  } else {
    if (isModelRejected(response)) {
      const error = response.error as ErrorArgs;
      throw new TranslationError(translateError(error));
    }
    throw new Error(
      "Возникла неизвестная ошибка, перезагрузите страницу"
    );
  }
});
