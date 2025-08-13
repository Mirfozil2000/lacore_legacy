import { isModelRejected, isModelResolved } from "@lacore/transport";
import { createEffect } from "effector";

import { Item, ItemDbResponse, dbToReponseItemMapper } from "@/entities/items";
import { ErrorArgs, translateError, TranslationError } from "@/shared/translate";

import { mainPageApi } from "./api";

export const loadMainPageItemsFx = createEffect(
  async (): Promise<{
    data: {
      newItems: Item[];
      recommendedItems: Item[];
      proffitableItems: Item[];
      carouselItems: Item[];
    };
  }> => {
    const [response] = await mainPageApi.getMainPageItems();

    if (isModelResolved(response)) {
      const newItems = dbToReponseItemMapper(
        response?.data?.newItems as ItemDbResponse[]
      );
      const recommendedItems = dbToReponseItemMapper(
        response?.data?.recommendedItems as ItemDbResponse[]
      );
      const carouselItems = dbToReponseItemMapper(
        response?.data?.carouselItems as ItemDbResponse[]
      );
      const proffitableItems = dbToReponseItemMapper(
        response?.data?.proffitableItems as ItemDbResponse[]
      );

      return {
        data: { newItems, recommendedItems, carouselItems, proffitableItems },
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
