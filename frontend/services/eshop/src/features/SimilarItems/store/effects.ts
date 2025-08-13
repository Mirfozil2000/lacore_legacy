import { isModelRejected, isModelResolved } from "@lacore/transport";
import { createEffect } from "effector";

import {
  Item,
  ItemCode,
  ItemDbResponse,
  dbToReponseItemMapper,
} from "@/entities/items";
import { ErrorArgs, translateError, TranslationError } from "@/shared/translate";

import { similarItemsApi } from "../api/api";

export type LoadSimilarFilters = {
  filters: {
    price?: {
      from?: number;
      to?: number;
    };
  };
  catalogSlug: string;
  itemCode: ItemCode;
};

export const loadSimilarItemsFx = createEffect(
  async (params: LoadSimilarFilters) => {
    const [response] = await similarItemsApi.getSimilarItemsItems(params);
    const { itemCode } = params;

    if (isModelResolved(response)) {
      const itemsArray: Item[] = dbToReponseItemMapper(
        response.data?.items as ItemDbResponse[]
      );

      return {
        data: itemsArray,
        itemCode,
      };
    } else {
      if (isModelRejected(response)) {
        const error = response.error as ErrorArgs;
        throw new TranslationError(translateError(error));
      }
      throw new Error(
        "Возникла неизвестная ошибка, перезагрузите страницу"
      );
    }
  }
);
