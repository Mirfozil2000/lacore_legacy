import { Services } from "@lacore/transport";

import { clientApi } from "@/entities/api";
import { ItemCode } from "@/entities/items";
import { getRegion } from "@/entities/region";

class SimilarItemsApi {
  constructor(private transport: typeof clientApi) {}

  getSimilarItemsItems(params: {
    filters: {
      price?: {
        from?: number;
        to?: number;
      };
    };
    itemCode: ItemCode;
    catalogSlug: string;
  }) {
    const model = [
      {
        name: "get-similar-items",
        params: {
          data: {
            itemCode: params.itemCode,
            catalogSlug: params.catalogSlug,
            price: {
              from: params.filters.price?.from
                ? +params.filters.price.from
                : undefined,
              to: params.filters.price?.to
                ? +params.filters.price.to
                : undefined,
            },
            regionId: getRegion(),
          },
          service: Services.ESHOP,
        },
      },
    ];
    return this.transport.request(model);
  }
}

export const similarItemsApi = new SimilarItemsApi(clientApi);
