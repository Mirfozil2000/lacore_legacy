import { isModelRejected, isModelResolved } from "@lacore/transport";
import { createEffect } from "effector";

import { Item, ItemDbResponse, dbToReponseItemMapper } from "@/entities/items";
import { ErrorArgs, translateError, TranslationError } from "@/shared/translate";

import { checkIfFiltersAreNotEmpty } from "./helpers";
import { catalogApi } from "../api/api";

export type LoadCatalogFilters = {
  catalogSlug: string;
  price?: {
    from?: string;
    to?: string;
  };
};
export const loadCatalogItemsFx = createEffect(
  async (params: {
    filters: {
      price?: {
        from?: string;
        to?: string;
      };
    };
    catalogSlug: string;
  }) => {
    const { filters, catalogSlug } = params;

    const [response] = await catalogApi.getCatalogPageItems(params);

    if (isModelResolved(response)) {
      const itemsArray: Item[] = dbToReponseItemMapper(
        response.data?.items as ItemDbResponse[]
      );
      return {
        data: itemsArray,
        filters: checkIfFiltersAreNotEmpty(filters)
          ? { price: filters.price }
          : null,
        catalogSlug: catalogSlug,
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
